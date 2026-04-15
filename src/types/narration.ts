// ─── Narration types (matches backend sanitizeNarrationResponse output) ────────

export type NarrationStatus = 'not-generated' | 'generating' | 'ready' | 'error';
export type NarrationSource = 'ai' | 'user';

export interface NarrationSegment {
  startTime: number;
  endTime: number;
  duration: number;
  character: string;
  targetWordCount: number;
  minWords: number;
  maxWords: number;
  narration: string;
}

export interface NarrationAudioAsset {
  id: string;
  url: string;
  status: NarrationStatus;
  duration?: number;
  voiceId?: string;
  type: 'narration' | 'background' | 'effect';
}

/** Sanitized narration — uses id, never exposes userId */
export interface Narration {
  id: string;
  storyId: string;
  narrationSegments: NarrationSegment[];
  totalDuration: number;
  version: number;
  active: boolean;
  status: NarrationStatus;
  source: NarrationSource;
  createdAt: string;
  updatedAt: string;
  activeAudioAsset?: NarrationAudioAsset | null;
}

// ─── Narration payloads ───────────────────────────────────────────────────────

export interface RegenerateNarrationPayload {
  extraPrompt: string;
}

export interface UploadNarrationJSONPayload {
  narrationSegments: NarrationSegment[];
  totalDuration?: number;
}

export interface UpdateNarrationSegmentsPayload {
  narrationSegments: NarrationSegment[];
}
