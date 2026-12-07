import { isValidPhoneNumber } from 'react-phone-number-input';
import { z } from 'zod';

import { SKILL_SET } from '@/constants';
import { strings } from '@/locales';

export const certificationSchema = z.object({
  name: z.string().min(1, 'Attachment name is required'),
  url: z.string().min(1, 'Attachment File is required').url('Invalid URL'),
});

export const technicianDetailsSchema = z.object({
  skillSet: z
    .array(z.nativeEnum(SKILL_SET))
    .refine((value) => value.some((item) => item), {
      message: 'You have to select at least one item.',
    }),
  certificatesDocs: z.array(certificationSchema),
  experienceDocs: z.array(certificationSchema),
  country: z.string().min(1, 'Country is required'),
  state: z.string().min(1, 'State is required'),
  city: z.string().min(1, 'City is required'),
  profileImage: z.string().min(1, 'Profile image is required'),
  hourlyRate: z
    .number()
    .min(0.1, 'Hourly rate must be at least $0.10')
    .max(5000, 'Hourly rate cannot exceed $5000'),
});

export type ITechnicianDetailsFields = z.infer<typeof technicianDetailsSchema>;
// Basic profile schema (for non-technician users)
export const ProfileSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  phoneNumber: z
    .string()
    .min(1, 'Phone number is required')
    .refine((value) => isValidPhoneNumber(value), {
      message: strings.errors.phoneNumber.invalid,
    }),
  profileImage: z.string().min(1, 'Profile image is required'),
});

export const TechSchema = z.object({
  skillSet: z
    .array(z.nativeEnum(SKILL_SET))
    .refine((value) => value.some((item) => item), {
      message: 'You have to select at least one item.',
    }),
  certificatesDocs: z.array(certificationSchema),
  experienceDocs: z.array(certificationSchema),
  country: z.string().min(1, 'Country is required'),
  state: z.string().min(1, 'State is required'),
  city: z.string().min(1, 'City is required'),
  hourlyRate: z
    .number()
    .min(0.1, 'Hourly rate must be at least $0.10')
    .max(5000, 'Hourly rate cannot exceed $5000'),
});

export const TechnicianProfileSchema = ProfileSchema.extend({
  technician: TechSchema,
});
