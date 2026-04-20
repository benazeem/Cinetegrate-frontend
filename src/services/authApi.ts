import { baseApi } from './baseApi';
import type { ApiCsrfResponse, ApiResponse } from '@/types/api.types';
import type {
  AuthUser,
  LoginPayload,
  RegisterPayload,
  ForgotPasswordPayload,
  ResetPasswordPayload,
  VerifyEmailPayload,
  VerifyUpdateEmailPayload,
} from '@/types/auth.types';

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMe: builder.query<AuthUser, void>({
      query: () => '/api/user/profile',
      transformResponse: (res: ApiResponse<AuthUser>) => res.data,
      providesTags: ['Auth'],
    }),

    refreshSession: builder.mutation<ApiCsrfResponse<void>, void>({
      query: () => ({ url: '/api/auth/refresh-session', method: 'POST' }),
      invalidatesTags: ['Auth'],
    }),

    logout: builder.mutation<void, void>({
      query: () => ({ url: '/api/auth/logout', method: 'POST' }),
      invalidatesTags: ['Auth'],
    }),

    register: builder.mutation<
      ApiCsrfResponse<{ user: AuthUser }>,
      RegisterPayload
    >({
      query: (body) => ({ url: '/api/auth/register', method: 'POST', body }),
      invalidatesTags: ['Auth'],
    }),

    login: builder.mutation<ApiCsrfResponse<{ user: AuthUser }>, LoginPayload>({
      query: (body) => ({ url: '/api/auth/login', method: 'POST', body }),
      invalidatesTags: ['Auth'],
    }),

    forgotPassword: builder.mutation<void, ForgotPasswordPayload>({
      query: (body) => ({
        url: '/api/auth/forgot-password',
        method: 'POST',
        body,
      }),
    }),

    resetPassword: builder.mutation<void, ResetPasswordPayload>({
      query: (body) => ({
        url: '/api/auth/reset-password',
        method: 'POST',
        body,
      }),
    }),

    sendEmailVerification: builder.mutation<void, void>({
      query: () => ({ url: '/api/auth/email/verification', method: 'POST' }),
    }),

    verifyEmail: builder.mutation<void, VerifyEmailPayload>({
      query: (body) => ({
        url: '/api/auth/email/verify',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Auth'],
    }),

    verifyEmailChange: builder.mutation<void, VerifyUpdateEmailPayload>({
      query: (body) => ({
        url: '/api/auth/email/verify-change',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Auth'],
    }),
  }),
});

export const {
  useGetMeQuery,
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
  useRefreshSessionMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useSendEmailVerificationMutation,
  useVerifyEmailMutation,
  useVerifyEmailChangeMutation,
} = authApi;
