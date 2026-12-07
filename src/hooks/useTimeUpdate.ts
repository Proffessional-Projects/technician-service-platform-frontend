import { useEffect, useState } from 'react';

import { formatTimestampForChat } from '@/utils/dateTime';

export const useTimeUpdate = (timestamp: string | undefined) => {
  const [formattedTime, setFormattedTime] = useState('');

  useEffect(() => {
    // Immediate update when timestamp changes
    setFormattedTime(formatTimestampForChat(timestamp) || '');

    const getRandomInterval = () =>
      Math.floor(Math.random() * (10000 - 5000 + 1) + 5000);

    let interval: NodeJS.Timeout;
    const updateTime = () => {
      setFormattedTime(formatTimestampForChat(timestamp) || '');
      interval = setTimeout(updateTime, getRandomInterval());
    };

    interval = setTimeout(updateTime, getRandomInterval());
    return () => clearTimeout(interval);
  }, [timestamp]); // Re-run effect when timestamp changes

  return formattedTime;
};
