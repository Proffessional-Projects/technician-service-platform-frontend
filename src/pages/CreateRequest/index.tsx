/* eslint-disable max-lines */
import React, { useState } from 'react';
import { Control, Controller, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import {
  IBookingDetails,
  ICreateBookingResponse,
  SERVICE_CATEGORY,
  URGENCY,
} from '@/@types/booking';
import Attachments from '@/components/Attachment';
import Loader from '@/components/Loader';
import Map from '@/components/Map';
import StatusModal from '@/components/StatusModal';
import { Typography } from '@/components/Typography';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scrollArea';
import { Textarea } from '@/components/ui/textarea';
import { DEFAULT_CENTER, MUTATION_STATUS } from '@/constants';
import { useGeocoding } from '@/hooks/useGeocoding';
import { useInvalidateQueries } from '@/hooks/useInvalidateQueries';
import { strings } from '@/locales';
import { ROUTES } from '@/routes';
import { createBooking } from '@/services/booking';

import FormDropdown from './components/FormDropdown';
import FormInput from './components/FormInput';

const RepairRequestForm: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [bookingResult, setBookingResult] =
    useState<ICreateBookingResponse | null>(null);
  const navigate = useNavigate();
  const staticText = strings.createRequest;
  const errorMessage = strings.errors.createRequest;
  const { fetchLocationDetails } = useGeocoding();
  const { invalidateBookings } = useInvalidateQueries();

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
    setError,
    clearErrors,
    trigger,
  } = useForm<IBookingDetails>({
    defaultValues: {
      machineryType: '',
      repairIssue: '',
      serviceCategory: undefined,
      urgency: undefined,
      notes: '',
      address: '',
      location: { lat: DEFAULT_CENTER.lat, lng: DEFAULT_CENTER.lng },
      attachment: [],
    },
  });

  const onSubmit = async (formState: IBookingDetails) => {
    clearErrors();

    // Validate location before submission
    const { lat, lng } = formState.location;
    if (lat === DEFAULT_CENTER.lat && lng === DEFAULT_CENTER.lng) {
      setError('location.lat', {
        type: 'required',
        message: 'Please select a location on the map',
      });
      return;
    }

    const data = await fetchLocationDetails(`${lat},${lng}`);

    const formattedAttachments =
      formState.attachment?.map((file) => {
        return file instanceof File ? { name: file.name, url: file.url } : file;
      }) || [];

    const bookingDetails: IBookingDetails = {
      ...formState,
      serviceCategory: formState.serviceCategory || '-',
      urgency: formState.urgency || URGENCY.LOW,
      notes: formState.notes || '-',
      attachment: formattedAttachments,
      ...data,
    };

    setLoading(true);
    const result = await createBooking({ bookingDetails });
    setLoading(false);

    if (result) {
      invalidateBookings();
      setBookingResult(result);
      setIsModalOpen(true);
      reset();
      setValue('attachment', []);
    }
  };

  const handleSubmitClick = async () => {
    clearErrors();
    const isValid = await trigger();
    if (!isValid) return;
    handleSubmit(onSubmit)();
  };

  return (
    <ScrollArea className='flex h-full px-3'>
      <form onSubmit={handleSubmit(onSubmit)} className=' max-h-[74vh]'>
        <div className='flex flex-col items-start gap-2 sticky top-0 bg-white z-20 pb-2'>
          <Typography variant='subheading'>{staticText.title}</Typography>
          <Typography variant='md'>{staticText.desc}</Typography>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-x-4 h-auto'>
          <FormInput
            title={staticText.machineType}
            name='machineryType'
            placeholder={staticText.placeholder}
            control={control}
            rules={{
              required: errorMessage.machineTypeRequired,
              onChange: () => trigger('machineryType'),
            }}
            errors={errors}
          />
          <FormInput
            title={staticText.repairIssue}
            name='repairIssue'
            placeholder={staticText.placeholder}
            control={control}
            rules={{
              required: errorMessage.repairIssueRequired,
              onChange: () => trigger('repairIssue'),
            }}
            errors={errors}
          />
          <FormDropdown
            title={staticText.serviceCategory}
            name='serviceCategory'
            options={Object.entries(SERVICE_CATEGORY).map(([key, value]) => ({
              label: value,
              value: key,
            }))}
            control={control}
            rules={{
              required: errorMessage.serviceCategoryRequired,
              onChange: () => trigger('serviceCategory'),
            }}
            errors={errors}
          />
          <FormDropdown
            title={staticText.urgency}
            name='urgency'
            options={Object.entries(URGENCY).map(([key, value]) => ({
              label: value,
              value: key,
            }))}
            control={control}
            rules={{
              required: errorMessage.urgencyRequired,
              onChange: () => trigger('urgency'),
            }}
            errors={errors}
          />
        </div>
        <Controller
          control={control}
          name='notes'
          render={({ field }) => (
            <Textarea
              {...field}
              title={staticText.notes}
              placeholder={staticText.placeholder}
              maxLength={500}
              className='h-20 w-full px-3 py-2 border-2 text-sm rounded-md focus:outline-none focus:border-primary text-black peer'
            />
          )}
        />

        <FormInput
          title={staticText.address}
          name='address'
          placeholder={staticText.placeholder}
          control={control}
          rules={{
            required: errorMessage.addressRequired,
            onChange: () => trigger('address'),
          }}
          errors={errors}
        />
        <Map
          error={errors.location?.lat}
          control={control as unknown as Control}
          setValue={setValue}
          setError={setError}
          onLocationChange={(lat: number, lng: number) => {
            setValue('location.lat', lat);
            setValue('location.lng', lng);
          }}
          mapInputClassName='left-[30vw] md:left-[15vw] transform -translate-x-1/2 w-2/3 lg:w-1/3'
          locationFieldPath='location'
          onAddressChange={(address) => {
            setValue('address', address);
            setError('address', {});
          }}
          mapContainerClassName='map-container'
        />
        <Attachments
          onAttachmentsChange={(attachments) =>
            setValue('attachment', attachments)
          }
        />
        <div className='flex justify-end my-6'>
          <Button type='button' onClick={handleSubmitClick} disabled={loading}>
            {loading ? <Loader /> : staticText.btnText}
          </Button>
        </div>
      </form>

      <StatusModal
        isOpen={isModalOpen}
        heading={staticText.requestResponse}
        description={staticText.requestDetails}
        primaryButtonText={staticText.viewBookDetails}
        secondaryButtonText={staticText.close}
        onSecondaryAction={() => navigate(ROUTES.BOOKINGS)}
        onPrimaryAction={() =>
          bookingResult?.id &&
          navigate(ROUTES.TRACK_ORDER.replace(':id', bookingResult.id))
        }
        status={MUTATION_STATUS.SUCCESS}
        customClass='max-w-md'
      />
    </ScrollArea>
  );
};

export default RepairRequestForm;
