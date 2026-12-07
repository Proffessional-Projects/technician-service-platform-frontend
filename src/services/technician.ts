import {
  ITechnicianOnboardingPayload,
  ITechnicianOnboardingResponse,
} from '@/@types/auth';
import { API } from '@/api/ApiInstance';
import { REST_SUB_URL } from '@/constants/urls';

export const createTechnicianRequestFn = async (
  payload: ITechnicianOnboardingPayload,
): Promise<{
  data: ITechnicianOnboardingResponse | null;
  status: number | boolean;
  message: string;
}> => {
  const response = await API.Post<
    ITechnicianOnboardingPayload,
    ITechnicianOnboardingResponse | null
  >(`${REST_SUB_URL.TECHNICIAN_REQUEST}`, payload);

  return response;
};
