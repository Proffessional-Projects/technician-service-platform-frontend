import { Control, Controller, FieldErrors } from 'react-hook-form';

import { IJobCompletedData } from '@/@types/booking';
import StarRating from '@/components/StarRating';
import { Typography } from '@/components/Typography';
import { ScrollArea } from '@/components/ui/scrollArea';
import { Textarea } from '@/components/ui/textarea';

interface ReviewFormProps {
  control: Control<{
    rating: number;
    review: string;
    bookingId: string | undefined;
  }>;
  data: IJobCompletedData;
  errors: FieldErrors;
  staticText: {
    rating: string;
    feedback: string;
    placeholder: string;
  };
}

const ReviewForm = ({ control, data, errors, staticText }: ReviewFormProps) => (
  <div className='relative sm:max-h-[160px] max-h-[100px]'>
    <ScrollArea className='h-full'>
      <div className='sm:space-y-4 space-y-2'>
        <div className='flex flex-col gap-2'>
          <Typography variant='md' className='font-medium '>
            {staticText.rating}
          </Typography>
          {!data.review ? (
            <Controller
              name='rating'
              control={control}
              render={({ field }) => (
                <StarRating
                  isInteractive
                  onRatingChange={field.onChange}
                  allowHalfStars
                  starSize={24}
                />
              )}
            />
          ) : (
            <StarRating
              staticRating={data.review.rating}
              starSize={24}
              allowHalfStars
            />
          )}
        </div>
        <Controller
          control={control}
          name='review'
          render={({ field }) => (
            <div className='flex flex-col gap-2 sticky top-10'>
              <Typography variant='md' className='font-medium '>
                {staticText.feedback}
              </Typography>
              {!data.review ? (
                <Textarea
                  name='review'
                  value={field.value}
                  onChange={field.onChange}
                  placeholder={staticText.placeholder}
                  className='min-h-[100px] text-sm rounded-lg border-gray-200'
                  maxLength={1000}
                  disabled={!!data.review}
                  errors={errors}
                />
              ) : (
                <Typography variant='sm' className='font-medium text-gray-500'>
                  {data.review.review}
                </Typography>
              )}
            </div>
          )}
        />
      </div>
    </ScrollArea>
  </div>
);

export default ReviewForm;
