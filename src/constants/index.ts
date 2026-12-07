import { InfoIcon } from 'lucide-react';

import { IJobCompletedData } from '@/@types/booking';
import { INVOICE_STATUS } from '@/@types/invoice';
import Slider01 from '@/assets/images/Slider-01.webp';
import Slider02 from '@/assets/images/Slider-02.webp';
import Slider03 from '@/assets/images/Slider-03.webp';
import DocumentText from '@/assets/svgs/DocumentText';
import { strings } from '@/locales';
import { ROUTES } from '@/routes';
import { formatToTitleCase } from '@/utils/common';
import { getLocalDate } from '@/utils/dateTime';
import { formatPrice } from '@/utils/helpers';

export const HELP_TOPICS = [
  {
    text: 'Booking Issues',
    icon: DocumentText,
    route: ROUTES.SUPPORT_CHAT_CREATE,
  },
  { text: 'Revisit or Rework', icon: InfoIcon, route: ROUTES.BOOKINGS },
];

export const enum USER_PROVIDER {
  EMAIL = 'EMAIL',
}

export enum USER_TYPE {
  ADMIN = 'ADMIN',
  CUSTOMER = 'CUSTOMER',
  TECHNICIAN = 'TECHNICIAN',
}

export enum USER_ROLE {
  CUSTOMER = 'CUSTOMER',
  TECHNICIAN = 'TECHNICIAN',
}

export enum LOCAL_CONSTANT {
  USER_TOKEN = 'token',
  TWO_FACTOR_TOKEN = 'two_factor_token',
  ONBOARDING_TOKEN = 'onboarding_token',
  USER = 'user',
  EMAIL = 'email',
  TECHNICIAN = 'technician',
}

export const enum SUB_ROLE {
  ACCOUNT_OFFICER = 'ACCOUNT_OFFICER',
  RECRUITMENT_MANAGER = 'RECRUITMENT_MANAGER',
}

export const enum MUTATION_STATUS {
  PENDING = 'pending',
  SUCCESS = 'success',
  FAILED = 'failed',
  ERROR = 'error',
  IDLE = 'idle',
}

export enum FIELD_TYPES {
  INPUT = 'input',
  TEXTAREA = 'textarea',
  DROPDOWN = 'dropdown',
  TEXT = 'text',
  PASSWORD = 'password',
  NUMBER = 'number',
}

export enum SKILL_SET {
  ENGINE = 'ENGINE',
  HYDRAULICS = 'HYDRAULICS',
  ELECTRICAL = 'ELECTRICAL',
  EMISSIONS = 'EMISSIONS',
  PNEUMATIC = 'PNEUMATIC',
  WELDING = 'WELDING',
}

export enum URGENCY_LEVEL {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL',
  IMMEDIATE = 'IMMEDIATE',
}

export enum GEO_CODE_STATUS {
  OK = 'OK',
  ZERO_RESULTS = 'ZERO_RESULTS',
  OVER_QUERY_LIMIT = 'OVER_QUERY_LIMIT',
  REQUEST_DENIED = 'REQUEST_DENIED',
  INVALID_REQUEST = 'INVALID_REQUEST',
  UNKNOWN_ERROR = 'UNKNOWN_ERROR',
}

export enum REQUEST_STATUS {
  PENDING = 'Pending',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled',
  TRACK_ORDER = 'Track Order',
  INVOICE = 'INVOICE',
  INPROGRESS = 'Inprogress',
}

export enum BUTTON_VARIANT {
  OUTLINE = 'outline',
  DEFAULT = 'default',
  DESTRUCTIVE = 'destructive',
  SECONDARY = 'secondary',
  GHOST = 'ghost',
  LINK = 'link',
}

export enum STAR_TYPE {
  FULL = 'full',
  HALF = 'half',
  EMPTY = 'empty',
}

export enum JOB_ACTION {
  ACCEPT = 'ACCEPT',
  REJECT = 'REJECT',
  EN_ROUTE = 'EN_ROUTE',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCEL = 'CANCEL',
}

export enum SETTINGS {
  EDIT_PERSONAL_INFORMATION = 'editPersonal Information',
  MANAGE_PAYMENT_METHOD = 'manage Payment Method',
  PREFERENCES = 'preferences',
  PRIVACY_POLICY = 'Privacy Policy',
}

export enum PAYMENT_STATUS {
  PENDING = 'Pending',
  PAID = 'Paid',
  OVERDUE = 'Overdue',
}

export enum BOOKING_TABS {
  ALL = 'all',
  PENDING = 'pending',
  IN_PROGRESS = 'in-progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  PAYMENT = 'payment',
  CONFIRMED = 'confirmed',
}

export const urgencyPriority = {
  IMMEDIATE: 1,
  CRITICAL: 2,
  HIGH: 3,
  MEDIUM: 4,
  LOW: 5,
};

export const invoiceStatusPriority = {
  [INVOICE_STATUS.OVER_DUE]: 1,
  [INVOICE_STATUS.PENDING]: 2,
  [INVOICE_STATUS.FAILED]: 3,
  [INVOICE_STATUS.PAID]: 4,
};

export const statusPriority = {
  [PAYMENT_STATUS.OVERDUE]: 1,
  [PAYMENT_STATUS.PENDING]: 2,
  [PAYMENT_STATUS.PAID]: 3,
};

export enum INDICATOR_STATE {
  ERROR = 'Error',
  LOADING = 'Loading',
  EMPTY = 'Empty',
}

export const filterAdminOptions = [
  { label: 'Created At', value: 'createdAt' },
  { label: 'Urgency', value: 'urgency' },
  { label: 'Status', value: 'status' },
];

export const enum ADMIN_PORTAL {
  USER = 'USER',
  JOB = 'JOB',
  INVOICE = 'INVOICE',
}

export const enum ADMIN_BUTTONS {
  SUSPEND = 'SUSPEND',
  RESEND = 'RESEND',
  VIEW = 'VIEW',
}

export const SLIDER_IMAGES = [
  {
    id: '01',
    src: Slider01,
    alt: 'first slider',
  },
  {
    id: '02',
    src: Slider02,
    alt: 'second slider',
  },
  {
    id: '03',
    src: Slider03,
    alt: 'third slider',
  },
];

export const SERVICE_CATEGORY_OPTIONS = [
  { value: SKILL_SET.ENGINE, label: 'Engine' },
  { value: SKILL_SET.HYDRAULICS, label: 'Hydraulics' },
  { value: SKILL_SET.ELECTRICAL, label: 'Electrical' },
  { value: SKILL_SET.EMISSIONS, label: 'Emissions' },
  { value: SKILL_SET.PNEUMATIC, label: 'Pneumatic' },
  { value: SKILL_SET.WELDING, label: 'Welding' },
];

export const URGENCY_OPTIONS = [
  { value: URGENCY_LEVEL.LOW, label: 'Low Priority' },
  { value: URGENCY_LEVEL.MEDIUM, label: 'Medium Priority' },
  { value: URGENCY_LEVEL.HIGH, label: 'High Priority' },
  { value: URGENCY_LEVEL.CRITICAL, label: 'Critical Priority' },
  { value: URGENCY_LEVEL.IMMEDIATE, label: 'Immediate Priority' },
];

export const DEFAULT_CENTER = {
  lat: 37.7749,
  lng: -122.4194,
};

export const ROWS_PER_PAGE = 5;
export const INVOICE_ROWS_PER_PAGE = 6;

export const STEPS = [
  {
    label: strings.progressBar.bookingConfirmed,
    status: REQUEST_STATUS.PENDING,
  },
  {
    label: strings.progressBar.technicianEnRoute,
    status: REQUEST_STATUS.TRACK_ORDER,
  },
  { label: strings.progressBar.inProgress, status: REQUEST_STATUS.INPROGRESS },
  { label: strings.progressBar.completed, status: REQUEST_STATUS.COMPLETED },
];

export const SETTINGS_OPTIONS = [
  {
    text: strings.settings.settings_options.editPersonalInformation,
    location: ROUTES.EDIT_PERSONAL_INFO,
  },
  {
    text: strings.settings.settings_options.managePaymentMethod,
    location: ROUTES.MANAGE_PAYMENT_METHOD,
  },
  {
    text: strings.settings.settings_options.preferences,
    location: ROUTES.PREFERENCES,
  },
  {
    text: strings.settings.settings_options.privacyPolicy,
    location: ROUTES.PRIVACY_POLICY,
  },
];

export const mimeTypes: Record<string, string> = {
  '.pdf': 'application/pdf',
  '.docx':
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.doc': 'application/msword',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.csv': 'text/csv',
};

export const jobCompletedModalFields = (data: IJobCompletedData) => [
  {
    label: strings.jobCompleted.service,
    value: formatToTitleCase(data.service || '-'),
  },
  {
    label: strings.jobCompleted.bookingDate,
    value: getLocalDate(data.bookingDate, 'MMMM D, YYYY') || '-',
  },
  { label: strings.jobCompleted.contact, value: data.contact },
  {
    label: strings.jobCompleted.totalAmount,
    value:
      data.bookingInvoice?.total === null
        ? '$0'
        : formatPrice(data.bookingInvoice?.total, 'FIXED'),
  },
];

export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
