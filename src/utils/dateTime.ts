import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import utc from 'dayjs/plugin/utc';

import { strings } from '@/locales';

dayjs.extend(utc);
dayjs.extend(localizedFormat);

export const getLocalDate = (date?: string, format: string = 'MMM D, YYYY') => {
  if (!date) return date;
  const utcDate = dayjs.utc(date).local();
  return utcDate.format(format);
};

export const formatTimestamp = (date?: string) => {
  if (!date) return date;

  const utcDate = dayjs.utc(date).local();
  const now = dayjs();
  const yesterday = now.subtract(1, 'day');

  if (utcDate.isSame(now, 'day')) {
    return `Today at ${utcDate.format('hh:mm A')}`;
  } else if (utcDate.isSame(yesterday, 'day')) {
    return `Yesterday at ${utcDate.format('hh:mm A')}`;
  }

  return `${utcDate.format('MMM D, YYYY')} at ${utcDate.format('hh:mm A')}`;
};

export const formatTimestampForChat = (date?: string) => {
  if (!date) return date;

  const utcDate = dayjs.utc(date).local();
  const now = dayjs();
  const yesterday = now.subtract(1, 'day');

  if (now.diff(utcDate, 'seconds') < 60) {
    return strings.chatScreen.secondsAgo.replace(
      '{count}',
      now.diff(utcDate, 'seconds').toString(),
    );
  }
  if (now.diff(utcDate, 'minutes') < 60) {
    return strings.chatScreen.minutesAgo.replace(
      '{count}',
      now.diff(utcDate, 'minutes').toString(),
    );
  }
  if (utcDate.isSame(now, 'day')) {
    return strings.chatScreen.today.replace(
      '{time}',
      utcDate.format('hh:mm A'),
    );
  }
  if (utcDate.isSame(yesterday, 'day')) {
    return strings.chatScreen.yesterday.replace(
      '{time}',
      utcDate.format('hh:mm A'),
    );
  }
  if (now.diff(utcDate, 'days') < 7) {
    return strings.chatScreen.daysAgo.replace(
      '{count}',
      now.diff(utcDate, 'days').toString(),
    );
  }
  if (now.diff(utcDate, 'weeks') < 4) {
    return strings.chatScreen.weeksAgo.replace(
      '{count}',
      now.diff(utcDate, 'weeks').toString(),
    );
  }
  return strings.chatScreen.dateFormat
    .replace('{date}', utcDate.format('MMMM D, YYYY'))
    .replace('{time}', utcDate.format('hh:mm A'));
};
