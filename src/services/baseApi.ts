import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query';
import { getCsrfToken, setCsrfToken } from '@/lib/csrfStore';

type RefreshSessionResponse = {
  csrfToken?: string;
};

const rawBaseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL,
  credentials: 'include',
  prepareHeaders: (headers, { endpoint }) => {
    const csrfToken = getCsrfToken();

    const isPublicEndpoint =
      endpoint === 'login' ||
      endpoint === 'register' ||
      endpoint === 'refreshSession';

    if (!csrfToken && !isPublicEndpoint) {
      throw new Error('🚨 CSRF NOT INITIALIZED');
    }

    if (csrfToken) {
      headers.set('x-csrf-token', csrfToken);
    }

    headers.set('Accept', 'application/json');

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

  const refreshData = refreshResult.data as RefreshSessionResponse;
  if (refreshData?.csrfToken) {
    setCsrfToken(refreshData.csrfToken);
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
