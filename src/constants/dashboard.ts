import { BookingStatus } from '@/@types/booking';

export const JOB_STATUS_MAP: Record<
  BookingStatus,
  { label: string; color: string }
> = {
  COMPLETED: { label: 'Completed', color: 'blue' },
  BOOKING_CREATED: { label: 'Created', color: 'SteelGray' },
  TECH_EN_ROUTE: { label: 'En Route', color: 'deereGreen' },
  IN_PROGRESS: { label: 'In Progress', color: 'orangeCrush' },
  PENDING_PAYMENT: { label: 'Pending Payment', color: 'SteelGray' },
  BOOKING_CANCELED: { label: 'Canceled', color: 'tomatoRed' },
  BOOKING_CONFIRMED: { label: 'Confirmed', color: 'deereGreen' },
};

export enum USER_STATUS {
  SUSPENDED = 'SUSPENDED',
}
