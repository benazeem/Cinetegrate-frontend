// ─── Audio types (matches backend sanitizeAudioAssetResponse output) ──────────

export type AudioType = 'narration' | 'background' | 'effect';
export type AudioGenerationSource = 'ai' | 'user';
export type AudioStatus = 'not-generated' | 'generating' | 'ready' | 'error';

/** Sanitized audio asset — uses id, never exposes userId */
export interface AudioAsset {
  id: string;
  narrationId?: string;
  type: AudioType;
  url: string;
  prompt?: string | null;
  voiceId?: string | null;
  generationSource: AudioGenerationSource;
  status: AudioStatus;
  duration?: number;
  version?: number;
  isActive: boolean;
  deletedAt?: string;
  createdAt: string;
  updatedAt: string;
}

// ─── Audio payloads ───────────────────────────────────────────────────────────

export interface GenerateAudioAssetPayload {
  voiceId: string;
  prompt?: string;
}

export interface RegenerateAudioAssetPayload {
  voiceId?: string;
  extraPrompt?: string;
}

export interface SetActiveAudioAssetPayload {
  audioAssetId: string;
}

export interface BulkAudioAssetIdsPayload {
  audioAssetIds: string[];
}
