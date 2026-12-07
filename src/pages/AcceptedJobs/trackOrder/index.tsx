import React, { useEffect, useState } from 'react';

import { IBookingResponse } from '@/@types/booking';
import { IParticipant } from '@/@types/chat';
import DetailsCard from '@/components/DetailsCard';
import { useGenericQuery } from '@/hooks/useQueryData';
import ChatAreaModal from '@/pages/TrackOrder/components/ChatAreaModal';
import MapWithRoute from '@/pages/TrackOrder/components/MapWithRoute';
import { getBookingsById } from '@/services/booking';

import { ACCEPTED_JOB_PAGE_TYPE } from '../components/ActionsCell';

import BillingModal from './BillingModal';

const AcceptedJobsTrackOrder: React.FC<{ id: string }> = ({ id }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isBillingOpen, setIsBillingOpen] = useState(false);

  const { data, refetch } = useGenericQuery(['getBookingsById', id], () =>
    getBookingsById(id as string),
  );

  const [startPoint, setStartPoint] = useState({
    lat: 0,
    lng: 0,
    address: '',
  });

  const [endPoint, setEndPoint] = useState({
    lat: 0,
    lng: 0,
    address: '',
  });

  useEffect(() => {
    if (data) {
      setStartPoint({
        lat: Number(data?.bookingDetails?.location?.lat ?? 0),
        lng: Number(data?.bookingDetails?.location?.lng ?? 0),
        address: data?.bookingDetails?.address || 'Address Not Available',
      });

      setEndPoint({
        lat: Number(data?.offers?.[0]?.location?.lat ?? 0),
        lng: Number(data?.offers?.[0]?.location?.lng ?? 0),
        address:
          data?.offers?.[0]?.location?.address || 'Address Not Available',
      });
    }
  }, [data]);

  return (
    <div className='relative'>
      <DetailsCard
        id={id || ''}
        pageType={ACCEPTED_JOB_PAGE_TYPE.TRACK_ORDER}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        setIsChatOpen={setIsChatOpen}
        setIsBillionOpen={setIsBillingOpen}
        onChange={(isRefetch: boolean) => {
          if (isRefetch) {
            refetch();
          }
        }}
      />
      <div className='w-full h-full absolute top-0 left-0'>
        <MapWithRoute startPoint={startPoint} endPoint={endPoint} />
      </div>
      <ChatAreaModal
        isOpen={isChatOpen}
        setIsOpen={setIsChatOpen}
        onClose={() => setIsChatOpen(false)}
        data={data?.customer as unknown as IParticipant}
      />
      <BillingModal
        bookingData={data as IBookingResponse}
        isOpen={isBillingOpen}
        setIsOpen={setIsBillingOpen}
        onClose={(status) => {
          if (status) {
            refetch();
          }
          setIsBillingOpen(false);
        }}
      />
    </div>
  );
};

export default AcceptedJobsTrackOrder;
