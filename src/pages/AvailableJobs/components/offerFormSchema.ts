/* eslint-disable camelcase */
import { z } from 'zod';

import { PRICING_TYPE } from '@/@types/availableJobs';

export const jobModalSchema = z
  .object({
    date: z.date({ required_error: 'Date is required' }),
    time: z.date({ required_error: 'Time is required' }),
    note: z
      .string()
      .max(300, { message: 'Note must be 300 characters or less' }),
    bookingId: z.string(),
    pricingType: z.nativeEnum(PRICING_TYPE),
    price: z.number().min(1).optional(),
    hourlyRate: z.number().min(1).optional(),
  })
  .superRefine((data, ctx) => {
    if (
      data.pricingType === 'FIXED' &&
      (data.price === undefined || isNaN(data.price))
    ) {
      ctx.addIssue({
        code: 'custom',
        message: 'Price is required when pricing type is FIXED',
        path: ['price'],
      });
    }
    if (
      data.pricingType === 'HOURLY' &&
      (data.hourlyRate === undefined || isNaN(data.hourlyRate))
    ) {
      ctx.addIssue({
        code: 'custom',
        message: 'Hourly rate is required when pricing type is HOURLY',
        path: ['hourlyRate'],
      });
    }
  });
