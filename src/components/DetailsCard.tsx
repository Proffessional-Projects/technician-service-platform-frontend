/* eslint-disable max-lines */
import React, { useState } from 'react';
import { AiOutlineClose } from 'react-icons/ai';
import { useLocation, useNavigate } from 'react-router-dom';

import { BookingStatus } from '@/@types/booking';
import { ChatIcon } from '@/assets/svgs';
import AttachmentPreview from '@/components/AttachmentPreview';
import ProfileAvatar from '@/components/ProfileAvatar';
import { Typography } from '@/components/Typography';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { JOB_ACTION } from '@/constants';
import { getBreadcrumbs } from '@/constants/breadcrumbs';
import { useInvalidateQueries } from '@/hooks/useInvalidateQueries';
import { useGenericQuery } from '@/hooks/useQueryData';
import { cn } from '@/lib/utils';
import { strings } from '@/locales';
import { ACCEPTED_JOB_PAGE_TYPE } from '@/pages/AcceptedJobs/components/ActionsCell';
import CancelJobModal from '@/pages/AcceptedJobs/trackOrder/CancelJobModal';
import TechEnRouteModal from '@/pages/AcceptedJobs/trackOrder/TechEnRouteModal';
import { useAuth } from '@/provider/AuthProvider';
import { useSidebarContext } from '@/provider/SidebarProvider';
import { BookingActions, getBookingsById } from '@/services/booking';
import { formatToTitleCase } from '@/utils/common';

import Breadcrumbs from './Breadcrumbs';
import CustomModal from './CustomModal';
import Loader from './Loader';
import ProgressBar from './ProgressBar';
import StarRating from './StarRating';
import TooltipComponent from './Tooltip';

interface JobDetailsCardProps {
  id: string;
  pageType?: ACCEPTED_JOB_PAGE_TYPE;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  setIsChatOpen?: (open: boolean) => void;
  setIsBillionOpen?: (open: boolean) => void;
  onChange?: (isNeedRefetch: boolean) => void;
}

const DetailsCard: React.FC<JobDetailsCardProps> = ({
  id,
  pageType,
  isOpen,
  setIsOpen,
  setIsChatOpen,
  setIsBillionOpen,
  onChange,
}) => {
  const staticText = strings.availableJobs.jobDetails;
  const { pathname } = useLocation();
  const { isAdmin } = useAuth();
  const [isTechEnRouteModalOpen, setIsTechEnRouteModalOpen] = useState(false);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const navigate = useNavigate();
  const { sidebarExpand } = useSidebarContext();
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [isRefetching, setIsRefetching] = React.useState(false);
  const { invalidateAllAcceptedBookings } = useInvalidateQueries();
  const { data, isLoading, refetch } = useGenericQuery(
    ['getBookingsById', id],
    () => getBookingsById(id as string),
    {
      refetchInterval: (query) => (query.state.data ? 10000 : false),
      refetchIntervalInBackground: true,
    },
  );

  const handleStartJob = async () => {
    setIsProcessing(true);
    try {
      await BookingActions({ jobId: id, action: JOB_ACTION.IN_PROGRESS });
      // Update local state immediately after API call
      if (data) {
        data.status = BookingStatus.IN_PROGRESS;
      }
      setIsProcessing(false);
      setIsRefetching(true);
      // Only refetch is async, invalidate is sync
      await refetch();
      invalidateAllAcceptedBookings();
    } catch (error) {
      setIsProcessing(false);
    } finally {
      setIsRefetching(false);
    }
  };

  const actionButtonsMap: Record<BookingStatus, React.ReactNode> = {
    [BookingStatus.BOOKING_CONFIRMED]: (
      <>
        <Button
          variant='outline'
          className='w-full'
          onClick={() => setIsCancelModalOpen(true)}
          disabled={isProcessing || isRefetching}
        >
          {staticText.cancel}
        </Button>
        <Button
          variant='default'
          className='w-full'
          onClick={() => setIsTechEnRouteModalOpen(true)}
          disabled={isProcessing || isRefetching}
        >
          {isProcessing ? <Loader color='#9A9A9A' /> : staticText.enRoute}
        </Button>
      </>
    ),
    [BookingStatus.TECH_EN_ROUTE]: (
      <>
        <Button
          variant='outline'
          className='w-full'
          onClick={() => setIsCancelModalOpen(true)}
          disabled={isProcessing || isRefetching}
        >
          {staticText.cancel}
        </Button>
        <Button
          variant='default'
          disabled={isProcessing || isRefetching}
          className='w-full'
          onClick={handleStartJob}
        >
          {isProcessing ? <Loader color='#9A9A9A' /> : staticText.startJob}
        </Button>
      </>
    ),
    [BookingStatus.IN_PROGRESS]: (
      <>
        <Button
          variant='outline'
          className='w-full'
          disabled
          onClick={() => setIsCancelModalOpen(true)}
        >
          {staticText.cancel}
        </Button>
        <Button
          onClick={() => setIsBillionOpen && setIsBillionOpen(true)}
          variant='default'
          className='w-full'
          disabled={isProcessing}
        >
          {isProcessing ? (
            <Loader color='#9A9A9A' />
          ) : (
            staticText.generateInvoice
          )}
        </Button>
      </>
    ),
    [BookingStatus.PENDING_PAYMENT]: undefined,
    [BookingStatus.COMPLETED]: undefined,
    [BookingStatus.BOOKING_CANCELED]: undefined,
    [BookingStatus.BOOKING_CREATED]: undefined,
  };

  const DetailRow = ({
    label,
    value,
    child,
  }: {
    label: string;
    value?: string | string[];
    child?: React.ReactElement;
  }) => (
    <div className='flex flex-col'>
      <Typography variant='md' className='font-semibold text-black'>
        {label}
      </Typography>
      {child || (
        <Typography variant='sm' className='text-gray-600'>
          {child || value || '-'}
        </Typography>
      )}
    </div>
  );

  return (
    <>
      {pageType === ACCEPTED_JOB_PAGE_TYPE.TRACK_ORDER && !isOpen ? (
        <div
          className={cn(
            'fixed top-1/2 left-0 z-20 transform -translate-y-1/2 w-5 h-40 bg-white cursor-pointer rounded-r-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center',
            {
              'md:left-48': sidebarExpand,
              'md:left-16': !sidebarExpand,
            },
          )}
          onClick={() => setIsOpen(true)}
        >
          <span className='bg-gray-300 w-1 h-12 rounded-full'></span>
        </div>
      ) : null}

      <CustomModal
        isOpen={isOpen}
        setIsOpen={(open: boolean) => setIsOpen(open)}
        customStyle={`flex items-center left-0 ${isAdmin ? 'md:left-52' : 'md:left-48'}`}
        innerStyle='h-full max-w-lg'
      >
        <div className='flex justify-between mb-4'>
          <Breadcrumbs data={getBreadcrumbs(pathname)} />
          {pageType === ACCEPTED_JOB_PAGE_TYPE.TRACK_ORDER && (
            <button
              className='absolute top-4 right-4 text-gray-500 hover:text-black'
              onClick={() => setIsOpen && setIsOpen(false)}
              aria-label='Close Modal'
            >
              <AiOutlineClose size={20} />
            </button>
          )}
        </div>

        <div className='relative flex flex-col gap-4'>
          <Typography variant='p' className='font-semibold text-black'>
            {staticText.jobId} {data?.readableId}
          </Typography>
          <Separator />
          {isLoading ? (
            <div className='flex justify-center items-center'>
              <Loader color='#9A9A9A' />{' '}
            </div>
          ) : (
            <div className='flex flex-row justify-between gap-2 md:gap-6'>
              <div className='flex items-center'>
                <ProfileAvatar
                  name={(data?.customer?.fullName as string) || '-'}
                  src={(data?.customer?.profileImage as string) || ''}
                  avatarClassName='rounded-xl'
                  className='w-16 md:w-20 h-16 bg-gray-200 object-fill rounded-xl border-primary border'
                />

                <Typography
                  variant='sm'
                  className='ml-4 flex flex-col gap-1 font-light'
                >
                  <span>
                    {staticText.name}:{' '}
                    <strong className='text-black'>
                      {data?.customer?.fullName || '-'}
                    </strong>
                  </span>
                  <span className='text-black'>
                    {staticText.contact}:{' '}
                    <strong>{data?.customer?.phoneNumber || '-'}</strong>
                  </span>
                </Typography>
              </div>
              {pageType === ACCEPTED_JOB_PAGE_TYPE.TRACK_ORDER &&
              setIsChatOpen ? (
                <div className='flex'>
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
              ) : null}
            </div>
          )}
          <Separator />
          {pageType === ACCEPTED_JOB_PAGE_TYPE.TRACK_ORDER && (
            <>
              <ProgressBar status={data?.status as BookingStatus} />
              <Separator />
            </>
          )}
          <div className='grid grid-cols-2 gap-4 md:gap-12'>
            <DetailRow
              label={staticText.serviceCategory}
              value={data?.bookingDetails?.serviceCategory}
            />
            <DetailRow
              label={staticText.location}
              value={data?.bookingDetails?.address}
            />
          </div>
          <Separator />
          <div className='grid grid-cols-2 gap-4 md:gap-12'>
            <DetailRow
              label={staticText.machineType}
              value={data?.bookingDetails?.machineryType}
            />
            <DetailRow
              label={staticText.urgency}
              value={formatToTitleCase(data?.bookingDetails?.urgency as string)}
            />
          </div>
          <Separator />

          <DetailRow
            label={staticText.notes}
            child={
              <TooltipComponent
                text={data?.bookingDetails?.notes || '-'}
                align='start'
                className='max-w-64 max-h-24 overflow-scroll scrollbarHidden'
                trigger={
                  <div className='w-full text-left'>
                    <Typography
                      variant='sm'
                      className='text-gray-600 w-full line-clamp-2'
                    >
                      {data?.bookingDetails?.notes || '-'}
                    </Typography>
                  </div>
                }
              />
            }
          />

          {data?.review ? (
            <>
              <Separator />

              <div className='grid grid-cols-2 gap-4'>
                <Typography variant='md' className='font-semibold text-black'>
                  {staticText.review}
                </Typography>

                <StarRating
                  isInteractive={false}
                  totalStars={5}
                  staticRating={data?.review?.rating ?? 0}
                  starSize={20}
                  allowHalfStars
                />
              </div>

              <TooltipComponent
                text={data?.review?.review || '-'}
                align='start'
                className='max-w-64 max-h-24 overflow-scroll scrollbarHidden'
                trigger={
                  <div className='w-full text-left'>
                    <Typography
                      variant='sm'
                      className='text-gray-600  w-full text-start line-clamp-2'
                    >
                      {data?.review?.review || '-'}
                    </Typography>
                  </div>
                }
              />
            </>
          ) : null}

          {pageType === ACCEPTED_JOB_PAGE_TYPE.VIEW_DETAILS ? (
            <div className='flex flex-col'>
              <Typography variant='md' className='font-semibold text-black'>
                {staticText.uploadedPictures}
              </Typography>
              <AttachmentPreview
                attachments={
                  data?.bookingDetails?.attachment?.map((attachment) => ({
                    url: attachment.url,
                    name: attachment.name,
                  })) || []
                }
              />
            </div>
          ) : null}
          {pageType === ACCEPTED_JOB_PAGE_TYPE.TRACK_ORDER && (
            <div>
              {isLoading ? (
                <div className='flex justify-center items-center'>
                  <Loader color='#9A9A9A' />{' '}
                </div>
              ) : (
                <div className='flex justify-center items-center w-full gap-2'>
                  {actionButtonsMap[data?.status as BookingStatus] || null}
                </div>
              )}
            </div>
          )}
        </div>
      </CustomModal>

      <TechEnRouteModal
        isOpen={isTechEnRouteModalOpen}
        onClose={() => setIsTechEnRouteModalOpen(false)}
        jobId={id}
        onSuccess={async () => {
          setIsProcessing(true);
          try {
            // Update local state immediately after API call
            if (data) {
              data.status = BookingStatus.TECH_EN_ROUTE;
            }
            setIsProcessing(false);
            setIsRefetching(true);
            setIsTechEnRouteModalOpen(false);
            // Only refetch is async, invalidate is sync
            await refetch();
            invalidateAllAcceptedBookings();
            onChange?.(true);
          } catch (error) {
            setIsProcessing(false);
          } finally {
            setIsRefetching(false);
          }
        }}
      />
      <CancelJobModal
        isOpen={isCancelModalOpen}
        onClose={async (status) => {
          if (status) {
            setIsProcessing(true);
            try {
              // Update local state immediately after API call
              if (data) {
                data.status = BookingStatus.BOOKING_CANCELED;
              }
              setIsProcessing(false);
              setIsRefetching(true);
              // Only refetch is async, invalidate is sync
              await refetch();
              invalidateAllAcceptedBookings();
            } catch (error) {
              setIsProcessing(false);
            } finally {
              setIsRefetching(false);
            }
          }
          setIsCancelModalOpen(false);
        }}
        jobId={id}
      />
    </>
  );
};
export default DetailsCard;
