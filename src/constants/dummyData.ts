import { BookingStatus } from '@/@types/booking';
import { IDocument } from '@/@types/dummyTypes';
import DocumentText from '@/assets/svgs/DocumentText';
import InfoIcon from '@/assets/svgs/infoCircle.svg';
import { DOCUMENT_TYPE } from '@/pages/EditPersonalProfile/components/AddDocument';
import { ROUTES } from '@/routes';

import { PAYMENT_STATUS } from '.';

// dummyData.ts
export const bookingDetails = {
  id: '3354654654526',
  bookingDate: 'November 18, 2024',
  estimatedArrival: '04:24 PM',
  customer: {
    name: 'Alex',
    specialization: 'Hydraulic Systems Expert',
    contact: '+1 561-555-7689',
  },
  progress: BookingStatus.IN_PROGRESS,
  payment: 'Visa **56',
  location: '123 Anywhere Street, TN, USA, 47401',
  helpTopics: [
    { text: 'Booking Issues', icon: DocumentText, route: ROUTES.HELP_CENTER },
    { text: 'Revisit or Rework', icon: InfoIcon, route: ROUTES.HELP_CENTER },
  ],
  orderSummary: {
    serviceCost: 0,
    discount: 0,
    travelFee: 0,
    tax: 0,
    totalDue: 0,
  },
};

export const chatAvatarLink =
  'https://dummyimage.com/128x128/354ea1/ffffff&text=G';

export const dummyInvoiceData = [
  {
    id: '1',
    invoiceNo: 'INV-1001',
    technician: 'Sarah Connor',
    status: PAYMENT_STATUS.PAID,
    date: '11/10/2024',
    dueDate: '11/15/2024',
    amount: '$250.00',
  },
  {
    id: '2',
    invoiceNo: 'INV-1002',
    technician: 'John Doe',
    status: PAYMENT_STATUS.PENDING,
    date: '11/12/2024',
    dueDate: '11/17/2024',
    amount: '$150.00',
  },
  {
    id: '3',
    invoiceNo: 'INV-1003',
    technician: 'Alice Smith',
    status: PAYMENT_STATUS.OVERDUE,
    date: '11/08/2024',
    dueDate: '11/13/2024',
    amount: '$300.00',
  },
  {
    id: '4',
    invoiceNo: 'INV-1004',
    technician: 'Bob Johnson',
    status: PAYMENT_STATUS.OVERDUE,
    date: '11/15/2024',
    dueDate: '11/20/2024',
    amount: '$400.00',
  },
  {
    id: '5',
    invoiceNo: 'INV-1005',
    technician: 'Clara Oswald',
    status: PAYMENT_STATUS.PENDING,
    date: '11/09/2024',
    dueDate: '11/14/2024',
    amount: '$200.00',
  },
  {
    id: '6',
    invoiceNo: 'INV-1006',
    technician: 'Tom Hanks',
    status: PAYMENT_STATUS.OVERDUE,
    date: '11/07/2024',
    dueDate: '11/12/2024',
    amount: '$350.00',
  },
];

export const dummyDocumentData: IDocument[] = [
  {
    name: 'First Document',
    attachments: [
      {
        url: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f',
        name: 'nature.jpg',
      },
      {
        url: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f',
        name: 'nature.jpg',
      },
    ],
    docType: DOCUMENT_TYPE.CERTIFICATION,
    id: '1',
  },
  {
    name: 'Second Document',
    attachments: [
      {
        url: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f',
        name: 'nature.jpg',
      },
      {
        url: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f',
        name: 'nature.jpg',
      },
    ],
    docType: DOCUMENT_TYPE.EXPERIENCE,
    id: '2',
  },
];

export const technicians = [
  {
    name: 'John Doe',
    email: 'john@gmail.com',
    image: 'https://randomuser.me/api/portraits/men/1.jpg',
  },
  {
    name: 'George Litz',
    email: 'georgelitz@gmail.com',
    image: 'https://randomuser.me/api/portraits/men/2.jpg',
  },
  {
    name: 'John Miller',
    email: 'jmiller@gmail.com',
    image: 'https://randomuser.me/api/portraits/men/3.jpg',
  },
  {
    name: 'Jane Johnson',
    email: 'jj@gmail.com',
    image: 'https://randomuser.me/api/portraits/women/1.jpg',
  },
  {
    name: 'Mezei Ágnes',
    email: 'fefekartika@gmail.com',
    image: 'https://randomuser.me/api/portraits/women/2.jpg',
  },
  {
    name: 'Katona Beatrix',
    email: 'edobram@gmail.com',
    image: 'https://randomuser.me/api/portraits/women/3.jpg',
  },
  {
    name: 'Halász Emese',
    email: 'jiloputri@yahoo.com',
    image: 'https://randomuser.me/api/portraits/women/4.jpg',
  },
];

export const technicianLocations = [
  { id: 1, lat: 37.7749, lng: -122.4194 },
  { id: 2, lat: 40.7128, lng: -74.006 },
  { id: 3, lat: 34.0522, lng: -118.2437 },
];

export const mapContainerStyle = {
  width: '100%',
  height: '400px',
  borderRadius: '12px',
  overflow: 'hidden',
};
export const center = { lat: 39.8283, lng: -98.5795 };
