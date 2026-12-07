import React from 'react';

import PDFIcon from '@/assets/svgs/pdfIcon.svg';
import { Typography } from '@/components/Typography';
import { Separator } from '@/components/ui/separator';

export interface TechnicianVerificationDetails {
  id: string;
  email: string;
  phoneNumber: string;
  name: string;
  profileImage: string;
  verifiedByAdmin: boolean;
  emailVerified: boolean;
  skillSet: string[];
  certificatesDocs: Array<{
    name: string;
    url: string;
  }>;
  experienceDocs: Array<{
    name: string;
    url: string;
  }>;
  location: {
    country: string;
    state: string;
    city: string;
  };
  hourlyRate: number;
}

interface TechnicianVerificationContentProps {
  verificationDetails: TechnicianVerificationDetails | null;
}

const renderDocumentList = (
  title: string,
  documents: Array<{ name: string; url: string }> | undefined,
) => {
  if (!documents?.length) return null;

  const isImage = (fileName: string) => /\.(jpg|jpeg|png)$/i.test(fileName);

  return (
    <div>
      <Typography variant='md' className='font-semibold mb-2'>
        {title}
      </Typography>
      <div className='flex flex-wrap gap-4 my-2'>
        {documents.map((doc, index) => (
          <div
            key={index}
            className='relative flex flex-col items-center justify-center w-16'
          >
            <a
              href={doc.url}
              target='_blank'
              rel='noopener noreferrer'
              className='w-10 h-10 rounded overflow-hidden bg-gray-200 shadow hover:shadow-md transition duration-200 group flex items-center justify-center'
            >
              {!isImage(doc.name) ? (
                <img
                  src={PDFIcon}
                  alt={`file-${doc.name}`}
                  className='size-6'
                />
              ) : (
                <img
                  src={doc.url}
                  alt={doc.name}
                  className='w-full h-full object-cover'
                />
              )}
            </a>
            <span className='mt-1 max-w-[100px] text-xs text-SteelGray text-center truncate w-full '>
              {doc.name || `Document ${index + 1}`}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const TechnicianVerificationContent: React.FC<
  TechnicianVerificationContentProps
> = ({ verificationDetails }) => {
  if (!verificationDetails) return null;

  return (
    <div className='py-2 space-y-2'>
      {verificationDetails.profileImage && (
        <div className='flex justify-center'>
          <img
            src={verificationDetails.profileImage}
            alt={verificationDetails.name}
            className='w-24 h-24 rounded-full object-cover'
          />
        </div>
      )}

      <div className='grid grid-cols-2 gap-4'>
        <div className='flex flex-col gap-2'>
          <Typography variant='md' className='font-semibold'>
            Name
          </Typography>
          <Typography>{verificationDetails.name}</Typography>
        </div>

        <div className='flex flex-col gap-2'>
          <Typography variant='md' className='font-semibold'>
            Email
          </Typography>
          <Typography>{verificationDetails.email}</Typography>
        </div>

        <div className='flex flex-col gap-2'>
          <Typography variant='md' className='font-semibold'>
            Phone
          </Typography>
          <Typography>{verificationDetails.phoneNumber}</Typography>
        </div>

        <div className='flex flex-col gap-2'>
          <Typography variant='md' className='font-semibold'>
            Hourly Rate
          </Typography>
          <Typography>${verificationDetails.hourlyRate}/hr</Typography>
        </div>
      </div>

      <div className='flex flex-col gap-2'>
        <Typography variant='md' className='font-semibold'>
          Location
        </Typography>
        <Typography>
          {verificationDetails.location.city},{' '}
          {verificationDetails.location.state},{' '}
          {verificationDetails.location.country}
        </Typography>
      </div>

      <div className='flex flex-col gap-2'>
        <Typography variant='md' className='font-semibold'>
          Skills
        </Typography>
        <div className='flex flex-wrap gap-2'>
          {verificationDetails.skillSet.map((skill, index) => (
            <span
              key={index}
              className='px-2 py-1 bg-gray-100 rounded-md text-sm'
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <Separator />
      {renderDocumentList('Certificates', verificationDetails.certificatesDocs)}
      {renderDocumentList(
        'Experience Documents',
        verificationDetails.experienceDocs,
      )}
    </div>
  );
};
