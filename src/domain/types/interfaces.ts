// Common interfaces and utility types

export interface BaseEntity {
  id: string;
  createdAt: Date;
  updatedAt?: Date;
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

export interface FilterParams {
  [key: string]: string | number | boolean | null | undefined;
}

export interface SortParams {
  field: string;
  order: 'asc' | 'desc';
}
