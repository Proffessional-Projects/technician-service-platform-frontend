import { Skeleton } from './ui/skeleton';

export const AdminAvailableTechniciansLoader = () => {
  return (
    <>
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className='flex justify-between items-center gap-3'>
          <div className='flex items-center w-full'>
            <Skeleton className='h-10 w-10 rounded-full mr-4' />
            <Skeleton className='h-10 w-1/2' />
          </div>
          <Skeleton className='h-10 w-20' />
        </div>
      ))}
    </>
  );
};
