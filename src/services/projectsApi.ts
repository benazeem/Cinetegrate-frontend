import { baseApi } from './baseApi';
import type {
  ApiResponse,
  PaginatedResponse,
  PaginationParams,
  AnyPaginatedApiResponse,
} from '@/types/api';
import { normalizePaginatedResponse } from '@/types/api';
import type {
  Project,
  ProjectStatus,
  ProjectVisibility,
  GenerationCounts,
  CreateProjectPayload,
  UpdateProjectPayload,
  UpdateManyProjectsPayload,
} from '@/types/project';

// Re-export all types so components can import from this file without changes
export type { Project, ProjectStatus, ProjectVisibility, GenerationCounts };
export type { PaginationParams, PaginatedResponse };
export type { PaginationMeta } from '@/types/api';
export type {
  CreateProjectPayload,
  UpdateProjectPayload,
  UpdateManyProjectsPayload,
};

export type GetProjectsParams = PaginationParams & { status?: ProjectStatus };

export const projectsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProjects: builder.query<
      PaginatedResponse<Project>,
      GetProjectsParams | void
    >({
      query: (params) => {
        const { status, ...rest } = params || {};
        return {
          url:
            status && status !== 'active'
              ? `/api/projects/${status}`
              : '/api/projects',
          params: rest,
        };
      },
      transformResponse: (res: AnyPaginatedApiResponse<Project>) =>
        normalizePaginatedResponse(res),
      providesTags: (_r, _e, params) => [
        { type: 'Projects', id: params?.status ?? 'active' },
      ],
    }),

    getProjectById: builder.query<Project, string>({
      query: (projectId) => `/api/projects/${projectId}`,
      transformResponse: (res: ApiResponse<Project>) => res.data,
      providesTags: (_r, _e, projectId) => [
        { type: 'Projects', id: projectId },
      ],
    }),

    createProject: builder.mutation<Project, CreateProjectPayload>({
      query: (body) => ({ url: '/api/projects', method: 'POST', body }),
      transformResponse: (res: ApiResponse<Project>) => res.data,
      invalidatesTags: ['Projects'],
    }),

    updateProject: builder.mutation<
      Project,
      { projectId: string; data: UpdateProjectPayload }
    >({
      query: ({ projectId, data }) => ({
        url: `/api/projects/${projectId}`,
        method: 'PATCH',
        body: data,
      }),
      transformResponse: (res: ApiResponse<Project>) => res.data,
      invalidatesTags: ['Projects'],
    }),

    deleteProject: builder.mutation<void, string>({
      query: (projectId) => ({
        url: `/api/projects/${projectId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Projects'],
    }),

    permanentDeleteProject: builder.mutation<void, string>({
      query: (projectId) => ({
        url: `/api/projects/${projectId}/permanent`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Projects'],
    }),

    updateProjectStatus: builder.mutation<
      Project,
      { projectId: string; status: ProjectStatus }
    >({
      query: ({ projectId, status }) => ({
        url: `/api/projects/${projectId}/status`,
        method: 'PATCH',
        body: { status },
      }),
      transformResponse: (res: ApiResponse<Project>) => res.data,
      invalidatesTags: ['Projects'],
    }),

    updateProjectVisibility: builder.mutation<
      Project,
      { projectId: string; visibility: ProjectVisibility }
    >({
      query: ({ projectId, visibility }) => ({
        url: `/api/projects/${projectId}/visibility`,
        method: 'PATCH',
        body: { visibility },
      }),
      transformResponse: (res: ApiResponse<Project>) => res.data,
      invalidatesTags: ['Projects'],
    }),

    restoreProject: builder.mutation<Project, string>({
      query: (projectId) => ({
        url: `/api/projects/${projectId}/restore`,
        method: 'PATCH',
      }),
      transformResponse: (res: ApiResponse<Project>) => res.data,
      invalidatesTags: ['Projects'],
    }),

    unarchiveProject: builder.mutation<Project, string>({
      query: (projectId) => ({
        url: `/api/projects/${projectId}/unarchive`,
        method: 'PATCH',
      }),
      transformResponse: (res: ApiResponse<Project>) => res.data,
      invalidatesTags: ['Projects'],
    }),

    archiveManyProjects: builder.mutation<void, UpdateManyProjectsPayload>({
      query: (body) => ({
        url: '/api/projects/archive',
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Projects'],
    }),

    deleteManyProjects: builder.mutation<void, UpdateManyProjectsPayload>({
      query: (body) => ({ url: '/api/projects/delete', method: 'PATCH', body }),
      invalidatesTags: ['Projects'],
    }),

    restoreManyProjects: builder.mutation<void, UpdateManyProjectsPayload>({
      query: (body) => ({
        url: '/api/projects/restore',
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Projects'],
    }),

    unarchiveManyProjects: builder.mutation<void, UpdateManyProjectsPayload>({
      query: (body) => ({
        url: '/api/projects/unarchive',
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Projects'],
    }),

    permanentDeleteManyProjects: builder.mutation<
      { deletedCount: number },
      UpdateManyProjectsPayload
    >({
      query: (body) => ({
        url: '/api/projects/permanent',
        method: 'DELETE',
        body,
      }),
      transformResponse: (res: ApiResponse<{ deletedCount: number }>) =>
        res.data,
      invalidatesTags: ['Projects'],
    }),

    archiveAllProjects: builder.mutation<void, void>({
      query: () => ({ url: '/api/projects/archive-all', method: 'PATCH' }),
      invalidatesTags: ['Projects'],
    }),

    deleteAllProjects: builder.mutation<void, void>({
      query: () => ({ url: '/api/projects/delete-all', method: 'PATCH' }),
      invalidatesTags: ['Projects'],
    }),

    restoreAllProjects: builder.mutation<void, void>({
      query: () => ({ url: '/api/projects/restore-all', method: 'PATCH' }),
      invalidatesTags: ['Projects'],
    }),

    unarchiveAllProjects: builder.mutation<void, void>({
      query: () => ({ url: '/api/projects/unarchive-all', method: 'PATCH' }),
      invalidatesTags: ['Projects'],
    }),

    permanentDeleteAllProjects: builder.mutation<
      { deletedCount: number },
      void
    >({
      query: () => ({ url: '/api/projects/permanent-all', method: 'DELETE' }),
      transformResponse: (res: ApiResponse<{ deletedCount: number }>) =>
        res.data,
      invalidatesTags: ['Projects'],
    }),

    createProjectContextProfile: builder.mutation<
      Project,
      { projectId: string; data: unknown }
    >({
      query: ({ projectId, data }) => ({
        url: `/api/projects/${projectId}/context-profile`,
        method: 'POST',
        body: data,
      }),
      transformResponse: (res: ApiResponse<Project>) => res.data,
      invalidatesTags: ['Projects', 'ContextProfiles'],
    }),

    updateProjectContextProfile: builder.mutation<
      Project,
      { projectId: string; data: unknown }
    >({
      query: ({ projectId, data }) => ({
        url: `/api/projects/${projectId}/context-profile`,
        method: 'PATCH',
        body: data,
      }),
      transformResponse: (res: ApiResponse<Project>) => res.data,
      invalidatesTags: ['Projects', 'ContextProfiles'],
    }),
  }),
});

export const {
  useGetProjectsQuery,
  useLazyGetProjectsQuery,
  useGetProjectByIdQuery,
  useCreateProjectMutation,
  useUpdateProjectMutation,
  useDeleteProjectMutation,
  usePermanentDeleteProjectMutation,
  useUpdateProjectStatusMutation,
  useUpdateProjectVisibilityMutation,
  useRestoreProjectMutation,
  useUnarchiveProjectMutation,
  useArchiveManyProjectsMutation,
  useDeleteManyProjectsMutation,
  useRestoreManyProjectsMutation,
  useUnarchiveManyProjectsMutation,
  usePermanentDeleteManyProjectsMutation,
  useArchiveAllProjectsMutation,
  useDeleteAllProjectsMutation,
  useRestoreAllProjectsMutation,
  useUnarchiveAllProjectsMutation,
  usePermanentDeleteAllProjectsMutation,
  useCreateProjectContextProfileMutation,
  useUpdateProjectContextProfileMutation,
} = projectsApi;
