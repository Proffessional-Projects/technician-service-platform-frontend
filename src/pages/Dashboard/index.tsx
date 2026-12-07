/* eslint-disable max-lines */
import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader } from 'lucide-react';

import { ActivityIcon, JobIcon, PeopleIcon } from '@/assets/svgs';
import MarkIcon from '@/assets/svgs/markIcon.svg';
import { AdminAvailableTechniciansLoader } from '@/components/Loaders';
import ProfileBadge from '@/components/ProfileBadge';
import { Typography } from '@/components/Typography';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scrollArea';
import { center, mapContainerStyle } from '@/constants/dummyData';
import { useGenericQuery } from '@/hooks/useQueryData';
import { strings } from '@/locales';
import Analytics from '@/pages/Dashboard/Analytics';
import { ROUTES } from '@/routes';
import { getDashboardStatsFn, getOnGoingJobsFn } from '@/services/admin';
import {
  GoogleMap,
  InfoWindowF,
  Marker,
  OverlayView,
  useLoadScript,
} from '@react-google-maps/api';

import { JOB_STATUS_MAP } from './../../constants/dashboard';
import RevenueSummary from './RevenueSummary';

interface DashboardProps {
  userName?: string;
}

const Dashboard: React.FC<DashboardProps> = ({ userName }) => {
  const [openInfoWindowId, setOpenInfoWindowId] = useState<string | null>(null);
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const mapRef = useRef<google.maps.Map | null>(null);
  const staticText = strings.dashboard;
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY || '',
  });
  const { data, isLoading } = useGenericQuery(
    ['dashboard-stats'],
    getDashboardStatsFn,
  );
  const { data: activeJobs, isLoading: activeJobsLoading } = useGenericQuery(
    ['active-jobs'],
    getOnGoingJobsFn,
  );

  const handleJobStatuses = () => {
    return (
      data?.jobs?.map(({ status, count }) => ({
        ...JOB_STATUS_MAP[status],
        count: count,
      })) || []
    );
  };

  const handleTechniciansStatus = () => {
    return (
      data?.technicians?.map(({ verifiedByAdmin, count }) => ({
        label: verifiedByAdmin ? staticText.verified : staticText.pending,
        count: count,
        color: verifiedByAdmin ? 'deereGreen' : 'SteelGray',
      })) || []
    );
  };

  const handleCustomersStatus = () => [
    {
      label: staticText.activeAccounts,
      count: data?.customers || 0,
      color: 'deereGreen',
    },
  ];

  const handleJobSelect = (jobId: string, lat: number, lng: number) => {
    setSelectedJobId(jobId);
    setOpenInfoWindowId(jobId);

    if (mapRef.current) {
      mapRef.current.panTo({ lat, lng });
      mapRef.current.setZoom(15);
    }
  };

  return (
    <div className='flex flex-col w-full h-full p-6 gap-6 overflow-y-scroll scrollbarHidden relative'>
      <div className='flex flex-col bg-white p-3 md:p-6 rounded-xl shadow-sm'>
        <Typography variant='p' className='font-semibold text-black'>
          {staticText.title.replace('{{userName}}', userName || 'Admin User')}
        </Typography>
        <Typography variant='sm' className='text-SteelGray'>
          {staticText.desc}
        </Typography>
      </div>
      <Typography variant='heading'>
        {staticText.analyticsAndReporting}
      </Typography>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2'>
        <Analytics
          totalJobs={
            data?.jobs?.reduce((acc, curr) => acc + curr.count, 0) || 0
          }
          totalLabel={staticText.totalJobs}
          icon={<JobIcon />}
          isLoading={isLoading}
          statuses={handleJobStatuses()}
        />
        <Analytics
          totalJobs={
            data?.technicians?.reduce((acc, curr) => acc + curr.count, 0) || 0
          }
          totalLabel={staticText.totalTechs}
          icon={<ActivityIcon />}
          isLoading={isLoading}
          statuses={handleTechniciansStatus()}
        />
        <Analytics
          totalJobs={data?.customers || 0}
          totalLabel={staticText.totalCustomers}
          icon={<PeopleIcon />}
          isLoading={isLoading}
          statuses={handleCustomersStatus()}
        />
        <RevenueSummary
          title={staticText.revenueSummary}
          period={staticText.period}
          revenue={data?.payments.revenueThisMonth || 0}
          percentageChange={data?.payments.revenueImprovement || 0}
          completedJobs={data?.payments.jobsCompletedThisMonth || 0}
        />
      </div>
      <Typography variant='heading'>
        {staticText.ongoingTechLocations}
      </Typography>
      <div className='md:h-[450px] flex flex-col md:flex-row gap-2'>
        <div className='flex flex-col bg-white p-3 md:p-6 rounded-xl shadow-sm md:w-1/2 xl:w-2/3 w-full'>
          {isLoaded ? (
            <GoogleMap
              mapContainerStyle={mapContainerStyle}
              zoom={4}
              center={center}
              onLoad={(map) => {
                mapRef.current = map;
              }}
            >
              {!activeJobsLoading &&
                activeJobs?.map((job) => (
                  <OverlayView
                    key={job.id}
                    position={{
                      lat: Number(job.location.lat),
                      lng: Number(job.location.lng),
                    }}
                    mapPaneName={OverlayView.FLOAT_PANE}
                    getPixelPositionOffset={(width, height) => ({
                      x: -(width / 2),
                      y: -height - 45,
                    })}
                  >
                    <>
                      <Marker
                        key={job.id}
                        position={{
                          lat: Number(job.location.lat),
                          lng: Number(job.location.lng),
                        }}
                        icon={{
                          url: MarkIcon,
                          scaledSize: new window.google.maps.Size(40, 40),
                        }}
                        clickable={true}
                        onClick={() =>
                          handleJobSelect(
                            job.id,
                            Number(job.location.lat),
                            Number(job.location.lng),
                          )
                        }
                        animation={
                          selectedJobId === job.id
                            ? google.maps.Animation.DROP
                            : undefined
                        }
                      />
                      {openInfoWindowId === job.id && (
                        <InfoWindowF
                          position={{
                            lat: Number(job.location.lat),
                            lng: Number(job.location.lng),
                          }}
                          options={{
                            disableAutoPan: true,
                            pixelOffset: new google.maps.Size(0, -40),
                            maxWidth: 350,
                          }}
                          onCloseClick={() => setOpenInfoWindowId(null)}
                        >
                          <div className='info-window-content'>
                            <div className='bg-white rounded-lg shadow-md overflow-hidden'>
                              <div className='px-2 py-2 bg-primary/10'>
                                <h3 className='font-semibold text-primary text-sm'>
                                  Job Information
                                </h3>
                              </div>
                              <div className='px-2 py-2 text-xs'>
                                <p className='text-sm text-gray-600 break-words'>
                                  ID: {job.readableId}
                                </p>
                                <p className='text-sm text-gray-600 break-words'>
                                  Technician: {job.technician.fullName}
                                </p>
                                <p className='text-sm text-gray-600 break-words'>
                                  Email: {job.technician.email}
                                </p>
                              </div>
                            </div>
                          </div>
                        </InfoWindowF>
                      )}
                    </>
                  </OverlayView>
                ))}
            </GoogleMap>
          ) : (
            <Loader color='#797979' />
          )}
        </div>
        <ScrollArea className='h-full relative flex flex-col bg-white p-3 md:p-6 rounded-xl shadow-sm md:w-1/2 xl:w-1/3 w-full'>
          <div className='flex sticky z-10 top-0 bg-white justify-between items-center mb-4'>
            <Typography className='font-semibold text-black text-lg'>
              {staticText.ongoingTechs}
            </Typography>
            <Button variant='link' className='text-primary'>
              <Link to={ROUTES.USER_MANAGEMENT}>{staticText.viewAll}</Link>
            </Button>
          </div>
          <div className='mt-2 space-y-2'>
            {activeJobsLoading ? (
              <AdminAvailableTechniciansLoader />
            ) : (
              activeJobs?.map((job) => (
                <div
                  className={`flex flex-row justify-between items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors ${
                    selectedJobId === job.id
                      ? 'bg-primary/10'
                      : 'hover:bg-gray-50'
                  }`}
                  key={job.id}
                  onClick={() =>
                    handleJobSelect(
                      job.id,
                      Number(job.location.lat),
                      Number(job.location.lng),
                    )
                  }
                >
                  <ProfileBadge
                    key={job.id}
                    name={job.technician.fullName}
                    nameClassName='text-black'
                    avatarClassName='size-10'
                    profilePicture={job.technician.profileImage}
                    description={job.technician.email}
                  />
                  <Button
                    variant='outline'
                    className='text-primary rounded-xl h-8 py-0 px-2 self-end m-auto'
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                  >
                    <Link to={ROUTES.ADMIN_TRACK_ORDER.replace(':id', job.id)}>
                      {staticText.trackNow}
                    </Link>
                  </Button>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
};

export default Dashboard;
