import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

import { BookingStatus, IJobCompletedData } from '@/@types/booking';
import ProfileBadge from '@/components/ProfileBadge';
import StatusModal from '@/components/StatusModal';
import { MUTATION_STATUS, USER_TYPE } from '@/constants';
import { strings } from '@/locales';
import { ROUTES } from '@/routes';
import { reviewTechnician } from '@/services/booking';
import { formatToTitleCase } from '@/utils/common';

import JobDetails from './JobDetails';
import ReviewForm from './ReviewForm';

interface JobCompletedProps {
  isOpen: boolean;
  onPrimaryAction: () => void;
  data: IJobCompletedData;
  onClose: () => void;
}

const JobCompleted: React.FC<JobCompletedProps> = ({
  isOpen,
  data,
  onClose,
}) => {
  const staticText = strings.jobCompleted;
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isLoading },
  } = useForm({
    defaultValues: {
      rating: 0,
      review: '',
      bookingId: data.id,
    },
  });

  const navigate = useNavigate();

  if (data.status !== BookingStatus.COMPLETED) return null;

  const onSubmit = async (formData: { rating: number; review: string }) => {
    const payload = {
      bookingId: data.id,
      rating: formData.rating,
      review: formData.review,
      createdAt: data.updatedAt,
      updatedAt: data.bookingDate,
      technicianId: data.technicianId,
    };

    setIsSubmitting(true);
    const response = await reviewTechnician(payload);
    if (response) {
      toast.success('Review submitted successfully!');
      onClose();
    }
    setIsSubmitting(false);
  };

  const handlePrimaryAction = () => {
    navigate(ROUTES.BOOKINGS);
  };

  return (
    <StatusModal
      isOpen={isOpen}
      heading={staticText.title}
      onSecondaryAction={handleSubmit(onSubmit)}
      secondaryButtonText={!data.review ? staticText.submitBtn : ''}
      primaryButtonText={staticText.returnToBookings}
      status={MUTATION_STATUS.SUCCESS}
      customClass='max-h-[90vh]'
      loading={isLoading || isSubmitting}
      description={data.review ? staticText.review : staticText.desc}
      onPrimaryAction={handlePrimaryAction}
    >
      <div className='flex flex-col gap-6 '>
        <ProfileBadge
          name={`${data.technicianName}`}
          description={`${formatToTitleCase(USER_TYPE.TECHNICIAN)}`}
          profilePicture={data.technicianProfileImage}
          nameClassName='text-black text-lg font-semibold'
          avatarClassName='size-16'
          className='!justify-center  mx-auto'
        />
        <JobDetails data={data} />
        <ReviewForm
          control={control}
          data={data}
          errors={errors}
          staticText={staticText}
        />
      </div>
    </StatusModal>
  );
};

export default JobCompleted;
