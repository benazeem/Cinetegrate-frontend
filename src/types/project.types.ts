export type ProjectStatus = 'active' | 'draft' | 'archive' | 'delete';
export type ProjectVisibility = 'public' | 'private';

export interface GenerationCounts {
  storiesGenerated: number;
  scenesGenerated: number;
  sceneAssetsGenerated: number;
  audiosGenerated: number;
  videosGenerated: number;
}

export interface ProjectListItem {
  id: string;
  title: string;
  description?: string;
  status: ProjectStatus;
  visibility: ProjectVisibility;
  createdAt: string;
  updatedAt: string;
}

export interface Project extends ProjectListItem {
  defaultContextProfileId?: string;
  generationCounts?: GenerationCounts;
}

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
