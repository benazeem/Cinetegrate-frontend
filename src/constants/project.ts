// ─── Project constants ────────────────────────────────────────────────────────

export const PROJECT_STATUSES = [
  'active',
  'draft',
  'archive',
  'delete',
] as const;
export const PROJECT_VISIBILITIES = ['public', 'private'] as const;

export const EMPTY_GENERATION_COUNTS = {
  storiesGenerated: 0,
  scenesGenerated: 0,
  sceneAssetsGenerated: 0,
  audiosGenerated: 0,
  videosGenerated: 0,
} as const;

export const EMPTY_STATS = {
  totalProjects: 0,
  activeProjects: 0,
  draftProjects: 0,
  archivedProjects: 0,
  deletedProjects: 0,

  totalStories: 0,
  totalScenes: 0,
  totalSceneAssets: 0,
  totalAudios: 0,
  totalVideos: 0,
} as const;
