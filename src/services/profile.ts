import toast from 'react-hot-toast';

import { IPreferences } from '@/@types';
import { IEditUser, IUser } from '@/@types/auth';
import { API } from '@/api/ApiInstance';
import { USER_TYPE } from '@/constants';
import { REST_SUB_URL } from '@/constants/urls';
import { TechnicianVerificationDetails } from '@/pages/UserManagement/components/TechnicianVerificationContent';

export const fetchProfile = async (userId: string): Promise<IUser | null> => {
  const url = REST_SUB_URL.USER_DATA.replace('{id}', userId);
  const response = await API.Get<IUser>(url);

  if (response.status && response.data) {
    return response.data;
  }

  toast.error(response.message);
  return null;
};

export const updateProfile = async ({
  payload,
  setPercent,
}: {
  payload: IEditUser;
  setPercent?: (percent: number) => void;
}): Promise<IUser | null> => {
  const response = await API.Patch<IEditUser, IUser>(
    `${REST_SUB_URL.PROFILE}`,
    payload,
    {
      onUploadProgress: (progressEvent) => {
        if (progressEvent.total) {
          const percentage = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total,
          );
          setPercent?.(percentage);
        }
      },
    },
  );

  if (response.status && response.data) {
    return response.data;
  }
  toast.error(response.message);
  return null;
};

export const updateUserPreferences = async (
  preferences: IPreferences,
): Promise<IUser | null> => {
  const response = await API.Patch<IPreferences, IUser>(
    REST_SUB_URL.PREFERENCES,
    preferences,
  );

  if (response.status && response.data) {
    toast.success('Preferences updated successfully!');
    return response.data;
  }

  toast.error(response.message);
  return null;
};

export interface TableDataUserType {
  id: string;
  name: string;
  email: string;
  role: string;
  verifiedByAdmin?: boolean;
  jobs: number;
  status: boolean;
  isSuspended: boolean;
  profileImage: string | null;
  suspendedAt?: string;
  suspensionReason?: string;
}

export type pagination = {
  total?: number;
  limit?: number;
  currentPage?: number;
  totalPages?: number;
};

export interface ITableData {
  customers?: TableDataUserType[];
  technicians?: (TableDataUserType & { ratings: number })[];
  pagination: pagination;
  users?: TableDataUserType[];
}

export const getAllUsers = async (
  role: USER_TYPE,
  limit: number = 5,
  sorting: {
    sortBy: string;
    sortOrder: 'asc' | 'desc';
  } = { sortBy: 'createdAt', sortOrder: 'desc' },
  page?: number,
): Promise<ITableData | null> => {
  const queryParams = new URLSearchParams({
    page: page?.toString() || '1',
    limit: limit.toString(),
    sortBy: sorting.sortBy,
    sortOrder: sorting.sortOrder,
    role: role,
  });

  const response = await API.Get<ITableData | null>(
    `${REST_SUB_URL.ALL_USERS}?${queryParams.toString()}`,
  );
  if (response.status === true && response.data) {
    return response.data;
  }
  toast.error(response.message);
  return null;
};

export const getAllUsersForExport = (userType: USER_TYPE) => {
  return getAllUsers(
    userType,
    999999,
    {
      sortBy: 'createdAt',
      sortOrder: 'desc',
    },
    1,
  );
};

interface ApprovalResponse {
  data: {
    id: string;
    email: string;
    name: string;
    verifiedByAdmin: boolean;
  };
  status: number;
  message: string;
}

export const getTechnicianVerificationDetails = async (
  userId: string,
): Promise<TechnicianVerificationDetails | null> => {
  try {
    const response = await API.Get<TechnicianVerificationDetails>(
      `${REST_SUB_URL.TECHNICIAN_VERIFICATION_DETAILS.replace(
        '{userId}',
        userId,
      )}`,
    );
    if (response.status && response.data) {
      return response.data;
    }
    return null;
  } catch (error) {
    console.error('Error fetching technician details:', error);
    throw error;
  }
};

export const approveTechnician = async (userId: string): Promise<boolean> => {
  try {
    const response = await API.Patch<{ userId: string }, ApprovalResponse>(
      REST_SUB_URL.TECHNICIAN_APPROVE,
      { userId },
    );
    return response.status === true;
  } catch (error) {
    console.error('Error approving technician:', error);
    throw error;
  }
};

export const suspendUser = async (
  userId: string,
  reason: string,
): Promise<boolean> => {
  try {
    const response = await API.Post(
      `${REST_SUB_URL.ALL_USERS}/${userId}/suspend`,
      { reason },
    );
    if (response.status) {
      toast.success('User suspended successfully');
      return true;
    }
    toast.error(response.message);
    return false;
  } catch (error) {
    toast.error('Failed to suspend user');
    return false;
  }
};

export const unsuspendUser = async (userId: string): Promise<boolean> => {
  try {
    const response = await API.Post(
      `${REST_SUB_URL.ALL_USERS}/${userId}/unsuspend`,
      {},
    );
    if (response.status) {
      toast.success('User unsuspended successfully');
      return true;
    }
    toast.error(response.message);
    return false;
  } catch (error) {
    toast.error('Failed to unsuspend user');
    return false;
  }
};

export const getSuspendedUsers = async (): Promise<ITableData | null> => {
  const response = await API.Get<ITableData | null>(
    REST_SUB_URL.SUSPENDED_USERS,
  );
  if (response.status === true && response.data) {
    return {
      users: response.data.users,
      pagination: response.data.pagination,
    };
  }
  toast.error(response.message);
  return null;
};
