import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PencilIcon, TrashIcon } from 'lucide-react';

import { IDocument } from '@/@types/dummyTypes';
import { Typography } from '@/components/Typography';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/routes';

export enum DOCUMENT_TYPE {
  CERTIFICATION = 'certification',
  EXPERIENCE = 'experience',
}
export interface AddDocumentProps {
  index?: number;
  documentType: DOCUMENT_TYPE;
  data?: IDocument;
}

const AddDocument: React.FC<AddDocumentProps> = ({
  documentType,
  index,
  data,
}) => {
  const navigate = useNavigate();

  const handleEditDocument = () => {
    if (data?.id) {
      navigate(
        ROUTES.EDIT_PERSONAL_INFO_DOCUMENT.replace(':id', data.id).replace(
          ':documentType',
          documentType,
        ),
      );
    }
  };
  return (
    <div>
      <div className='border border-gray-300 rounded-md bg-white px-4'>
        <div className='flex justify-between items-center'>
          <div className='flex items-center'>
            <Typography variant='sm' className='font-medium capitalize'>
              {documentType} {index !== undefined ? index + 1 : undefined}
            </Typography>
          </div>

          <div className='flex items-center'>
            <Button className='text-red-500 bg-transparent' onClick={() => {}}>
              <TrashIcon className='w-5 h-5' />
            </Button>
            <Button
              className='text-primary bg-transparent'
              onClick={handleEditDocument}
            >
              <PencilIcon className='w-5 h-5' />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddDocument;
