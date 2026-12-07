import { IJobCompletedData } from '@/@types/booking';
import { Typography } from '@/components/Typography';
import { jobCompletedModalFields } from '@/constants';

interface JobDetailsProps {
  data: IJobCompletedData;
}

const JobDetails = ({ data }: JobDetailsProps) => (
  <div className='grid grid-cols-2 gap-y-3 gap-x-8'>
    {jobCompletedModalFields(data).map(({ label, value }, idx) => (
      <div key={idx} className='flex flex-col'>
        <Typography variant='sm' className='text-gray-500 font-medium'>
          {label}
        </Typography>
        {label === 'Service' ? (
          <Typography variant='sm' className='font-medium text-black'>
            {Array.isArray(value) ? value.join(', ') : value}
          </Typography>
        ) : (
          <Typography variant='sm' className='font-medium text-black'>
            {value}
          </Typography>
        )}
      </div>
    ))}
  </div>
);

export default JobDetails;
