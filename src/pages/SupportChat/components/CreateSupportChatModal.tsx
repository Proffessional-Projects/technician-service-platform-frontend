import React from 'react';
import { Controller, useForm } from 'react-hook-form';

import FormField from '@/components/FormField';
import StatusModal from '@/components/StatusModal';
import { MUTATION_STATUS } from '@/constants';
import { useGenericMutation } from '@/hooks/useMutationData';
import { strings } from '@/locales';
import { createSupportChat } from '@/services/supportChat';
interface FormData {
  subject: string;
  message: string;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const CreateSupportChatModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();

  const { mutate: createChat, isPending } = useGenericMutation(
    (data: FormData) =>
      createSupportChat({
        subject: data.subject,
        initialMessage: data.message,
      }),
    {
      onSuccess: () => {
        reset();
        onClose();
      },
    },
  );

  return (
    <StatusModal
      isOpen={isOpen}
      heading='Create Support Chat'
      primaryButtonText='Close'
      onPrimaryAction={() => onClose()}
      secondaryButtonText={'Submit'}
      onSecondaryAction={handleSubmit((data) => {
        createChat(data);
      })}
      status={MUTATION_STATUS.SUCCESS}
      customClass='max-w-md w-full'
      loading={isPending}
      description={strings.supportChat.createSupportChatDesc}
    >
      <Controller
        control={control}
        name='subject'
        rules={{ required: 'Subject is required' }}
        render={({ field }) => (
          <FormField
            title='Subject'
            placeholder='Enter subject'
            errors={errors}
            {...field}
          />
        )}
      />
      <Controller
        control={control}
        name='message'
        rules={{ required: 'Message is required' }}
        render={({ field }) => (
          <FormField
            title='Message'
            placeholder='Enter your message'
            errors={errors}
            {...field}
          />
        )}
      />
    </StatusModal>
  );
};

export default CreateSupportChatModal;
