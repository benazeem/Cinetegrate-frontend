import { baseApi } from './baseApi';
import type {
  ApiResponse,
  PaginatedApiResponse,
  PaginatedResponse,
  PaginationParams,
} from '@/types/api.types';
import { normalizePaginatedResponse } from '@/types/api.types';
import type {
  AudioAsset,
  GenerateAudioAssetPayload,
  RegenerateAudioAssetPayload,
  SetActiveAudioAssetPayload,
  BulkAudioAssetIdsPayload,
} from '@/types/audio.types';

export const audioApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAudioAssets: builder.query<
      PaginatedResponse<AudioAsset>,
      { narrationId: string; params?: PaginationParams }
    >({
      query: ({ narrationId, params }) => ({
        url: `/api/audio/narration/${narrationId}`,
        params,
      }),
      transformResponse: (res: PaginatedApiResponse<AudioAsset>) =>
        normalizePaginatedResponse(res),
      providesTags: (_r, _e, { narrationId }) => [
        { type: 'Audio', id: narrationId },
      ],
    }),

    getDeletedAudioAssets: builder.query<
      PaginatedResponse<AudioAsset>,
      { narrationId: string; params?: PaginationParams }
    >({
      query: ({ narrationId, params }) => ({
        url: `/api/audio/narration/${narrationId}/deleted`,
        params,
      }),
      transformResponse: (res: PaginatedApiResponse<AudioAsset>) =>
        normalizePaginatedResponse(res),
      providesTags: ['Audio'],
    }),

    getAudioAssetById: builder.query<AudioAsset, string>({
      query: (audioAssetId) => `/api/audio/${audioAssetId}`,
      transformResponse: (res: ApiResponse<AudioAsset>) => res.data,
      providesTags: (_r, _e, id) => [{ type: 'Audio', id }],
    }),

    getAudioAssetCount: builder.query<{ count: number }, string>({
      query: (narrationId) => `/api/audio/narration/${narrationId}/count`,
      transformResponse: (res: ApiResponse<{ count: number }>) => res.data,
    }),

    getActiveAudioAsset: builder.query<AudioAsset | null, string>({
      query: (narrationId) => `/api/audio/narration/${narrationId}/active`,
      transformResponse: (res: ApiResponse<AudioAsset | null>) => res.data,
      providesTags: ['Audio'],
    }),

    generateAudioAsset: builder.mutation<
      AudioAsset,
      { narrationId: string; data: GenerateAudioAssetPayload }
    >({
      query: ({ narrationId, data }) => ({
        url: `/api/audio/narration/${narrationId}/generate`,
        method: 'POST',
        body: data,
      }),
      transformResponse: (res: ApiResponse<AudioAsset>) => res.data,
      invalidatesTags: ['Audio'],
    }),

    regenerateAudioAsset: builder.mutation<
      AudioAsset,
      { audioAssetId: string; data: RegenerateAudioAssetPayload }
    >({
      query: ({ audioAssetId, data }) => ({
        url: `/api/audio/${audioAssetId}/regenerate`,
        method: 'POST',
        body: data,
      }),
      transformResponse: (res: ApiResponse<AudioAsset>) => res.data,
      invalidatesTags: ['Audio'],
    }),

    uploadAudioAsset: builder.mutation<
      AudioAsset,
      { narrationId: string; file: FormData }
    >({
      query: ({ narrationId, file }) => ({
        url: `/api/audio/narration/${narrationId}/upload`,
        method: 'POST',
        body: file,
      }),
      transformResponse: (res: ApiResponse<AudioAsset>) => res.data,
      invalidatesTags: ['Audio'],
    }),

    setActiveAudioAsset: builder.mutation<
      AudioAsset,
      { narrationId: string; data: SetActiveAudioAssetPayload }
    >({
      query: ({ narrationId, data }) => ({
        url: `/api/audio/narration/${narrationId}/set-active`,
        method: 'PATCH',
        body: data,
      }),
      transformResponse: (res: ApiResponse<AudioAsset>) => res.data,
      invalidatesTags: ['Audio'],
    }),

    softDeleteAudioAsset: builder.mutation<void, string>({
      query: (audioAssetId) => ({
        url: `/api/audio/${audioAssetId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Audio'],
    }),

    permanentDeleteAudioAsset: builder.mutation<void, string>({
      query: (audioAssetId) => ({
        url: `/api/audio/${audioAssetId}/permanent`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Audio'],
    }),

    forceDeleteActiveAudioAsset: builder.mutation<void, string>({
      query: (audioAssetId) => ({
        url: `/api/audio/${audioAssetId}/force`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Audio'],
    }),

    restoreAudioAsset: builder.mutation<
      AudioAsset,
      { narrationId: string; audioAssetId: string }
    >({
      query: ({ narrationId, audioAssetId }) => ({
        url: `/api/audio/narration/${narrationId}/${audioAssetId}/restore`,
        method: 'PATCH',
      }),
      transformResponse: (res: ApiResponse<AudioAsset>) => res.data,
      invalidatesTags: ['Audio'],
    }),

    softDeleteAllAudioAssets: builder.mutation<void, string>({
      query: (narrationId) => ({
        url: `/api/audio/narration/${narrationId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Audio'],
    }),

    permanentDeleteAllAudioAssets: builder.mutation<void, string>({
      query: (narrationId) => ({
        url: `/api/audio/narration/${narrationId}/permanent`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Audio'],
    }),

    restoreAllDeletedAudioAssets: builder.mutation<void, string>({
      query: (narrationId) => ({
        url: `/api/audio/narration/${narrationId}/restore`,
        method: 'POST',
      }),
      invalidatesTags: ['Audio'],
    }),

    softBulkDeleteAudioAssets: builder.mutation<
      void,
      { narrationId: string; data: BulkAudioAssetIdsPayload }
    >({
      query: ({ narrationId, data }) => ({
        url: `/api/audio/narration/${narrationId}/soft-bulk-delete`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Audio'],
    }),

    permanentBulkDeleteAudioAssets: builder.mutation<
      void,
      { narrationId: string; data: BulkAudioAssetIdsPayload }
    >({
      query: ({ narrationId, data }) => ({
        url: `/api/audio/narration/${narrationId}/permanent-bulk-delete`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Audio'],
    }),

    bulkRestoreAudioAssets: builder.mutation<
      void,
      { narrationId: string; data: BulkAudioAssetIdsPayload }
    >({
      query: ({ narrationId, data }) => ({
        url: `/api/audio/narration/${narrationId}/bulk-restore`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Audio'],
    }),
  }),
});

export const {
  useGetAudioAssetsQuery,
  useGetDeletedAudioAssetsQuery,
  useGetAudioAssetByIdQuery,
  useGetAudioAssetCountQuery,
  useGetActiveAudioAssetQuery,
  useGenerateAudioAssetMutation,
  useRegenerateAudioAssetMutation,
  useUploadAudioAssetMutation,
  useSetActiveAudioAssetMutation,
  useSoftDeleteAudioAssetMutation,
  usePermanentDeleteAudioAssetMutation,
  useForceDeleteActiveAudioAssetMutation,
  useRestoreAudioAssetMutation,
  useSoftDeleteAllAudioAssetsMutation,
  usePermanentDeleteAllAudioAssetsMutation,
  useRestoreAllDeletedAudioAssetsMutation,
  useSoftBulkDeleteAudioAssetsMutation,
  usePermanentBulkDeleteAudioAssetsMutation,
  useBulkRestoreAudioAssetsMutation,
} = audioApi;
