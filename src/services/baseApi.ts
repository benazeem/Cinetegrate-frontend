import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query';

const rawBaseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.PROD
    ? import.meta.env.VITE_API_URL
    : import.meta.env.VITE_API_LOCAL_URL,
  credentials: 'include',
  prepareHeaders: (headers, { arg }) => {
    const csrfToken = document.cookie
      .split('; ')
      .find((row) => row.startsWith('csrf-token='))
      ?.split('=')[1];

    if (csrfToken) {
      headers.set('x-csrf-token', csrfToken);
    }

    headers.set('Accept', 'application/json');
    // Don't set Content-Type for FormData — browser sets it automatically with boundary
    const body =
      typeof arg === 'object' && arg !== null && 'body' in arg
        ? (arg as any).body
        : null;
    if (!(body instanceof FormData)) {
      headers.set('Content-Type', 'application/json');
    }
    return headers;
  },
});

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);
  if (result.error?.status !== 401) {
    return result;
  }
  const refreshResult = await rawBaseQuery(
    { url: '/api/auth/refresh-session', method: 'POST' },
    api,
    extraOptions
  );
  if (refreshResult.error) {
    api.dispatch({ type: 'auth/logout' });
    return result;
  }
  result = await rawBaseQuery(args, api, extraOptions);
  return result;
};

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    'Auth',
    'User',
    'Projects',
    'ContextProfiles',
    'Stories',
    'Scenes',
    'Assets',
    'Audio',
    'Narration',
  ],
  endpoints: () => ({}),
});
