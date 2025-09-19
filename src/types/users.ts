export interface User {
  id: string;
  name: string;
  avatar?: string;
  website?: string;
  phone?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PaginatedUsers {
  data: User[];
  page: number;
  limit: number;
  total: number;
}

export interface UserQueryParams {
  page?: number;
  p?: number;
  limit?: number;
  l?: number;
  sortBy?: string;
  sortby?: string;
  orderBy?: string;
  orderby?: string;
  order?: 'asc' | 'desc';
  search?: string;
  [fieldName: string]: string | number | undefined;
}