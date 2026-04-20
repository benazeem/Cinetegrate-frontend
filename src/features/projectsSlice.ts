import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { projectsApi } from '@/services/projectsApi';
import type { Project } from '@/types/project.types';
import type { PaginatedResponse } from '@/types/api.types';

interface ProjectsState {
  projects: Project[];
  archivedProjects: Project[];
  deletedProjects: Project[];
  selectedProject: Project | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  } | null;
}

const initialState: ProjectsState = {
  projects: [],
  archivedProjects: [],
  deletedProjects: [],
  selectedProject: null,
  pagination: null,
};

const projectsSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    clearProjects: (state) => {
      state.projects = [];
      state.archivedProjects = [];
      state.deletedProjects = [];
      state.selectedProject = null;
      state.pagination = null;
    },
    setSelectedProject: (state, action: PayloadAction<Project | null>) => {
      state.selectedProject = action.payload;
    },
  },
  extraReducers: (builder) => {
    /* ---------- ACTIVE PROJECTS ---------- */

    builder.addMatcher(
      projectsApi.endpoints.getProjects.matchFulfilled,
      (state, { payload, meta }: { payload: PaginatedResponse<Project>; meta: any }) => {
        const status = meta.arg?.originalArgs?.status;
        if (!status || status === 'active') {
          state.projects = payload.items;
          state.pagination = payload.pagination;
        } else if (status === 'archive') {
          state.archivedProjects = payload.items;
        } else if (status === 'delete') {
          state.deletedProjects = payload.items;
        }
      }
    );

    /* ---------- SINGLE PROJECT ---------- */

    builder.addMatcher(
      projectsApi.endpoints.getProjectById.matchFulfilled,
      (state, { payload }) => {
        state.selectedProject = payload;
      }
    );

    builder.addMatcher(
      projectsApi.endpoints.createProject.matchFulfilled,
      (state, { payload }) => {
        state.projects.unshift(payload);
      }
    );

    builder.addMatcher(
      projectsApi.endpoints.updateProject.matchFulfilled,
      (state, { payload }) => {
        const idx = state.projects.findIndex((p) => p.id === payload.id);
        if (idx !== -1) state.projects[idx] = payload;

        const aIdx = state.archivedProjects.findIndex((p) => p.id === payload.id);
        if (aIdx !== -1) state.archivedProjects[aIdx] = payload;

        if (state.selectedProject?.id === payload.id) {
          state.selectedProject = payload;
        }
      }
    );

    /* ---------- STATUS / VISIBILITY ---------- */

    builder.addMatcher(
      projectsApi.endpoints.updateProjectStatus.matchFulfilled,
      (state, { payload }) => {
        state.projects = state.projects.filter((p) => p.id !== payload.id);
        state.archivedProjects = state.archivedProjects.filter((p) => p.id !== payload.id);
        state.deletedProjects = state.deletedProjects.filter((p) => p.id !== payload.id);

        if (payload.status === 'active') state.projects.unshift(payload);
        if (payload.status === 'archive') state.archivedProjects.unshift(payload);
        if (payload.status === 'delete') state.deletedProjects.unshift(payload);

        if (state.selectedProject?.id === payload.id) {
          state.selectedProject = payload;
        }
      }
    );

    builder.addMatcher(
      projectsApi.endpoints.updateProjectVisibility.matchFulfilled,
      (state, { payload }) => {
        if (state.selectedProject?.id === payload.id) {
          state.selectedProject = payload;
        }
      }
    );

    /* ---------- DELETE ---------- */

    builder.addMatcher(
      projectsApi.endpoints.deleteProject.matchFulfilled,
      (state, { meta }) => {
        const projectId = meta.arg.originalArgs as string;
        state.projects = state.projects.filter((p) => p.id !== projectId);
        state.archivedProjects = state.archivedProjects.filter((p) => p.id !== projectId);
        if (state.selectedProject?.id === projectId) state.selectedProject = null;
      }
    );

    builder.addMatcher(
      projectsApi.endpoints.permanentDeleteProject.matchFulfilled,
      (state, { meta }) => {
        const projectId = meta.arg.originalArgs as string;
        state.deletedProjects = state.deletedProjects.filter((p) => p.id !== projectId);
      }
    );
  },
});

export const { clearProjects, setSelectedProject } = projectsSlice.actions;
export default projectsSlice.reducer;
