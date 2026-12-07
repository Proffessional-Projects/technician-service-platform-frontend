import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

import StatusModal from '@/components/StatusModal';
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { MUTATION_STATUS } from '@/constants';
import { useGenericMutation } from '@/hooks/useMutationData';
import { createSupportChat } from '@/services/supportChat';

import FormInput from '../CreateRequest/components/FormInput';

interface ICreateSupportChatFormData {
  subject: string;
  message: string;
}

const CreateSupportChatModal = () => {
  const [status, setStatus] = useState<MUTATION_STATUS>(MUTATION_STATUS.IDLE);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const form = useForm<ICreateSupportChatFormData>();

  const { mutate: createChat } = useGenericMutation(
    (data: ICreateSupportChatFormData) =>
      createSupportChat({
        subject: data.subject,
        initialMessage: data.message,
      }),
    {
      onSuccess: () => {
        form.reset();
        setStatus(MUTATION_STATUS.SUCCESS);
        setIsModalOpen(true);
      },
      onError: () => {
        setStatus(MUTATION_STATUS.FAILED);
        setIsModalOpen(true);
      },
    },
  );

  return (
    <div className='p-4 max-w-xl mx-auto'>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit((data) => {
            createChat(data);
          })}
        >
          <FormInput
            control={form.control}
            name='subject'
            title='Subject'
            placeholder='Enter subject'
            rules={{ required: 'Subject is required' }}
            errors={form.formState.errors}
          />
          <FormInput
            control={form.control}
            name='message'
            title='Message'
            placeholder='Enter your message'
            rules={{ required: 'Message is required' }}
            errors={form.formState.errors}
          />
          <Button type='submit' className='w-full mt-4'>
            Start Chat
          </Button>
        </form>
      </Form>

      <StatusModal
        description=''
        secondaryButtonText=''
        onSecondaryAction={() => {}}
        isOpen={isModalOpen}
        status={status}
        heading={
          status === 'success'
            ? 'Chat Created Successfully'
            : 'Failed to Create Chat'
        }
        primaryButtonText='Close'
        onPrimaryAction={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default CreateSupportChatModal;
