// ─── Scene constants ──────────────────────────────────────────────────────────

export const SCENE_STATUSES = ['not-generated', 'generating', 'ready', 'error'] as const;
export const NARRATIVE_ROLES = ['intro', 'transition', 'climax', 'outro', 'standard'] as const;
export const SCENE_AUTHOR_TYPES = ['ai', 'user'] as const;
export const SCENE_ASSET_TYPES = ['image', 'video'] as const;

export const VIDEO_FORMATS = ['mp4', 'mov', 'mkv', 'mpg', 'webm', 'avi', 'ogg', 'mpeg', 'm4v', 'flv', 'wmv', '3gp'] as const;
export const IMAGE_FORMATS = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'tiff', 'webp', 'svg', 'ico', 'heic'] as const;
export const ALL_ASSET_FORMATS = [...VIDEO_FORMATS, ...IMAGE_FORMATS, 'raw'] as const;
