import toast from 'react-hot-toast';

import { IAPIResponse } from '@/@types';
import { IAttachment } from '@/@types/booking';
import { API } from '@/api/ApiInstance';
import { REST_SUB_URL } from '@/constants/urls';

// to upload the file and get the URL
interface IUploadResponse {
  url: string;
  name: string;
}

export const uploadFiles = async (files: File[]): Promise<IAttachment[]> => {
  const uploadedFiles = await Promise.all(
    files.map(async (file) => {
      const formData = new FormData();
      formData.append('attachments', file);

      const response = await API.Post<
        FormData,
        IAPIResponse<IUploadResponse[]>
      >(REST_SUB_URL.UPLOAD_ATTACHMENTS, formData, true);

      if (response.status && Array.isArray(response.data)) {
        return response.data.map((fileData) => ({
          id: fileData.url, // Using URL as an ID for now as we're not receiving the id key in response
          name: fileData.name,
          url: fileData.url,
        }));
      }
      if (!response.status) {
        toast.error(response.message);
      }
      return null;
    }),
  );

  // Flatten the array since `map()` returns an array of arrays
  const validFiles = uploadedFiles
    .flat()
    .filter((file) => file !== null) as IAttachment[];
  return validFiles;
};

export const getFileUrl = async (
  fileId: string,
): Promise<{ url: string } | null> => {
  const response = await API.Get<{ url: string }>(
    `${REST_SUB_URL.UPLOAD_ATTACHMENTS}/${fileId}`,
  );

  if (response.status && response.data) {
    return {
      url: response.data.url,
    };
  }
  toast.error('Failed to fetch file URL');
  return null;
};

// to delete an uploaded file by its ID
export const deleteUploadedFile = async (fileId: string): Promise<boolean> => {
  const response = await API.Delete<{ success: boolean }>(
    `${REST_SUB_URL.UPLOAD_ATTACHMENTS}/${fileId}`,
  );

  if (response.status && response.data?.success) {
    toast.success('File deleted successfully');
    return true;
  }

  toast.error('Failed to delete file');
  return false;
};
