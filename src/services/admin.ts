import toast from 'react-hot-toast';

import { BookingStatus } from '@/@types/booking';
import { API } from '@/api/ApiInstance';
import { REST_SUB_URL } from '@/constants/urls';

interface IDashboardStatsResponse {
  jobs: { status: BookingStatus; count: number }[];
  customers: number;
  technicians: {
    verifiedByAdmin: boolean;
    count: number;
  }[];
  payments: {
    revenueThisMonth: number;
    jobsCompletedThisMonth: number;
    revenueImprovement: number;
  };
}

export const getDashboardStatsFn =
  async (): Promise<IDashboardStatsResponse | null> => {
    const response = await API.Get<IDashboardStatsResponse>(
      REST_SUB_URL.DASHBOARD_STATS,
    );
    if (!response.status) {
      toast.error(response.message);
      return null;
    }
    return response.data;
  };

interface IOnGoingJobsResponse {
  id: string;
  readableId: string;
  location: {
    lat: string;
    lng: string;
  };
  technician: {
    userId: string;
    email: string;
    fullName: string;
    profileImage: string;
  };
}

export const getOnGoingJobsFn = async (): Promise<
  IOnGoingJobsResponse[] | null
> => {
  const response = await API.Get<IOnGoingJobsResponse[]>(
    REST_SUB_URL.DASHBOARD_ACTIVE_JOBS,
  );
  if (!response.status) {
    toast.error(response.message);
    return null;
  }
  return response.data;
};
