import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import { BookingStatus, IJobCompletedData } from '@/@types/booking';
import { IChat, IParticipant } from '@/@types/chat';
import { useGenericQuery } from '@/hooks/useQueryData';
import { getBookingsById } from '@/services/booking';

import ChatAreaModal from './components/ChatAreaModal';
import BookingDetailsDialog from './components/DialogContent';
import JobCompleted from './components/JobCompleted';
import MapWithRoute from './components/MapWithRoute';

const TrackOrder: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [isDialogOpen, setIsDialogOpen] = useState(true);
  const [isJobCompleted, setIsJobCompleted] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const { data, isLoading } = useGenericQuery(
    ['getBookingsById', id],
    () => getBookingsById(id as string),
    {
      refetchInterval: (query) => (query.state.data ? 10000 : false),
      refetchIntervalInBackground: true,
    },
  );

  const [startPoint, setStartPoint] = useState({
    lat: 0,
    lng: 0,
    address: 'Address Not Available',
  });

  const [endPoint, setEndPoint] = useState({
    lat: 0,
    lng: 0,
    address: 'Address Not Available',
  });

  // Update start and end points when data is available
  useEffect(() => {
    if (data) {
      setStartPoint({
        lat: Number(data?.bookingDetails?.location?.lat) || 0,
        lng: Number(data?.bookingDetails?.location?.lng) || 0,
        address: data?.bookingDetails?.address || 'Address Not Available',
      });

      const offerLocation = data?.offers?.[0]?.location;

      setEndPoint({
        lat:
          offerLocation && !isNaN(Number(offerLocation.lat))
            ? Number(offerLocation.lat)
            : 0,
        lng:
          offerLocation && !isNaN(Number(offerLocation.lng))
            ? Number(offerLocation.lng)
            : 0,
        address: offerLocation?.address || 'Address Not Available',
      });
    }
  }, [data]);

  const JobCompletedData = {
    id: data?.id,
    technicianProfileImage: data?.technician?.profileImage,
    technicianName: data?.technician?.fullName,
    technicianId: data?.technicianId,
    service: data?.technician?.skillSet,
    contact: data?.technician?.phoneNumber,
    updatedAt: data?.updatedAt,
    bookingDate: data?.createdAt,
    totalAmount: data?.bookingInvoice?.total,
    status: data?.status,
    review: data?.review,
    bookingInvoice: data?.bookingInvoice,
  };

  const TechnicianData = {
    profileImage: data?.technician?.profileImage,
    fullName: data?.technician?.fullName,
    id: data?.technicianId,
  };

  return (
    <div>
      <div className='relative'>
        <BookingDetailsDialog
          isOpen={isDialogOpen}
          setIsOpen={setIsDialogOpen}
          setIsChatOpen={setIsChatOpen}
          isLoading={isLoading}
        />
        {!isLoading && data && (
          <div className='w-full h-full absolute top-0 left-0'>
            <MapWithRoute
              startPoint={startPoint}
              endPoint={endPoint}
              status={data?.status as BookingStatus}
            />
          </div>
        )}
        <ChatAreaModal
          isOpen={isChatOpen}
          setIsOpen={setIsChatOpen}
          onClose={() => setIsChatOpen(false)}
          data={TechnicianData as unknown as IParticipant}
          chat={data?.chat as IChat}
        />
      </div>

      {isJobCompleted && (
        <JobCompleted
          isOpen={isJobCompleted}
          onPrimaryAction={() => {}}
          data={JobCompletedData as IJobCompletedData}
          onClose={() => setIsJobCompleted(false)}
        />
      )}
    </div>
  );
};

export default TrackOrder;
