/* eslint-disable no-nested-ternary */
/* eslint-disable max-lines */
import React, { useState } from 'react';
import { AiOutlineClose } from 'react-icons/ai';
import { GoArrowUpRight } from 'react-icons/go';
import { LiaCcVisa } from 'react-icons/lia';
import { TbFileInvoice } from 'react-icons/tb';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

import { BookingStatus } from '@/@types/booking';
import { ArchiveBookIcon, ChatIcon } from '@/assets/svgs';
import Breadcrumbs from '@/components/Breadcrumbs';
import CustomModal from '@/components/CustomModal';
import Loader from '@/components/Loader';
import ProfileAvatar from '@/components/ProfileAvatar';
import ProgressBar from '@/components/ProgressBar';
import { Typography } from '@/components/Typography';
import { Button } from '@/components/ui/button';
import { HELP_TOPICS, USER_ROLE } from '@/constants';
import { getBreadcrumbs } from '@/constants/breadcrumbs';
import { bookingDetails } from '@/constants/dummyData';
import { useGenericQuery } from '@/hooks/useQueryData';
import { cn } from '@/lib/utils';
import { strings } from '@/locales';
import DeleteModal from '@/pages/Bookings/components/DeleteModal';
import { useAuth } from '@/provider/AuthProvider';
import { getBookingsById } from '@/services/booking';
import { formatToTitleCase } from '@/utils/common';
import { getLocalDate } from '@/utils/dateTime';
import { formatPrice } from '@/utils/helpers';

import Separator from './Separator';

interface BookingDetailsDialogProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  setIsChatOpen: (open: boolean) => void;
  isLoading: boolean;
}

const BookingDetailsDialog: React.FC<BookingDetailsDialogProps> = ({
  isOpen,
  setIsOpen,
  isLoading,
}) => {
  const { id } = useParams<{ id: string }>();

  const { data, refetch } = useGenericQuery(['getBookingsById', id], () =>
    getBookingsById(id as string),
  );
  const { payment } = bookingDetails;

  const staticText = strings.trackOrder;
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { auth } = useAuth();

  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);

  return (
    <>
      {/* Cancel Confirmation Modal */}
      <DeleteModal
        bookingId={id ?? ''}
        isOpen={isCancelModalOpen}
        setIsOpen={setIsCancelModalOpen}
        refetch={refetch}
      />
      {!isOpen ? (
        <div
          className='fixed top-1/2 left-0 md:left-48 z-20 transform -translate-y-1/2 w-5 h-40 bg-white cursor-pointer rounded-r-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center'
          onClick={() => setIsOpen(true)}
        >
          <span className='bg-gray-300 w-1 h-12 rounded-full'></span>
        </div>
      ) : null}

      <CustomModal
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        customStyle='flex items-center left-0 md:left-48'
        innerStyle='h-full max-w-lg'
      >
        <div className='relative flex flex-col gap-2 md:gap-4'>
          {/* Close Button */}
          <div className='flex justify-between'>
            <Breadcrumbs data={getBreadcrumbs(pathname)} />
            <button
              className='absolute top-0 right-0 text-gray-500 hover:text-black'
              onClick={() => setIsOpen(false)}
              aria-label='Close Modal'
            >
              <AiOutlineClose size={20} />
            </button>
          </div>

          <div className='flex items-center justify-between gap-4'>
            <Typography variant='p' className='font-semibold text-black'>
              {staticText.jobId}: {data?.readableId}
            </Typography>
            <Button
              variant={
                data?.status === BookingStatus.PENDING_PAYMENT
                  ? 'outline'
                  : 'outline'
              }
              size='sm'
              className={` rounded-xl  text-SteelGray text-xs py-1 ${
                data?.status === BookingStatus.PENDING_PAYMENT
                  ? '  border-blue text-blue'
                  : 'bg-gray-50 border-grayLight'
              }`}
              disabled={data?.status !== BookingStatus.PENDING_PAYMENT}
              onClick={() => {
                if (data?.bookingInvoice?.invoiceUrl) {
                  window.open(data?.bookingInvoice?.invoiceUrl, '_blank');
                }
              }}
            >
              <TbFileInvoice
                color={
                  data?.status === BookingStatus.PENDING_PAYMENT
                    ? '#0f60ff '
                    : '#797979'
                }
              />
              {staticText.invoiceBtn}
            </Button>
          </div>
          <Typography
            variant='sm'
            className='flex justify-between gap-2 text-gray-600'
          >
            <span className='flex items-center gap-1'>
              <ArchiveBookIcon className='text-primary size-4' />
              {staticText.bookingDate}:{' '}
              <strong>
                {getLocalDate(data?.updatedAt, 'MMMM D, YYYY') || '-'}
              </strong>
            </span>
            <Button
              variant='link'
              className={cn('text-red-500 text-xs hidden', {
                'flex self-end':
                  auth?.user?.role === USER_ROLE.CUSTOMER
                    ? [
                        BookingStatus.BOOKING_CREATED,
                        BookingStatus.BOOKING_CONFIRMED,
                      ].includes(data?.status as BookingStatus)
                    : [
                        BookingStatus.BOOKING_CONFIRMED,
                        BookingStatus.TECH_EN_ROUTE,
                      ].includes(data?.status as BookingStatus),
              })}
              onClick={() => {
                setIsCancelModalOpen(true);
                setIsOpen(false);
              }}
            >
              {staticText.cancelBooking}
            </Button>
            {data?.status === BookingStatus.BOOKING_CANCELED ? (
              <span className='flex font-light items-end gap-1 text-red-500'>
                <strong>{staticText.canceledRequest}</strong>
              </span>
            ) : null}

            {/* |  <span className='flex items-center gap-1'>
            <EstimatedArrival />
            {staticText.estimatedTime}:{' '}
            <strong>
              {REQUEST_STATUS.INPROGRESS ? estimatedArrival : '-'}
            </strong>
          </span> */}
          </Typography>

          <Separator />

          {data?.status !== BookingStatus.BOOKING_CREATED ? (
            isLoading ? (
              <div className='flex justify-center items-center'>
                <Loader color='#9A9A9A' />{' '}
              </div>
            ) : (
              <div className='flex flex-row justify-between gap-2'>
                <div className='flex items-center'>
                  <ProfileAvatar
                    name={`${data?.technician?.fullName}`}
                    src={data?.technician?.profileImage}
                    avatarClassName='rounded-xl'
                    className='w-16 md:w-20 h-16 bg-gray-200 object-fill rounded-xl border-primary border'
                  />
                  <Typography
                    variant='sm'
                    className='ml-1 md:ml-4 flex flex-col gap-1 font-light'
                  >
                    <span>
                      {staticText.name}:
                      <strong className='text-black'>
                        {' '}
                        {data?.technician?.fullName}
                      </strong>
                    </span>
                    <span>
                      <div className='flex flex-wrap gap-1'>
                        <span className='py-0.5'>
                          {staticText.specialization}:{' '}
                        </span>
                        {data?.technician?.skillSet?.map((skill, index) => (
                          <span
                            key={index}
                            className='inline-flex items-center px-1.5 py-0.5 rounded-sm text-sm font-medium bg-[#F4F3FF] text-[#5932EA]'
                          >
                            {formatToTitleCase(skill.trim() || '-')}
                          </span>
                        )) || '-'}
                      </div>
                    </span>
                    <span className='text-black'>
                      {staticText.contact}:{' '}
                      <strong>{data?.technician?.phoneNumber}</strong>
                    </span>
                  </Typography>
                </div>
                <div className='flex flex-col gap-2'>
                  <Typography
                    variant='md'
                    className={cn('ml-auto text-black font-semibold', {
                      hidden: !data?.bookingInvoice?.total,
                    })}
                  >
                    {formatPrice(data?.bookingInvoice?.total, 'FIXED')}
                  </Typography>
                  <Button
                    variant='outline'
                    className='border-primary rounded-xl bg-gray-50 w-fit text-primary text-xs 
             disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:border-gray-300'
                    disabled={
                      data?.status === BookingStatus.BOOKING_CANCELED ||
                      data?.status === BookingStatus.BOOKING_CREATED ||
                      data?.status === BookingStatus.COMPLETED
                    }
                    onClick={() => {
                      if (data?.chat?.id) {
                        navigate('/chat', { state: { id: data?.chat?.id } });
                      }
                    }}
                  >
                    <ChatIcon />
                    {staticText.chatBtn}
                  </Button>
                </div>
              </div>
            )
          ) : (
            <span className='flex font-light justify-center items-center text-xs gap-1 text-red-500'>
              <strong>{staticText.pendingRequest}</strong>
            </span>
          )}

          <Separator />
          <ProgressBar status={data?.status as BookingStatus} />
          <Separator />
          <div className='grid grid-cols-2 gap-3 md:gap-6 mt-2 md:mt-4'>
            <div>
              <Typography variant='md' className='font-semibold text-black'>
                {staticText.payment}
              </Typography>
              <Typography
                variant='sm'
                className='flex items-center gap-2 text-gray-600'
              >
                {payment} <LiaCcVisa size={18} className='text-gray-400' />
              </Typography>
            </div>
            <div>
              <Typography variant='md' className='font-semibold text-black'>
                {staticText.location}
              </Typography>
              {isLoading ? (
                <div className='flex justify-center items-center'>-</div>
              ) : (
                <Typography
                  variant='sm'
                  className='flex items-center gap-2 text-gray-600'
                >
                  {data?.bookingDetails.address}
                </Typography>
              )}
            </div>
          </div>
          <div className='grid grid-cols-2 gap-3 md:gap-6 mt-2 md:mt-4'>
            <div className='flex flex-col gap-2'>
              <Typography variant='md' className='font-semibold text-black'>
                {staticText.needHelp}
              </Typography>
              <ul className='text-xs text-SteelGray'>
                {HELP_TOPICS.map((topic, index) => (
                  <li
                    key={index}
                    className='flex items-center py-1 courser-pointer hover:text-primary underline'
                    onClick={() => navigate(topic.route)}
                  >
                    {typeof topic.icon === 'string' ? (
                      <img
                        src={topic.icon}
                        alt={topic.text}
                        className='w-3 h-3 mr-2'
                      />
                    ) : (
                      <topic.icon className='w-3 h-3 mr-2' color='#797979' />
                    )}
                    {topic.text}
                    <GoArrowUpRight className='' />
                  </li>
                ))}
              </ul>
            </div>
            <div className='flex flex-col gap-2'>
              <Typography variant='md' className='font-semibold text-black'>
                {staticText.orderSummary}
              </Typography>
              {isLoading ? (
                <div className='flex justify-center items-center'>
                  <Loader color='#9A9A9A' />{' '}
                  {/* Replace with your spinner component */}
                </div>
              ) : data?.status === BookingStatus.BOOKING_CREATED ||
                !data?.bookingInvoice ? (
                <span className='flex font-light justify-start text-xs gap-1 text-red-500'>
                  <strong>{staticText.noInvoice}</strong>
                </span>
              ) : (
                <>
                  <Typography
                    variant='sm'
                    className='grid grid-cols-3 gap-1 md:gap-2 text-gray-600'
                  >
                    {data?.bookingInvoice?.lineItems.map((li) => (
                      <>
                        <span className='text-left col-span-2'>
                          {li.description}:
                        </span>
                        <span className='text-right'>
                          {formatPrice(li.amount, 'FIXED')}
                        </span>
                      </>
                    ))}
                    <span className='text-left col-span-2'>
                      {staticText.tax}:
                    </span>
                    <span className='text-right'>
                      {formatPrice(data?.bookingInvoice?.tax, 'FIXED')}
                    </span>
                  </Typography>

                  <Separator />

                  <Typography
                    variant='sm'
                    className='grid grid-cols-2 gap-2 text-gray-600 mb-2 md:mb-6'
                  >
                    <span className='text-left'>{staticText.totalDue}:</span>
                    <span className='text-right'>
                      {formatPrice(data?.bookingInvoice?.total, 'FIXED')}
                    </span>
                  </Typography>
                </>
              )}
            </div>
          </div>
        </div>
      </CustomModal>
    </>
  );
};
export default BookingDetailsDialog;
