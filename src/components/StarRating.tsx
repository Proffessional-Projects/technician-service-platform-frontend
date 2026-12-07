import React, { useState } from 'react';
import { FaStar, FaStarHalfAlt } from 'react-icons/fa';

import { STAR_TYPE } from '@/constants';

interface StarRatingProps {
  initialRating?: number;
  staticRating?: number;
  isInteractive?: boolean;
  onRatingChange?: (newRating: number) => void;
  totalStars?: number;
  allowHalfStars?: boolean;
  starSize?: number;
}

const StarRating: React.FC<StarRatingProps> = ({
  initialRating = 0,
  staticRating,
  isInteractive = false,
  onRatingChange,
  totalStars = 5,
  allowHalfStars = false,
  starSize = 15,
}) => {
  const [currentRating, setCurrentRating] = useState<number>(initialRating);
  const [hoverRating, setHoverRating] = useState<number | null>(null);

  const getStarType = (
    index: number,
  ): STAR_TYPE.FULL | STAR_TYPE.HALF | STAR_TYPE.EMPTY => {
    const rating = isInteractive
      ? (hoverRating ?? currentRating)
      : (staticRating ?? 0);

    if (index + 1 <= rating) return STAR_TYPE.FULL;
    if (allowHalfStars && index + 0.5 <= rating) return STAR_TYPE.HALF;
    return STAR_TYPE.EMPTY;
  };

  const handleClick = (ratingValue: number) => {
    if (!isInteractive) return;
    const newRating = allowHalfStars ? ratingValue : Math.ceil(ratingValue);
    setCurrentRating(newRating);
    if (onRatingChange) onRatingChange(newRating);
  };

  return (
    <div className='flex items-center'>
      {[...Array(totalStars)].map((_, index) => {
        const fullStarValue = index + 1;
        const halfStarValue = index + 0.5;
        const starType = getStarType(index);

        return (
          <label key={fullStarValue} className='cursor-pointer relative flex'>
            {isInteractive && allowHalfStars && (
              <>
                <span
                  className='absolute left-0 w-1/2 h-full cursor-pointer'
                  onClick={() => handleClick(halfStarValue)}
                  onMouseEnter={() => setHoverRating(halfStarValue)}
                  onMouseLeave={() => setHoverRating(null)}
                />
                <span
                  className='absolute right-0 w-1/2 h-full cursor-pointer'
                  onClick={() => handleClick(fullStarValue)}
                  onMouseEnter={() => setHoverRating(fullStarValue)}
                  onMouseLeave={() => setHoverRating(null)}
                />
              </>
            )}
            {isInteractive && !allowHalfStars && (
              <input
                type='radio'
                name='rating'
                value={fullStarValue}
                className='hidden'
                onClick={() => handleClick(fullStarValue)}
              />
            )}
            {starType === STAR_TYPE.FULL && (
              <FaStar className='text-star' size={starSize} />
            )}
            {starType === STAR_TYPE.HALF && (
              <FaStarHalfAlt className='text-star' size={starSize} />
            )}
            {starType === STAR_TYPE.EMPTY && (
              <FaStar className='text-lightGrey' size={starSize} />
            )}
          </label>
        );
      })}
    </div>
  );
};

export default StarRating;
