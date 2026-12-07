import React, { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';

import AddImage from '@/assets/svgs/AddImage';
import SendIcon from '@/assets/svgs/SendIcon';
import Loader from '@/components/Loader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { strings } from '@/locales';
import { ALLOWED_FILES_TYPES_WITH_DOC } from '@/utils/common';

import AttachmentPreview from './AttachmentPreview';

const TOTAL_FILE_SIZE_LIMIT = 5 * 1024 * 1024; // 5MB per file
const MAX_FILES = 5; // Maximum number of attachments allowed

interface MessageInputProps {
  onSendMessage: (message: string, attachments: File[]) => void;
}

const MessageInput: React.FC<MessageInputProps> = ({ onSendMessage }) => {
  const { chatScreen: staticText } = strings;
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [message, setMessage] = useState('');
  const [attachments, setAttachments] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [totalFileSize, setTotalFileSize] = useState(0); // Track total file size
  const [loading, setLoading] = useState(false); // Track loading state

  // Handle file selection and preview
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (!e.target.files) return;

    const inputFilesArray = Array.from(e.target.files);
    let newTotalSize = totalFileSize;
    const newAttachments: File[] = [];
    const newPreviewUrls: string[] = [];

    // Prevent adding more than MAX_FILES
    if (attachments.length + inputFilesArray.length > MAX_FILES) {
      toast.error(staticText?.maxFileLimitExceeded);
      return;
    }

    for (const file of inputFilesArray) {
      if (newTotalSize + file.size > TOTAL_FILE_SIZE_LIMIT) {
        toast.error(staticText?.maxSizeLimitExceeded);
        break; // Stop adding more files if limit is exceeded
      }

      newTotalSize += file.size;
      newAttachments.push(file);
      newPreviewUrls.push(URL.createObjectURL(file));
    }

    setAttachments((prev) => [...prev, ...newAttachments]);
    setPreviewUrls((prev) => [...prev, ...newPreviewUrls]);
    setTotalFileSize(newTotalSize);
    e.target.value = '';
  };

  // Remove an attachment and update total file size
  const handleRemoveAttachment = (index: number) => {
    const removedFile = attachments[index];

    setAttachments((prev) => prev.filter((_, i) => i !== index));
    setPreviewUrls((prev) => prev.filter((_, i) => i !== index));

    if (removedFile) {
      setTotalFileSize((prevSize) => prevSize - removedFile.size);
    }
  };

  // Send message with attachments
  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() && !attachments.length) return;
    setLoading(true); // Set loading to true when sending the message
    await onSendMessage(message.trim(), attachments);

    setMessage('');
    setAttachments([]);
    setPreviewUrls([]);
    setTotalFileSize(0);
    setLoading(false);
  };

  // Handle Enter key press
  const handleKeyPress = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSend(event);
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [message]);

  return (
    <form
      onSubmit={handleSend}
      className='flex flex-col w-full justify-center items-center'
    >
      <Separator />

      {/* Display Image Previews */}
      {previewUrls.length > 0 && (
        <div className='flex justify-start w-full items-center overflow-x-scroll scrollbarHidden h-24 gap-3 px-12'>
          {previewUrls.map((url, index) => (
            <AttachmentPreview
              key={url}
              attachment={{ url, name: attachments[index]?.name ?? '' }}
              onRemoveAttachment={() => handleRemoveAttachment(index)}
              isLoading={loading}
            />
          ))}
        </div>
      )}

      <div className='flex flex-row w-full justify-center items-center space-x-2'>
        <div>
          <Input
            id='fileInput'
            type='file'
            onChange={handleFileChange}
            multiple
            accept={ALLOWED_FILES_TYPES_WITH_DOC}
            className='hidden cursor-pointer'
            disabled={loading} // Disable file input when loading
          />
          <label
            htmlFor='fileInput'
            className='bg-primary text-white rounded-full flex items-center justify-center size-8 md:size-10 cursor-pointer'
          >
            <AddImage className='size-3 md:size-5' fill='white' />
          </label>
        </div>

        <div className='flex flex-col w-full min-h-14 max-h-48'>
          <Textarea
            name='chatMessage'
            rows={1}
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={staticText.typeYourMessage}
            onKeyDown={handleKeyPress}
            className='bg-white flex w-full resize-none border border-lightGrey rounded-3xl placeholder:text-quickSilver text-sm font-medium text-primaryBlack overflow-y-scroll scrollbarHidden min-h-10 max-h-28'
            disabled={loading} // Disable textarea when loading
          />
        </div>

        <Button
          type='submit'
          disabled={(!message.trim().length && !attachments.length) || loading}
          className='bg-primary text-white rounded-full flex items-center justify-center size-8 md:size-10'
        >
          {loading ? (
            <Loader color='#9A9A9A' />
          ) : (
            <SendIcon className='size-8 md:size-10' fill='white' />
          )}
        </Button>
      </div>
    </form>
  );
};

export default MessageInput;
