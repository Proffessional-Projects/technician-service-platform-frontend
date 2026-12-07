import React from 'react';
import { BsArrowRight } from 'react-icons/bs';
import { useNavigate } from 'react-router-dom';

import { Typography } from '@/components/Typography';
import { USER_TYPE } from '@/constants';
import { faqTopics } from '@/constants/faqConstants';
import { strings } from '@/locales';
import { useAuth } from '@/provider/AuthProvider';
import { ROUTES } from '@/routes';

const HelpCenter = () => {
  const staticText = strings.helpCenter;
  const navigate = useNavigate();
  const { auth } = useAuth();

  const handleClick = (id: string) => {
    navigate(`${ROUTES.FAQ_TOPICS.replace(':id', id)}`);
  };

  const userRole = auth?.user.role;
  const topics = faqTopics[userRole as USER_TYPE] || [];

  return (
    <div className='relative h-full flex flex-col gap-2'>
      <div className='flex justify-between'>
        <Typography variant='heading'>{staticText.faqs}</Typography>
      </div>
      <div>
        {topics.map((topic, index) => (
          <div
            key={index}
            onClick={() => handleClick(topic.id)}
            className='flex justify-between items-center mx-5 px-2 py-5 cursor-pointer hover:bg-gray-100 transition rounded-md'
          >
            <Typography variant='p' className='font-semibold'>
              {topic.text}
            </Typography>
            <BsArrowRight size={25} className='text-primary' />
          </div>
        ))}
      </div>
    </div>
  );
};

export default HelpCenter;
