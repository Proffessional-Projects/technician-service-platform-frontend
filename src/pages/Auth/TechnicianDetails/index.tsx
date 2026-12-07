import { ScrollArea } from '@/components/ui/scrollArea';

import TechnicianForm from './components/TechnicianForm';

const index = () => {
  return (
    <ScrollArea className='flex flex-col items-start justify-center space-y-8 py-5'>
      <div className='flex flex-col w-full'>
        <h1 className='text-2xl font-bold'>Technician Details</h1>
        <p className='text-sm text-millionGrey'>
          Please enter the required professional details.
        </p>
      </div>
      <TechnicianForm />
    </ScrollArea>
  );
};

export default index;
