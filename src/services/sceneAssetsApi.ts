import { baseApi } from './baseApi';
import type {
  ApiResponse,
  PaginatedApiResponse,
  PaginatedResponse,
  PaginationParams,
} from '@/types/api.types';
import { normalizePaginatedResponse } from '@/types/api.types';
import type { SceneAsset, BulkAssetIdsPayload } from '@/types/sceneAsset.types';

export const sceneAssetsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSceneAssets: builder.query<
      PaginatedResponse<SceneAsset>,
      { sceneId: string; params?: PaginationParams }
    >({
      query: ({ sceneId, params }) => ({
        url: `/api/assets/${sceneId}`,
        params,
      }),
      transformResponse: (res: PaginatedApiResponse<SceneAsset>) =>
        normalizePaginatedResponse(res),
      providesTags: (_r, _e, { sceneId }) => [{ type: 'Assets', id: sceneId }],
    }),

    getDeletedSceneAssets: builder.query<
      PaginatedResponse<SceneAsset>,
      { sceneId: string; params?: PaginationParams }
    >({
      query: ({ sceneId, params }) => ({
        url: `/api/assets/${sceneId}/deleted`,
        params,
      }),
      transformResponse: (res: PaginatedApiResponse<SceneAsset>) =>
        normalizePaginatedResponse(res),
      providesTags: ['Assets'],
    }),

    getSceneAssetById: builder.query<SceneAsset, string>({
      query: (assetId) => `/api/assets/${assetId}`,
      transformResponse: (res: ApiResponse<SceneAsset>) => res.data,
      providesTags: (_r, _e, id) => [{ type: 'Assets', id }],
    }),

    getSceneAssetCount: builder.query<{ count: number }, string>({
      query: (sceneId) => `/api/assets/${sceneId}/count`,
      transformResponse: (res: ApiResponse<{ count: number }>) => res.data,
    }),

    getActiveSceneAsset: builder.query<SceneAsset | null, string>({
      query: (sceneId) => `/api/assets/${sceneId}/active`,
      transformResponse: (res: ApiResponse<SceneAsset | null>) => res.data,
      providesTags: ['Assets'],
    }),

    generateImageAsset: builder.mutation<SceneAsset, { sceneId: string }>({
      query: ({ sceneId }) => ({
        url: `/api/assets/${sceneId}/generate/image`,
        method: 'POST',
      }),
      transformResponse: (res: ApiResponse<SceneAsset>) => res.data,
      invalidatesTags: (_r, _e, { sceneId }) => [
        { type: 'Scenes', id: sceneId },
        { type: 'Assets', id: sceneId },
      ],
    }),

    generateVideoAsset: builder.mutation<SceneAsset, { sceneId: string }>({
      query: ({ sceneId }) => ({
        url: `/api/assets/${sceneId}/generate/video`,
        method: 'POST',
      }),
      transformResponse: (res: ApiResponse<SceneAsset>) => res.data,
      invalidatesTags: (_r, _e, { sceneId }) => [
        { type: 'Scenes', id: sceneId },
        { type: 'Assets', id: sceneId },
      ],
    }),

    uploadImageAsset: builder.mutation<
      SceneAsset,
      { sceneId: string; file: FormData }
    >({
      query: ({ sceneId, file }) => ({
        url: `/api/assets/${sceneId}/upload-image`,
        method: 'POST',
        body: file,
      }),
      transformResponse: (res: ApiResponse<SceneAsset>) => res.data,
      invalidatesTags: (_r, _e, { sceneId }) => [
        { type: 'Scenes', id: sceneId },
        { type: 'Assets', id: sceneId },
      ],
    }),

    uploadVideoAsset: builder.mutation<
      SceneAsset,
      { sceneId: string; file: FormData }
    >({
      query: ({ sceneId, file }) => ({
        url: `/api/assets/${sceneId}/upload-video`,
        method: 'POST',
        body: file,
      }),
      transformResponse: (res: ApiResponse<SceneAsset>) => res.data,
      invalidatesTags: (_r, _e, { sceneId }) => [
        { type: 'Scenes', id: sceneId },
        { type: 'Assets', id: sceneId },
      ],
    }),

    setActiveAsset: builder.mutation<
      SceneAsset,
      { sceneId: string; assetId: string }
    >({
      query: ({ sceneId, assetId }) => ({
        url: `/api/assets/${sceneId}/${assetId}/set-active`,
        method: 'PATCH',
        body: { assetId },
      }),
      transformResponse: (res: ApiResponse<SceneAsset>) => res.data,
      invalidatesTags: (_r, _e, { sceneId }) => [
        { type: 'Scenes', id: sceneId },
        { type: 'Assets', id: sceneId },
      ],
    }),

    softDeleteAsset: builder.mutation<void, string>({
      query: (assetId) => ({ url: `/api/assets/${assetId}`, method: 'DELETE' }),
      invalidatesTags: ['Assets'],
    }),

    permanentDeleteAsset: builder.mutation<void, string>({
      query: (assetId) => ({
        url: `/api/assets/${assetId}/permanent`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Assets'],
    }),

    forceDeleteActiveAsset: builder.mutation<void, string>({
      query: (assetId) => ({
        url: `/api/assets/${assetId}/force`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Assets'],
    }),

    restoreAsset: builder.mutation<
      SceneAsset,
      { sceneId: string; assetId: string }
    >({
      query: ({ sceneId, assetId }) => ({
        url: `/api/assets/${sceneId}/${assetId}/restore`,
        method: 'PATCH',
      }),
      transformResponse: (res: ApiResponse<SceneAsset>) => res.data,
      invalidatesTags: ['Assets'],
    }),

    softBulkDeleteAssets: builder.mutation<
      void,
      { sceneId: string; data: BulkAssetIdsPayload }
    >({
      query: ({ sceneId, data }) => ({
        url: `/api/assets/${sceneId}/soft-bulk-delete`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Assets'],
    }),

    permanentBulkDeleteAssets: builder.mutation<
      void,
      { sceneId: string; data: BulkAssetIdsPayload }
    >({
      query: ({ sceneId, data }) => ({
        url: `/api/assets/${sceneId}/permanent-bulk-delete`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Assets'],
    }),

    bulkRestoreAssets: builder.mutation<
      void,
      { sceneId: string; data: BulkAssetIdsPayload }
    >({
      query: ({ sceneId, data }) => ({
        url: `/api/assets/${sceneId}/bulk-restore`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Assets'],
    }),

    softDeleteAllAssets: builder.mutation<void, string>({
      query: (sceneId) => ({ url: `/api/assets/${sceneId}`, method: 'DELETE' }),
      invalidatesTags: ['Assets'],
    }),

    permanentDeleteAllAssets: builder.mutation<void, string>({
      query: (sceneId) => ({
        url: `/api/assets/${sceneId}/permanent`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Assets'],
    }),

    restoreAllDeletedAssets: builder.mutation<void, string>({
      query: (sceneId) => ({
        url: `/api/assets/${sceneId}/restore`,
        method: 'POST',
      }),
      invalidatesTags: ['Assets'],
    }),
  }),
});

export const {
  useGetSceneAssetsQuery,
  useGetDeletedSceneAssetsQuery,
  useGetSceneAssetByIdQuery,
  useGetSceneAssetCountQuery,
  useGetActiveSceneAssetQuery,
  useGenerateImageAssetMutation,
  useGenerateVideoAssetMutation,
  useUploadImageAssetMutation,
  useUploadVideoAssetMutation,
  useSetActiveAssetMutation,
  useSoftDeleteAssetMutation,
  usePermanentDeleteAssetMutation,
  useForceDeleteActiveAssetMutation,
  useRestoreAssetMutation,
  useSoftBulkDeleteAssetsMutation,
  usePermanentBulkDeleteAssetsMutation,
  useBulkRestoreAssetsMutation,
  useSoftDeleteAllAssetsMutation,
  usePermanentDeleteAllAssetsMutation,
  useRestoreAllDeletedAssetsMutation,
} = sceneAssetsApi;
