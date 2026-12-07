import { ISearchParams, ISearchResponse } from '@/@types/search';
import { API } from '@/api/ApiInstance';
import { REST_SUB_URL } from '@/constants/urls';

export const searchEntities = async <T>(
  entity: string,
  params: Partial<Omit<ISearchParams, 'entity'>>,
): Promise<ISearchResponse<T> | null> => {
  // Initialize base params
  const queryParams = new URLSearchParams({
    search: params.search || '',
    page: (params.page || 1).toString(),
    limit: (params.limit || 10).toString(),
    sortOrder: params.sortOrder || 'desc',
    mode: params.mode || 'contains',
    tokenize: (params.tokenize ?? true).toString(),
    filters: JSON.stringify(params.filters) || '',
  });

  const response = await API.Get<ISearchResponse<T>>(
    `${REST_SUB_URL.SEARCH_ENTITY.replace('{entity}', entity)}?${queryParams.toString()}`,
  );
  if (response.status && response.data) {
    return response.data;
  }

  return null;
};
