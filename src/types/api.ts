// ─── Shared API response wrappers ────────────────────────────────────────────

/** Every backend endpoint returns { message, data } */
export interface ApiResponse<T> {
  message: string;
  data: T;
}

export interface ApiCsrfResponse<T> {
  csrfToken: string;
  data: T;
  message: string;
}

/** Paginated list responses wrap in { message, data: { items, pagination } } */
export interface PaginatedApiResponse<T> {
  message: string;
  data: {
    items: T[];
    pagination: PaginationMeta;
  };
}

/** Some endpoints return { message, data: [], pagination } */
export interface FlatPaginatedApiResponse<T> {
  message: string;
  data: T[];
  pagination: PaginationMeta;
}

export type AnyPaginatedApiResponse<T> =
  | PaginatedApiResponse<T>
  | FlatPaginatedApiResponse<T>;

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface PaginatedResponse<T> {
  items: T[];
  pagination: PaginationMeta;
}

export const normalizePaginatedResponse = <T>(
  res: AnyPaginatedApiResponse<T>
): PaginatedResponse<T> => {
  if (Array.isArray(res.data) && 'pagination' in res) {
    return {
      items: res.data,
      pagination: res.pagination,
    };
  }

  return (res as PaginatedApiResponse<T>).data;
};

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}
