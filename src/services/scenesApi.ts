import { baseApi } from './baseApi';
import type { ApiResponse } from '@/types/api.types';
import type {
  Scene,
  SceneCountResponse,
  CreateScenePayload,
  UpdateScenePayload,
  GenerateAllScenesPayload,
  MoveScenePayload,
  RegenerateScenePayload,
  UploadScenesJSONPayload,
  DurationPayload,
} from '@/types/scene.types';

export const scenesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getStoryScenes: builder.query<Scene[], string>({
      query: (storyId) => `/api/scenes/${storyId}`,
      transformResponse: (res: ApiResponse<Scene[]>) => res.data,
      providesTags: (result) =>
        result
          ? result.map((s) => ({ type: 'Scenes' as const, id: s.id }))
          : [],
    }),

    getInactiveStoryScenes: builder.query<Scene[], string>({
      query: (storyId) => `/api/scenes/${storyId}/inactive`,
      transformResponse: (res: ApiResponse<Scene[]>) => res.data,
      providesTags: ['Scenes'],
    }),

    getDeletedStoryScenes: builder.query<Scene[], string>({
      query: (storyId) => `/api/scenes/${storyId}/deleted`,
      transformResponse: (res: ApiResponse<Scene[]>) => res.data,
      providesTags: (result) =>
        result
          ? result.map((s) => ({ type: 'Scenes' as const, id: s.id }))
          : [],
    }),

    getSceneById: builder.query<Scene, { storyId: string; sceneId: string }>({
      query: ({ storyId, sceneId }) =>
        `/api/scenes/${storyId}/scene/${sceneId}`,
      transformResponse: (res: ApiResponse<Scene>) => res.data,
      providesTags: (_r, _e, { sceneId }) => [{ type: 'Scenes', id: sceneId }],
    }),

    getSceneCount: builder.query<SceneCountResponse, string>({
      query: (storyId) => `/api/scenes/${storyId}/count`,
      transformResponse: (res: ApiResponse<SceneCountResponse>) => res.data,
    }),

    createScene: builder.mutation<
      Scene,
      { storyId: string; data: CreateScenePayload }
    >({
      query: ({ storyId, data }) => ({
        url: `/api/scenes/${storyId}/scene`,
        method: 'POST',
        body: data,
      }),
      transformResponse: (res: ApiResponse<Scene>) => res.data,
      invalidatesTags: ['Scenes'],
    }),

    updateScene: builder.mutation<
      Scene,
      { storyId: string; sceneId: string; data: UpdateScenePayload }
    >({
      query: ({ storyId, sceneId, data }) => ({
        url: `/api/scenes/${storyId}/scene/${sceneId}`,
        method: 'PATCH',
        body: data,
      }),
      transformResponse: (res: ApiResponse<Scene>) => res.data,
      invalidatesTags: (_r, _e, { sceneId }) => [
        { type: 'Scenes', id: sceneId },
      ],
    }),

    updateSceneDuration: builder.mutation<
      Scene,
      { storyId: string; sceneId: string; data: DurationPayload }
    >({
      query: ({ storyId, sceneId, data }) => ({
        url: `/api/scenes/${storyId}/scene/${sceneId}/duration`,
        method: 'PATCH',
        body: data,
      }),
      transformResponse: (res: ApiResponse<Scene>) => res.data,
      invalidatesTags: (_r, _e, { sceneId }) => [
        { type: 'Scenes', id: sceneId },
      ],
    }),

    moveScene: builder.mutation<
      void,
      { storyId: string; sceneId: string; data: MoveScenePayload }
    >({
      query: ({ storyId, sceneId, data }) => ({
        url: `/api/scenes/${storyId}/scene/${sceneId}/move`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Scenes'],
    }),

    generateAllScenes: builder.mutation<
      void,
      { storyId: string; data: GenerateAllScenesPayload }
    >({
      query: ({ storyId, data }) => ({
        url: `/api/scenes/${storyId}/generate`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Scenes'],
    }),

    regenerateAllScenes: builder.mutation<
      void,
      { storyId: string; data?: RegenerateScenePayload }
    >({
      query: ({ storyId, data }) => ({
        url: `/api/scenes/${storyId}/regenerate`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Scenes'],
    }),

    uploadScenesJSON: builder.mutation<
      void,
      { storyId: string; data: UploadScenesJSONPayload }
    >({
      query: ({ storyId, data }) => ({
        url: `/api/scenes/${storyId}/upload-json`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Scenes'],
    }),

    uploadScenesFile: builder.mutation<
      void,
      { storyId: string; file: FormData }
    >({
      query: ({ storyId, file }) => ({
        url: `/api/scenes/${storyId}/upload-file`,
        method: 'POST',
        body: file,
      }),
      invalidatesTags: ['Scenes'],
    }),

    generateSingleScene: builder.mutation<
      void,
      { storyId: string; data?: { position?: number } }
    >({
      query: ({ storyId, data }) => ({
        url: `/api/scenes/${storyId}/scene/generate`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Scenes'],
    }),

    regenerateScene: builder.mutation<
      void,
      { storyId: string; sceneId: string; data?: RegenerateScenePayload }
    >({
      query: ({ storyId, sceneId, data }) => ({
        url: `/api/scenes/${storyId}/scene/${sceneId}/regenerate`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: (_r, _e, { sceneId }) => [
        { type: 'Scenes', id: sceneId },
      ],
    }),

    deactivateScene: builder.mutation<
      void,
      { storyId: string; sceneId: string }
    >({
      query: ({ storyId, sceneId }) => ({
        url: `/api/scenes/${storyId}/scene/${sceneId}/deactivate`,
        method: 'POST',
      }),
      invalidatesTags: ['Scenes'],
    }),

    reactivateScene: builder.mutation<
      void,
      { storyId: string; sceneId: string }
    >({
      query: ({ storyId, sceneId }) => ({
        url: `/api/scenes/${storyId}/scene/${sceneId}/reactivate`,
        method: 'POST',
      }),
      invalidatesTags: ['Scenes'],
    }),

    softDeleteScene: builder.mutation<
      void,
      { storyId: string; sceneId: string }
    >({
      query: ({ storyId, sceneId }) => ({
        url: `/api/scenes/${storyId}/scene/${sceneId}/soft`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Scenes'],
    }),

    permanentDeleteScene: builder.mutation<
      void,
      { storyId: string; sceneId: string }
    >({
      query: ({ storyId, sceneId }) => ({
        url: `/api/scenes/${storyId}/scene/${sceneId}/permanent`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Scenes'],
    }),

    restoreScene: builder.mutation<void, { storyId: string; sceneId: string }>({
      query: ({ storyId, sceneId }) => ({
        url: `/api/scenes/${storyId}/scene/${sceneId}/restore`,
        method: 'POST',
      }),
      invalidatesTags: ['Scenes'],
    }),
  }),
});

export const {
  useGetStoryScenesQuery,
  useGetInactiveStoryScenesQuery,
  useGetDeletedStoryScenesQuery,
  useGetSceneByIdQuery,
  useGetSceneCountQuery,
  useCreateSceneMutation,
  useUpdateSceneMutation,
  useUpdateSceneDurationMutation,
  useMoveSceneMutation,
  useGenerateAllScenesMutation,
  useRegenerateAllScenesMutation,
  useUploadScenesJSONMutation,
  useUploadScenesFileMutation,
  useGenerateSingleSceneMutation,
  useRegenerateSceneMutation,
  useDeactivateSceneMutation,
  useReactivateSceneMutation,
  useSoftDeleteSceneMutation,
  usePermanentDeleteSceneMutation,
  useRestoreSceneMutation,
} = scenesApi;
