export type SceneStatus = 'not-generated' | 'generating' | 'ready' | 'error';
export type ImageStatus = SceneStatus;
export type NarrativeRole =
  | 'intro'
  | 'transition'
  | 'climax'
  | 'outro'
  | 'standard';
export type SceneAuthorType = 'ai' | 'user';
export type SceneAssetType = 'image' | 'video';

export type SceneAssetFormat =
  | 'mp4'
  | 'mov'
  | 'mkv'
  | 'mpg'
  | 'webm'
  | 'avi'
  | 'ogg'
  | 'mpeg'
  | 'm4v'
  | 'flv'
  | 'wmv'
  | '3gp'
  | 'jpg'
  | 'jpeg'
  | 'png'
  | 'gif'
  | 'bmp'
  | 'tiff'
  | 'webp'
  | 'svg'
  | 'ico'
  | 'heic'
  | 'raw';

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

export interface Scene {
  id: string;
  storyId: string;
  order: number;
  index?: number;
  title?: string;
  description: string;
  imagePrompt: string;
  videoPrompt?: string | null;
  importance?: 'low' | 'medium' | 'high';
  status: SceneStatus;
  imageStatus: SceneStatus;
  narrativeRole: NarrativeRole;
  authorType: SceneAuthorType;
  duration?: number;
  durationSeconds?: number;
  imageUrl?: string | null;
  active: boolean;
  deletedAt?: string;
  createdAt: string;
  updatedAt: string;
  activeAsset: SceneActiveAsset | null;
}

export type SanitizedScene = Scene;

export type ScenesFetchResponse = Scene[];

export interface SceneCountResponse {
  count: number;
}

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
