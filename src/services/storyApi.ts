import { baseApi } from './baseApi';
import type {
  ApiResponse,
  PaginatedApiResponse,
  PaginatedResponse,
  PaginationParams,
} from '@/types/api.types';
import { normalizePaginatedResponse } from '@/types/api.types';
import type {
  Story,
  CreateStoryPayload,
  UpdateStoryPayload,
  WriteStoryContentPayload,
  RegenerateStoryPayload,
  SetStoryContextPayload,
} from '@/types/story.types';

export type PaginatedStoriesResponse = PaginatedResponse<Story>;

export const storyApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUserStories: builder.query<
      PaginatedStoriesResponse,
      PaginationParams | void
    >({
      query: (params) => ({ url: '/api/stories', params: params ?? {} }),
      transformResponse: (res: PaginatedApiResponse<Story>) =>
        normalizePaginatedResponse(res),
      providesTags: ['Stories'],
    }),

    getUserDeletedStories: builder.query<
      PaginatedStoriesResponse,
      PaginationParams | void
    >({
      query: (params) => ({
        url: '/api/stories/deleted',
        params: params ?? {},
      }),
      transformResponse: (res: PaginatedApiResponse<Story>) =>
        normalizePaginatedResponse(res),
      providesTags: ['Stories'],
    }),

    getUserArchivedStories: builder.query<
      PaginatedStoriesResponse,
      PaginationParams | void
    >({
      query: (params) => ({
        url: '/api/stories/archived',
        params: params ?? {},
      }),
      transformResponse: (res: PaginatedApiResponse<Story>) =>
        normalizePaginatedResponse(res),
      providesTags: ['Stories'],
    }),

    getProjectStories: builder.query<
      PaginatedStoriesResponse,
      { projectId: string; params?: PaginationParams }
    >({
      query: ({ projectId, params }) => ({
        url: `/api/stories/project/${projectId}`,
        params,
      }),
      transformResponse: (res: PaginatedApiResponse<Story>) =>
        normalizePaginatedResponse(res),
      providesTags: (_r, _e, { projectId }) => [
        { type: 'Stories', id: projectId },
      ],
    }),

    getProjectDeletedStories: builder.query<
      PaginatedStoriesResponse,
      { projectId: string; params?: PaginationParams }
    >({
      query: ({ projectId, params }) => ({
        url: `/api/stories/project/${projectId}/deleted`,
        params,
      }),
      transformResponse: (res: PaginatedApiResponse<Story>) =>
        normalizePaginatedResponse(res),
      providesTags: ['Stories'],
    }),

    getProjectArchivedStories: builder.query<
      PaginatedStoriesResponse,
      { projectId: string; params?: PaginationParams }
    >({
      query: ({ projectId, params }) => ({
        url: `/api/stories/project/${projectId}/archived`,
        params,
      }),
      transformResponse: (res: PaginatedApiResponse<Story>) =>
        normalizePaginatedResponse(res),
      providesTags: ['Stories'],
    }),

    getStoryById: builder.query<Story, string>({
      query: (storyId) => `/api/stories/${storyId}`,
      transformResponse: (res: ApiResponse<Story>) => res.data,
      providesTags: (_r, _e, storyId) => [{ type: 'Stories', id: storyId }],
    }),

    createStory: builder.mutation<
      Story,
      { projectId: string; data: CreateStoryPayload }
    >({
      query: ({ projectId, data }) => ({
        url: `/api/stories/project/${projectId}`,
        method: 'POST',
        body: data,
      }),
      transformResponse: (res: ApiResponse<Story>) => res.data,
      invalidatesTags: ['Stories', 'Projects'],
    }),

    updateStory: builder.mutation<
      Story,
      { storyId: string; data: UpdateStoryPayload }
    >({
      query: ({ storyId, data }) => ({
        url: `/api/stories/${storyId}`,
        method: 'PATCH',
        body: data,
      }),
      transformResponse: (res: ApiResponse<Story>) => res.data,
      invalidatesTags: ['Stories'],
    }),

    writeStoryContent: builder.mutation<
      Story,
      { storyId: string; data: WriteStoryContentPayload }
    >({
      query: ({ storyId, data }) => ({
        url: `/api/stories/${storyId}/content`,
        method: 'PATCH',
        body: data,
      }),
      transformResponse: (res: ApiResponse<Story>) => res.data,
      invalidatesTags: ['Stories'],
    }),

    generateStory: builder.mutation<Story, { storyId: string }>({
      query: ({ storyId }) => ({
        url: `/api/stories/${storyId}/generate`,
        method: 'POST',
      }),
      transformResponse: (res: ApiResponse<Story>) => res.data,
      invalidatesTags: ['Stories'],
    }),

    regenerateStory: builder.mutation<
      Story,
      { storyId: string; data: RegenerateStoryPayload }
    >({
      query: ({ storyId, data }) => ({
        url: `/api/stories/${storyId}/regenerate`,
        method: 'POST',
        body: data,
      }),
      transformResponse: (res: ApiResponse<Story>) => res.data,
      invalidatesTags: ['Stories'],
    }),

    setStoryContext: builder.mutation<
      void,
      { storyId: string; data: SetStoryContextPayload }
    >({
      query: ({ storyId, data }) => ({
        url: `/api/stories/${storyId}/context-profile`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Stories'],
    }),

    addStoryContext: builder.mutation<
      void,
      { storyId: string; context: unknown }
    >({
      query: ({ storyId, context }) => ({
        url: `/api/stories/${storyId}/context-profile`,
        method: 'POST',
        body: { context },
      }),
      invalidatesTags: (_r, _e, { storyId }) => [
        'Stories',
        { type: 'ContextProfiles' as const, id: `story-${storyId}` },
      ],
    }),

    archiveStory: builder.mutation<void, { storyId: string }>({
      query: ({ storyId }) => ({
        url: `/api/stories/${storyId}/archive`,
        method: 'PATCH',
      }),
      invalidatesTags: ['Stories'],
    }),

    unarchiveStory: builder.mutation<void, { storyId: string }>({
      query: ({ storyId }) => ({
        url: `/api/stories/${storyId}/unarchive`,
        method: 'PATCH',
      }),
      invalidatesTags: ['Stories'],
    }),

    restoreStory: builder.mutation<void, { storyId: string }>({
      query: ({ storyId }) => ({
        url: `/api/stories/${storyId}/restore`,
        method: 'PATCH',
      }),
      invalidatesTags: ['Stories'],
    }),

    softDeleteStory: builder.mutation<void, { storyId: string }>({
      query: ({ storyId }) => ({
        url: `/api/stories/${storyId}/soft`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Stories'],
    }),

    permanentDeleteStory: builder.mutation<void, { storyId: string }>({
      query: ({ storyId }) => ({
        url: `/api/stories/${storyId}/permanent`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Stories'],
    }),
  }),
});

export const {
  useGetUserStoriesQuery,
  useLazyGetUserStoriesQuery,
  useGetUserDeletedStoriesQuery,
  useGetUserArchivedStoriesQuery,
  useGetProjectStoriesQuery,
  useGetProjectDeletedStoriesQuery,
  useGetProjectArchivedStoriesQuery,
  useGetStoryByIdQuery,
  useCreateStoryMutation,
  useUpdateStoryMutation,
  useWriteStoryContentMutation,
  useGenerateStoryMutation,
  useRegenerateStoryMutation,
  useSetStoryContextMutation,
  useAddStoryContextMutation,
  useArchiveStoryMutation,
  useUnarchiveStoryMutation,
  useRestoreStoryMutation,
  useSoftDeleteStoryMutation,
  usePermanentDeleteStoryMutation,
} = storyApi;
