import { baseApi } from './baseApi';
import type {
  ApiResponse,
  PaginatedApiResponse,
  PaginatedResponse,
  PaginationParams,
} from '@/types/api.types';
import { normalizePaginatedResponse } from '@/types/api.types';
import type {
  Narration,
  RegenerateNarrationPayload,
  UploadNarrationJSONPayload,
  UpdateNarrationSegmentsPayload,
} from '@/types/narration.types';

export type SanitizedNarration = Narration;

export const narrationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllNarrationsForStory: builder.query<
      PaginatedResponse<Narration>,
      { storyId: string; params?: PaginationParams }
    >({
      query: ({ storyId, params }) => ({
        url: `/api/narrations/story/${storyId}/all`,
        params,
      }),
      transformResponse: (res: PaginatedApiResponse<Narration>) =>
        normalizePaginatedResponse(res),
      providesTags: (_r, _e, { storyId }) => [
        { type: 'Narration', id: storyId },
      ],
    }),

    getAllDeletedNarrations: builder.query<
      PaginatedResponse<Narration>,
      { storyId: string; params?: PaginationParams }
    >({
      query: ({ storyId, params }) => ({
        url: `/api/narrations/story/${storyId}/deleted`,
        params,
      }),
      transformResponse: (res: PaginatedApiResponse<Narration>) =>
        normalizePaginatedResponse(res),
      providesTags: ['Narration'],
    }),

    getActiveNarration: builder.query<Narration | null, string>({
      query: (storyId) => `/api/narrations/story/${storyId}/active`,
      transformResponse: (res: ApiResponse<Narration | null>) => res.data,
      providesTags: ['Narration'],
    }),

    getNarrationById: builder.query<Narration, string>({
      query: (narrationId) => `/api/narrations/${narrationId}`,
      transformResponse: (res: ApiResponse<Narration>) => res.data,
      providesTags: (_r, _e, narrationId) => [
        { type: 'Narration', id: narrationId },
      ],
    }),

    createEmptyNarration: builder.mutation<Narration, string>({
      query: (storyId) => ({
        url: `/api/narrations/story/${storyId}`,
        method: 'POST',
      }),
      transformResponse: (res: ApiResponse<Narration>) => res.data,
      invalidatesTags: ['Narration'],
    }),

    generateNarration: builder.mutation<Narration, string>({
      query: (storyId) => ({
        url: `/api/narrations/story/${storyId}/generate`,
        method: 'POST',
      }),
      transformResponse: (res: ApiResponse<Narration>) => res.data,
      invalidatesTags: ['Narration'],
    }),

    regenerateNarration: builder.mutation<
      Narration,
      { storyId: string; data: RegenerateNarrationPayload }
    >({
      query: ({ storyId, data }) => ({
        url: `/api/narrations/story/${storyId}/regenerate`,
        method: 'POST',
        body: data,
      }),
      transformResponse: (res: ApiResponse<Narration>) => res.data,
      invalidatesTags: ['Narration'],
    }),

    uploadNarrationJSON: builder.mutation<
      Narration,
      { storyId: string; data: UploadNarrationJSONPayload }
    >({
      query: ({ storyId, data }) => ({
        url: `/api/narrations/story/${storyId}/upload-json`,
        method: 'POST',
        body: data,
      }),
      transformResponse: (res: ApiResponse<Narration>) => res.data,
      invalidatesTags: ['Narration'],
    }),

    uploadNarrationFile: builder.mutation<
      void,
      { storyId: string; file: FormData }
    >({
      query: ({ storyId, file }) => ({
        url: `/api/narrations/story/${storyId}/upload-file`,
        method: 'POST',
        body: file,
      }),
      invalidatesTags: ['Narration'],
    }),

    updateNarrationSegments: builder.mutation<
      Narration,
      {
        storyId: string;
        narrationId: string;
        data: UpdateNarrationSegmentsPayload;
      }
    >({
      query: ({ storyId, narrationId, data }) => ({
        url: `/api/narrations/story/${storyId}/${narrationId}/segments`,
        method: 'PATCH',
        body: data,
      }),
      transformResponse: (res: ApiResponse<Narration>) => res.data,
      invalidatesTags: ['Narration'],
    }),

    switchActiveNarration: builder.mutation<void, string>({
      query: (narrationId) => ({
        url: `/api/narrations/${narrationId}/activate`,
        method: 'PATCH',
      }),
      invalidatesTags: ['Narration'],
    }),

    deleteNarration: builder.mutation<void, string>({
      query: (narrationId) => ({
        url: `/api/narrations/${narrationId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Narration'],
    }),

    restoreNarration: builder.mutation<void, string>({
      query: (narrationId) => ({
        url: `/api/narrations/${narrationId}/restore`,
        method: 'PATCH',
      }),
      invalidatesTags: ['Narration'],
    }),
  }),
});

export const {
  useGetAllNarrationsForStoryQuery,
  useGetAllDeletedNarrationsQuery,
  useGetActiveNarrationQuery,
  useGetNarrationByIdQuery,
  useCreateEmptyNarrationMutation,
  useGenerateNarrationMutation,
  useRegenerateNarrationMutation,
  useUploadNarrationJSONMutation,
  useUploadNarrationFileMutation,
  useUpdateNarrationSegmentsMutation,
  useSwitchActiveNarrationMutation,
  useDeleteNarrationMutation,
  useRestoreNarrationMutation,
} = narrationApi;
