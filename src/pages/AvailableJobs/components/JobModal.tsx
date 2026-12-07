/* eslint-disable max-lines */
import React, { useEffect, useState } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { FaDollarSign } from 'react-icons/fa';
import { format } from 'date-fns';
import { z } from 'zod';

import { AVAILABLE_JOB_MODAL, PRICING_TYPE } from '@/@types/availableJobs';
import DatePickerField from '@/components/DatePickerField';
import FormField from '@/components/FormField';
import StatusModal from '@/components/StatusModal';
import TimePickerField from '@/components/TimePickerField';
import { ScrollArea } from '@/components/ui/scrollArea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { FIELD_TYPES, MUTATION_STATUS } from '@/constants';
import { useInvalidateQueries } from '@/hooks/useInvalidateQueries';
import { useGenericMutation } from '@/hooks/useMutationData';
import { cn } from '@/lib/utils';
import { strings } from '@/locales';
import { useAuth } from '@/provider/AuthProvider';
import { bookingOffer } from '@/services/booking';
import { zodResolver } from '@hookform/resolvers/zod';

import { jobModalSchema } from './offerFormSchema';

interface JobModalProps {
  modalType: AVAILABLE_JOB_MODAL;
  onClose: () => void;
  onDeclineConfirm: () => void;
  bookingId: string;
  onSuccess?: (success: boolean) => void;
  isDeclinedPending?: boolean;
}

type JobModalFormValues = z.infer<typeof jobModalSchema>;

const JobModal: React.FC<JobModalProps> = ({
  modalType,
  onClose,
  onDeclineConfirm,
  bookingId,
  onSuccess,
  isDeclinedPending = false,
}) => {
  const [showSubmittedModal, setShowSubmittedModal] = useState(false);
  const staticText = strings.availableJobs.modals;
  const { auth } = useAuth();
  const { invalidateTechnicianJobs, invalidateBookingOffers } =
    useInvalidateQueries();

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<JobModalFormValues>({
    resolver: zodResolver(jobModalSchema),
    defaultValues: {
      date: new Date(),
      time: new Date(),
      bookingId: bookingId,
      pricingType: PRICING_TYPE.FIXED,
      note: '',
      price: 0,
      hourlyRate: 0,
    },
  });

  const watchPricingType = useWatch({ control, name: 'pricingType' });
  useEffect(() => {
    if (
      watchPricingType === PRICING_TYPE.HOURLY &&
      auth?.user?.technician?.hourlyRate
    ) {
      setValue('hourlyRate', auth?.user?.technician?.hourlyRate);
      setValue('price', undefined);
    }
  }, [auth?.user?.technician?.hourlyRate, watchPricingType]);

  const { mutate: submitOffer, isPending: offerSubmissionPending } =
    useGenericMutation(bookingOffer, {
      mutationKey: ['bookingOffer', bookingId],
      onSuccess: (response) => {
        if (response) {
          setShowSubmittedModal(true);
          invalidateTechnicianJobs();
          invalidateBookingOffers();
          onSuccess?.(true);
        }
      },
    });

  const onSubmitRequest = (data: JobModalFormValues) => {
    if (data.date && data.time) {
      const formattedDate = format(data.date, 'yyyy-MM-dd');
      const formattedTime = format(data.time, 'HH:mm:ss');
      const arrivalDateTime = `${formattedDate}T${formattedTime}Z`;
      submitOffer({
        ...data,
        bookingId,
        arrivalDateTime,
        note: data.note,
      });
    }
  };

  return (
    <>
      {modalType === AVAILABLE_JOB_MODAL.OFFER && !showSubmittedModal && (
        <StatusModal
          isOpen={true}
          heading={staticText.offerJob}
          description={staticText.offerJobDesc}
          primaryButtonText={staticText.cancel}
          secondaryButtonText={staticText.submit}
          onPrimaryAction={onClose}
          onSecondaryAction={handleSubmit(onSubmitRequest)}
          status={MUTATION_STATUS.SUCCESS}
          loading={offerSubmissionPending}
        >
          <ScrollArea className='h-full'>
            <Controller
              name='date'
              control={control}
              rules={{ required: staticText.dateRequired }}
              render={({ field: { onChange, value } }) => (
                <DatePickerField
                  title={staticText.date}
                  value={value || undefined}
                  setValue={(selectedDate) => {
                    onChange(selectedDate);
                    (document.activeElement as HTMLElement | null)?.blur();
                  }}
                  name='date'
                  errors={errors}
                  fromDate={new Date()}
                  isRequired
                  containerClassName='w-full text-black'
                />
              )}
            />

            <Controller
              name='time'
              control={control}
              rules={{ required: staticText.timeRequired }}
              render={({ field: { onChange, value } }) => (
                <TimePickerField
                  title={staticText.time}
                  value={value}
                  setValue={onChange}
                  isRequired
                  name='time'
                  errors={errors}
                />
              )}
            />

            <Tabs
              defaultValue='FIXED'
              className='flex mt-4 sm:flex-row-reverse flex-col sm:gap-4 gap-2 justify-between sm:items-end items-start'
            >
              <TabsList
                className={cn('max-w-fit border-0', {
                  'my-2':
                    watchPricingType === 'FIXED'
                      ? !errors.price?.message
                      : !errors.hourlyRate?.message,
                })}
              >
                <TabsTrigger
                  value='FIXED'
                  className='border-2 rounded-md sm:mx-3 mx-0'
                  onClickCapture={() =>
                    setValue('pricingType', PRICING_TYPE.FIXED)
                  }
                >
                  {staticText.fixed}
                </TabsTrigger>
                <TabsTrigger
                  value='HOURLY'
                  className='border-2 rounded-md'
                  onClick={() => setValue('pricingType', PRICING_TYPE.HOURLY)}
                >
                  {staticText.hourly}
                </TabsTrigger>
              </TabsList>
              <TabsContent value='FIXED' className='w-auto m-0'>
                <Controller
                  control={control}
                  name='price'
                  render={({ field: { name, onChange, value } }) => (
                    <div className='relative'>
                      <FaDollarSign className='absolute z-10 top-12 left-4 text-gray-500 text-sm my-auto' />
                      <FormField
                        title={staticText.fixed}
                        isRequired={watchPricingType === 'FIXED'}
                        placeholder='Type Here'
                        type={FIELD_TYPES.NUMBER}
                        name={name}
                        value={value?.toString()}
                        onChange={(e) => {
                          const inputValue = e.target.value;
                          const numValue = parseFloat(inputValue);

                          setValue('hourlyRate', undefined);
                          // Allow empty input or valid numbers
                          if (inputValue === '' || !Number.isNaN(numValue)) {
                            // Format to 2 decimal places if it's a number
                            const formattedValue =
                              inputValue === ''
                                ? 0
                                : Number(numValue.toFixed(2));
                            onChange(formattedValue);
                          }
                        }}
                        errors={errors}
                        containerClassName='my-0'
                        className='pl-9 py-2 my-0 border-2 text-sm rounded-md focus:outline-none focus:border-primary text-black'
                      />
                    </div>
                  )}
                />
              </TabsContent>
              <TabsContent value='HOURLY' className='w-auto m-0'>
                <Controller
                  control={control}
                  name='hourlyRate'
                  render={({ field: { name, onChange, value } }) => (
                    <div className='relative'>
                      <FaDollarSign className='absolute z-10 top-12 left-4 text-gray-500 text-sm my-auto' />

                      <FormField
                        title={staticText.hourly}
                        isRequired={watchPricingType === 'HOURLY'}
                        placeholder='Type Here'
                        type={FIELD_TYPES.NUMBER}
                        name={name}
                        value={value}
                        onChange={(e) => {
                          const inputValue = e.target.value;
                          const numValue = parseFloat(inputValue);

                          // setValue('price', undefined);
                          // Allow empty input or valid numbers
                          if (inputValue === '' || !Number.isNaN(numValue)) {
                            // Format to 2 decimal places if it's a number
                            const formattedValue =
                              inputValue === ''
                                ? 0
                                : Number(numValue.toFixed(2));
                            onChange(formattedValue);
                          }
                        }}
                        errors={errors}
                        containerClassName='my-0'
                        className='pl-9 py-2 my-0 border-2 text-sm rounded-md focus:outline-none focus:border-primary text-black'
                      />
                    </div>
                  )}
                />
              </TabsContent>
            </Tabs>

            <Controller
              control={control}
              name='note'
              render={({ field }) => (
                <Textarea
                  {...field}
                  title='Notes'
                  placeholder='Type Here'
                  maxLength={300}
                  className='h-20 w-full px-3 py-2 border-2 text-sm rounded-md focus:outline-none focus:border-primary text-black peer'
                />
              )}
            />
          </ScrollArea>
        </StatusModal>
      )}

      {showSubmittedModal && (
        <StatusModal
          isOpen={true}
          heading={staticText.requestSubmitted}
          description={staticText.requestSubmittedDesc}
          primaryButtonText={staticText.ok}
          secondaryButtonText=''
          onPrimaryAction={onClose}
          onSecondaryAction={() => {}}
          status={MUTATION_STATUS.SUCCESS}
          customClass='max-w-md w-full'
        />
      )}

      {modalType === AVAILABLE_JOB_MODAL.DECLINE && (
        <StatusModal
          isOpen={true}
          heading={staticText.declineJob}
          description={staticText.declineJobDesc}
          primaryButtonText={staticText.no}
          secondaryButtonText={staticText.yes}
          onPrimaryAction={onClose}
          onSecondaryAction={onDeclineConfirm}
          status={MUTATION_STATUS.FAILED}
          customClass='max-w-md w-full'
          loading={isDeclinedPending}
        />
      )}

      {modalType === AVAILABLE_JOB_MODAL.DECLINED && (
        <StatusModal
          isOpen={true}
          heading={staticText.declinedJob}
          description={staticText.declinedJobDesc}
          primaryButtonText={staticText.returnToDashboard}
          secondaryButtonText=''
          onPrimaryAction={onClose}
          onSecondaryAction={() => {}}
          status={MUTATION_STATUS.SUCCESS}
          customClass='max-w-md w-full'
        />
      )}
    </>
  );
};

export default JobModal;
