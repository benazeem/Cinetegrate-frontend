import { baseApi } from './baseApi';
import type { ApiResponse } from '@/types/api';
import type {
  UserProfile, UserSettings, UserSession, BillingInfo, UserRole, AccountStatus, NotificationPrefs, PrivacyPrefs, UserLinks,
  UpdateProfilePayload, UpdateNotificationsPayload, UpdatePrivacySettingsPayload,
  UpdatePasswordPayload, UpdateEmailPayload, DeleteAllSessionsPayload,
} from '@/types/user';

// Re-export for components that import types from this file
export type { UserProfile, UserSettings, UserSession, BillingInfo, UserRole, AccountStatus, NotificationPrefs, PrivacyPrefs, UserLinks };
export type { UpdateProfilePayload, UpdateNotificationsPayload, UpdatePrivacySettingsPayload, UpdatePasswordPayload, UpdateEmailPayload, DeleteAllSessionsPayload };

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query<UserProfile, void>({
      query: () => '/api/user/profile',
      transformResponse: (res: ApiResponse<UserProfile>) => res.data,
      providesTags: ['User'],
    }),

    getSettings: builder.query<UserSettings, void>({
      query: () => '/api/user/settings',
      transformResponse: (res: ApiResponse<UserSettings>) => res.data,
      providesTags: ['User'],
    }),

    getSecurity: builder.query<Record<string, unknown>, void>({
      query: () => '/api/user/security',
      transformResponse: (res: ApiResponse<Record<string, unknown>>) => res.data,
    }),

    getSessions: builder.query<UserSession[], void>({
      query: () => '/api/user/sessions',
      transformResponse: (res: ApiResponse<UserSession[]>) => res.data,
    }),

    getBilling: builder.query<BillingInfo, void>({
      query: () => '/api/user/billing',
      transformResponse: (res: ApiResponse<BillingInfo>) => res.data,
    }),

    updateProfile: builder.mutation<UserProfile, UpdateProfilePayload>({
      query: (body) => ({ url: '/api/user/profile', method: 'PATCH', body }),
      transformResponse: (res: ApiResponse<UserProfile>) => res.data,
      invalidatesTags: ['User'],
    }),

    updateAvatar: builder.mutation<UserProfile, FormData>({
      query: (formData) => ({ url: '/api/user/profile/avatar', method: 'PATCH', body: formData }),
      transformResponse: (res: ApiResponse<UserProfile>) => res.data,
      invalidatesTags: ['User'],
    }),

    deleteAvatar: builder.mutation<void, void>({
      query: () => ({ url: '/api/user/profile/avatar', method: 'DELETE' }),
      invalidatesTags: ['User'],
    }),

    updateNotifications: builder.mutation<UserSettings, UpdateNotificationsPayload>({
      query: (body) => ({ url: '/api/user/settings/notifications', method: 'PATCH', body }),
      transformResponse: (res: ApiResponse<UserSettings>) => res.data,
      invalidatesTags: ['User'],
    }),

    updatePrivacySettings: builder.mutation<UserSettings, UpdatePrivacySettingsPayload>({
      query: (body) => ({ url: '/api/user/settings/privacy', method: 'PATCH', body }),
      transformResponse: (res: ApiResponse<UserSettings>) => res.data,
      invalidatesTags: ['User'],
    }),

    updatePassword: builder.mutation<void, UpdatePasswordPayload>({
      query: (body) => ({ url: '/api/user/security/password', method: 'PATCH', body }),
    }),

    updateEmail: builder.mutation<void, UpdateEmailPayload>({
      query: (body) => ({ url: '/api/user/security/email', method: 'PATCH', body }),
    }),

    deleteSession: builder.mutation<void, string>({
      query: (sessionId) => ({ url: `/api/user/sessions/${sessionId}`, method: 'DELETE' }),
    }),

    deleteAllSessions: builder.mutation<void, DeleteAllSessionsPayload>({
      query: (body) => ({ url: '/api/user/sessions', method: 'DELETE', body }),
    }),

    deactivateAccount: builder.mutation<void, void>({
      query: () => ({ url: '/api/user/account/deactivate', method: 'PATCH' }),
    }),

    reactivateAccount: builder.mutation<void, void>({
      query: () => ({ url: '/api/user/account/reactivate', method: 'PATCH' }),
    }),

    deleteAccount: builder.mutation<void, void>({
      query: () => ({ url: '/api/user/account/delete', method: 'DELETE' }),
    }),
  }),
});

export const {
  useGetProfileQuery, useGetSettingsQuery, useGetSecurityQuery, useGetSessionsQuery, useGetBillingQuery,
  useUpdateProfileMutation, useUpdateAvatarMutation, useDeleteAvatarMutation,
  useUpdateNotificationsMutation, useUpdatePrivacySettingsMutation,
  useUpdatePasswordMutation, useUpdateEmailMutation,
  useDeleteSessionMutation, useDeleteAllSessionsMutation,
  useDeactivateAccountMutation, useReactivateAccountMutation, useDeleteAccountMutation,
} = userApi;
