// ─── SceneAsset types (matches backend sanitizeSceneAssetResponse output) ──────

export type AssetType = 'image' | 'video';
export type AssetVisibility = 'private' | 'public';
export type AssetGenerationSource = 'ai' | 'user';
export type AssetStatus = 'not-generated' | 'generating' | 'ready' | 'error';

/** Sanitized scene asset — uses id, never exposes userId */
export interface SceneAsset {
  id: string;
  sceneId: string;
  type: AssetType;
  url: string;
  thumbnailUrl?: string;
  visibility: AssetVisibility;
  status: AssetStatus;
  prompt?: string | null;
  generationSource: AssetGenerationSource;
  version: number;
  format?: string;
  width?: number;
  height?: number;
  duration?: number;
  deletedAt?: string;
  createdAt: string;
  updatedAt: string;
}

// ─── SceneAsset payloads ──────────────────────────────────────────────────────

export interface BulkAssetIdsPayload {
  assetIds: string[];
}
