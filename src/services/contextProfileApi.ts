import { baseApi } from './baseApi';
import type { ApiResponse, PaginatedApiResponse, PaginatedResponse } from '@/types/api';
import { normalizePaginatedResponse } from '@/types/api';
import type { ContextProfile, CreateContextProfilePayload, ContextProfileListParams, ContextScope, ForbiddenElement, ContextCharacter, EnvironmentProfile } from '@/types/context.types';

// Re-export for components that import types from this file
export type { ContextProfile, CreateContextProfilePayload, ContextProfileListParams, ContextScope, ForbiddenElement, ContextCharacter, EnvironmentProfile };

export const contextProfileApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getContextProfile: builder.query<ContextProfile, string>({
      query: (contextId) => `/api/context-profiles/${contextId}`,
      transformResponse: (res: ApiResponse<ContextProfile>) => res.data,
      providesTags: (_r, _e, contextId) => [{ type: 'ContextProfiles', id: contextId }],
    }),

    listContextProfiles: builder.query<PaginatedResponse<ContextProfile>, ContextProfileListParams | void>({
      query: (params) => ({ url: '/api/context-profiles', params: params || {} }),
      transformResponse: (res: PaginatedApiResponse<ContextProfile>) => normalizePaginatedResponse(res),
      providesTags: ['ContextProfiles'],
    }),

    listGlobalContextProfiles: builder.query<PaginatedResponse<ContextProfile>, void>({
      query: () => ({ url: '/api/context-profiles', params: { scope: 'global' } }),
      transformResponse: (res: PaginatedApiResponse<ContextProfile>) => normalizePaginatedResponse(res),
      providesTags: ['ContextProfiles'],
    }),

    listStoryContextProfiles: builder.query<PaginatedResponse<ContextProfile>, { storyId: string }>({
      query: ({ storyId }) => `/api/stories/${storyId}/context-profiles`,
      transformResponse: (res: PaginatedApiResponse<ContextProfile>) => normalizePaginatedResponse(res),
      providesTags: (_r, _e, { storyId }) => [{ type: 'ContextProfiles' as const, id: `story-${storyId}` }],
    }),

    createContextProfile: builder.mutation<ContextProfile, CreateContextProfilePayload>({
      query: (body) => ({ url: '/api/context-profiles', method: 'POST', body }),
      transformResponse: (res: ApiResponse<ContextProfile>) => res.data,
      invalidatesTags: ['ContextProfiles', 'Projects'],
    }),
  }),
});

export const {
  useGetContextProfileQuery,
  useListContextProfilesQuery, useLazyListContextProfilesQuery,
  useListGlobalContextProfilesQuery, useLazyListGlobalContextProfilesQuery,
  useListStoryContextProfilesQuery,
  useCreateContextProfileMutation,
} = contextProfileApi;
