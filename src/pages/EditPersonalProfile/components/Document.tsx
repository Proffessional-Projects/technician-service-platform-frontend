import React from 'react';
import { useNavigate } from 'react-router-dom';

import { IDocument } from '@/@types/dummyTypes';
import { Typography } from '@/components/Typography';
import { strings } from '@/locales';
import { ROUTES } from '@/routes';

import AddDocument, { DOCUMENT_TYPE } from './AddDocument';

interface DocumentProps {
  documentType: DOCUMENT_TYPE;
  data?: IDocument[];
}

const Document: React.FC<DocumentProps> = ({ documentType, data }) => {
  const staticText = strings.editPersonalInfo;
  const navigate = useNavigate();

  const handleAddDocument = () => {
    navigate(
      ROUTES.EDIT_PERSONAL_INFO_ADD_DOCUMENT.replace(
        ':documentType',
        documentType,
      ),
    );
  };

  return (
    <div>
      <div className='flex items-center justify-between'>
        <Typography className='block text-black px-1 text-sm mb-2 font-semibold capitalize'>
          {documentType === DOCUMENT_TYPE.CERTIFICATION
            ? staticText.certifications
            : staticText.experiences}
        </Typography>
        <div
          className='text-xs text-primary hover:cursor-pointer'
          onClick={handleAddDocument}
        >
          {staticText.addMore}
        </div>
      </div>

      {Array.isArray(data) &&
        data.map((document, index) => (
          <div key={index} className='mb-4'>
            <AddDocument
              key={index}
              index={index}
              documentType={documentType}
              data={document}
            />
          </div>
        ))}
    </div>
  );
};

export default Document;
