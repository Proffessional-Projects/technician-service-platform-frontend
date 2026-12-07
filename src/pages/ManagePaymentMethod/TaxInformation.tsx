import { Building2, FileText } from 'lucide-react';

import { TaxInfo } from '@/@types/invoice';
import { Button } from '@/components/ui/button';

const TaxInformation: React.FC<{
  taxInfo: TaxInfo | null;
  isPending: boolean;
  setIsTaxModalOpen: () => void;
}> = ({ taxInfo, isPending, setIsTaxModalOpen }) => {
  return (
    <div className='flex-1 bg-white rounded-xl shadow-md overflow-hidden'>
      <div className='px-6 py-4 border-b flex items-center justify-between'>
        <h3 className='font-semibold'>Tax Information</h3>
        <Button
          onClick={() => setIsTaxModalOpen()}
          disabled={isPending}
          className='flex items-center justify-center gap-2  py-2 px-4'
        >
          {taxInfo ? 'Update Tax Info' : 'Add Tax Info'}
        </Button>
      </div>

      <div className='p-6'>
        {!taxInfo ? (
          <div className='flex flex-col items-center justify-center text-center py-8'>
            <div className='w-16 h-16 rounded-full bg-[#f0f0ff] flex items-center justify-center mb-4'>
              <FileText className='text-[#5932ea]' size={24} />
            </div>
            <h3 className='text-lg font-medium mb-2'>No tax information</h3>
            <p className='text-[#667085] max-w-md mb-6'>
              Add your tax information to enable tax exemption for eligible
              rentals.
            </p>
          </div>
        ) : (
          <div className='space-y-6'>
            <div className='flex items-start'>
              <div className='w-10 h-10 rounded-full bg-[#f0f0ff] flex items-center justify-center mr-4 flex-shrink-0'>
                <Building2 className='text-[#5932ea]' size={20} />
              </div>
              <div>
                <h4 className='font-medium'>Business Information</h4>
                <div className='mt-1 space-y-1 text-sm text-[#667085]'>
                  <p>{taxInfo.businessName}</p>
                  <p>{taxInfo.address.streetAddress}</p>
                  <p>
                    {taxInfo.address.city}, {taxInfo.address.state}{' '}
                    {taxInfo.address.zipCode}
                  </p>
                </div>
              </div>
            </div>

            <div className='flex items-start'>
              <div className='w-10 h-10 rounded-full bg-[#f0f0ff] flex items-center justify-center mr-4 flex-shrink-0'>
                <FileText className='text-[#5932ea]' size={20} />
              </div>
              <div>
                <h4 className='font-medium'>Tax ID Information</h4>
                <div className='mt-1 space-y-1 text-sm text-[#667085]'>
                  <p>Tax ID: {taxInfo.taxId}</p>
                  <p>Type: {taxInfo.taxIdType}</p>
                  {/* {taxInfo.documents.map((doc, index) => (
                    <div key={index} className='flex items-center'>
                      <Upload size={16} className='mr-2' />
                      <span>{doc.name}</span>
                    </div>
                  ))} */}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaxInformation;
