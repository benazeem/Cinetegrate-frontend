// ─── Project types (matches backend sanitizeProjectResponse output) ───────────

export type ProjectStatus = 'active' | 'draft' | 'archive' | 'delete';
export type ProjectVisibility = 'public' | 'private';

export interface GenerationCounts {
  storiesGenerated: number;
  scenesGenerated: number;
  sceneAssetsGenerated: number;
  audiosGenerated: number;
  videosGenerated: number;
}

/** List-level project — returned in paginated list responses */
export interface ProjectListItem {
  id: string;
  title: string;
  description?: string;
  status: ProjectStatus;
  visibility: ProjectVisibility;
  createdAt: string;
  updatedAt: string;
}

/** Full project detail — returned by /api/projects/:projectId */
export interface Project extends ProjectListItem {
  defaultContextProfileId?: string;
  generationCounts?: GenerationCounts;
}

// ─── Project payloads ─────────────────────────────────────────────────────────

export interface CreateProjectPayload {
  title: string;
  description: string;
  visibility?: ProjectVisibility;
}

export interface UpdateProjectPayload {
  title?: string;
  description?: string;
}

export interface UpdateManyProjectsPayload {
  projectIds: string[];
}
