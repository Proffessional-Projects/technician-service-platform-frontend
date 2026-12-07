export interface ISearchParams {
  search: string;
  page: number;
  limit: number;
  sortOrder: 'asc' | 'desc';
  mode: 'contains' | 'startsWith' | 'endsWith' | 'equals';
  tokenize: boolean;
  entity: string;
  filters?: Record<string, string | boolean | number>;
}

export interface ISearchMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ISearchResponse<T> {
  items: T[];
  meta: ISearchMeta;
}

export interface IUserSearchResult {
  id: string;
  readableId: string;
  email: string;
  jobs: number;
  name: string;
  status: boolean;
  role: string;
  ratings?: number;
}

export interface ISearchEntity {
  id: string;
  name: string;
  type: string;
  [key: string]: string;
}
