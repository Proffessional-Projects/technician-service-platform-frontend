/* eslint-disable max-lines */
import React from 'react';
import { type Control, type FieldError, useForm } from 'react-hook-form';

import Map from '@/components/Map';
import StatusModal from '@/components/StatusModal';
import { DEFAULT_CENTER, JOB_ACTION, MUTATION_STATUS } from '@/constants';
import { strings } from '@/locales';
import { BookingActions } from '@/services/booking';

interface TechEnRouteModalProps {
  isOpen: boolean;
  onClose: () => void;
  jobId: string;
  onSuccess: () => void;
}

interface FormData {
  location: {
    lat: number;
    lng: number;
  };
}

const TechEnRouteModal: React.FC<TechEnRouteModalProps> = ({
  isOpen,
  onClose,
  jobId,
  onSuccess,
}) => {
  const staticText = strings.availableJobs.modals;
  const [isLoading, setIsLoading] = React.useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    setError,
    clearErrors,
  } = useForm<FormData>({
    defaultValues: {
      location: {
        lat: DEFAULT_CENTER.lat,
        lng: DEFAULT_CENTER.lng,
      },
    },
  });

  // Watch location updates to enable/disable the submit button

  const onSubmitRequest = async (data: FormData) => {
    clearErrors();
    const { lat, lng } = data.location;
    if (lat === DEFAULT_CENTER.lat && lng === DEFAULT_CENTER.lng) {
      setError('location.lat', {
        type: 'required',
        message: 'Please select a location on the map',
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await BookingActions({
        jobId,
        action: JOB_ACTION.EN_ROUTE,
        location: data.location,
      });

      if (response) {
        onSuccess();
        onClose();
      }
    } catch (error) {
      console.error('Error submitting location:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <StatusModal
      isOpen={isOpen}
      heading={staticText.moveToEnRoute}
      description={staticText.moveToEnRouteDesc}
      primaryButtonText={staticText.cancel}
      secondaryButtonText={staticText.submit}
      onPrimaryAction={onClose}
      onSecondaryAction={handleSubmit(onSubmitRequest)}
      status={MUTATION_STATUS.SUCCESS}
      loading={isLoading}
      customClass='max-w-sm md:max-w-md w-full'
    >
      <Map
        error={errors.location?.lat as FieldError}
        control={control as unknown as Control}
        setValue={setValue}
        setError={setError}
        onLocationChange={(lat, lng) => {
          setValue('location.lat', lat);
          setValue('location.lng', lng);
          clearErrors();
        }}
        mapInputClassName='w-4/5'
        locationFieldPath='location'
        isSearchAllow={false}
        onAddressChange={() => {}}
        mapContainerClassName='tech-map-container'
      />
    </StatusModal>
  );
};

export default TechEnRouteModal;
