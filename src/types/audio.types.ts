export type AudioType = 'narration' | 'background' | 'effect';
export type AudioGenerationSource = 'ai' | 'user';
export type AudioStatus = 'not-generated' | 'generating' | 'ready' | 'error';
 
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
