import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { useLocation } from 'react-router-dom';

import { IAttachment } from '@/@types/booking';
import { uploadFiles } from '@/services/uploadFile';

interface UploadFileContextProps {
  uploadedFiles: IAttachment[];
  setUploadedFiles: React.Dispatch<React.SetStateAction<IAttachment[]>>;
  uploadFilesHandler: (files: File[]) => Promise<void>;
  removeFileHandler: (url: string) => void;
}

const UploadFileContext = createContext<UploadFileContextProps | undefined>(
  undefined,
);

export const UploadFileProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [uploadedFiles, setUploadedFiles] = useState<IAttachment[]>([]);
  const location = useLocation();

  const uploadFilesHandler = useCallback(async (files: File[]) => {
    try {
      const response = await uploadFiles(files);
      setUploadedFiles((prev) => [...prev, ...response]);
    } catch (error) {
      console.error('Error during file upload:', error);
    }
  }, []);

  const removeFileHandler = useCallback((url: string) => {
    setUploadedFiles((prev) => prev.filter((file) => file.url !== url));
  }, []);

  useEffect(() => {
    setUploadedFiles([]);
  }, [location.pathname]);

  return (
    <UploadFileContext.Provider
      value={{
        uploadedFiles,
        setUploadedFiles,
        uploadFilesHandler,
        removeFileHandler,
      }}
    >
      {children}
    </UploadFileContext.Provider>
  );
};

export const useUploadFileContext = (): UploadFileContextProps => {
  const context = useContext(UploadFileContext);
  if (!context) {
    throw new Error(
      'useUploadFileContext must be used within an UploadFileProvider',
    );
  }
  return context;
};
