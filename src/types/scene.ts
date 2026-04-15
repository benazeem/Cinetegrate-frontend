// ─── Scene types (matches backend sanitizeScenesResponse output) ──────────────

export type SceneStatus = 'not-generated' | 'generating' | 'ready' | 'error';
/** @deprecated use SceneStatus */
export type ImageStatus = SceneStatus;
export type NarrativeRole = 'intro' | 'transition' | 'climax' | 'outro' | 'standard';
export type SceneAuthorType = 'ai' | 'user';
export type SceneAssetType = 'image' | 'video';

export type SceneAssetFormat =
  | 'mp4' | 'mov' | 'mkv' | 'mpg' | 'webm' | 'avi' | 'ogg' | 'mpeg' | 'm4v'
  | 'flv' | 'wmv' | '3gp' | 'jpg' | 'jpeg' | 'png' | 'gif' | 'bmp' | 'tiff'
  | 'webp' | 'svg' | 'ico' | 'heic' | 'raw';

export interface SceneActiveAsset {
  id: string;
  type: SceneAssetType;
  url: string;
  thumbnailUrl?: string;
  duration?: number;
  status: SceneStatus;
  format?: SceneAssetFormat;
  width?: number;
  height?: number;
}

/** Sanitized scene — uses id, never exposes userId */
export interface Scene {
  id: string;
  storyId: string;
  order: number;
  /** @deprecated legacy UI alias for order */
  index?: number;
  title?: string;
  description: string;
  imagePrompt: string;
  videoPrompt?: string | null;
  /** @deprecated legacy UI field */
  importance?: 'low' | 'medium' | 'high';
  status: SceneStatus;
  /** @deprecated alias for status — kept for UI backwards compat */
  imageStatus: SceneStatus;
  narrativeRole: NarrativeRole;
  authorType: SceneAuthorType;
  duration?: number;
  /** @deprecated legacy UI alias for duration */
  durationSeconds?: number;
  /** @deprecated legacy UI field; prefer activeAsset.url */
  imageUrl?: string | null;
  active: boolean;
  deletedAt?: string;
  createdAt: string;
  updatedAt: string;
  activeAsset: SceneActiveAsset | null;
}

/** @deprecated use Scene */
export type SanitizedScene = Scene;

/** @deprecated use Scene[] directly — the data envelope is unwrapped by transformResponse */
export type ScenesFetchResponse = Scene[];

export interface SceneCountResponse {
  count: number;
}

// ─── Scene payloads ───────────────────────────────────────────────────────────

export interface CreateScenePayload {
  title?: string;
  description: string;
  imagePrompt: string;
  videoPrompt?: string;
  duration?: number;
  position?: number;
}

export interface UpdateScenePayload {
  title?: string;
  description?: string;
  imagePrompt?: string;
  videoPrompt?: string | null;
}

export interface GenerateAllScenesPayload {
  total: number;
}

export interface UploadSceneItemPayload {
  title?: string;
  description: string;
  imagePrompt: string;
  videoPrompt: string;
  duration?: number;
}

export interface UploadScenesJSONPayload {
  scenes: UploadSceneItemPayload[];
}

export interface RegenerateScenePayload {
  extraPrompt?: string;
}

export interface MoveScenePayload {
  direction: 'prev' | 'next';
}

export interface BulkSceneIdsPayload {
  sceneIds: string[];
}

export interface DurationPayload {
  duration: number;
}
