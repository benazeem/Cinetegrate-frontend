// ─── Audio constants ──────────────────────────────────────────────────────────

export const AUDIO_TYPES = ['narration', 'background', 'effect'] as const;
export const AUDIO_GENERATION_SOURCES = ['ai', 'user'] as const;
export const AUDIO_STATUSES = ['not-generated', 'generating', 'ready', 'error'] as const;
export const TTS_PROVIDERS = ['elevenlabs', 'openai', 'azure', 'google'] as const;
export const AUDIO_FORMATS = ['mp3', 'wav', 'ogg', 'aac', 'flac'] as const;

export const MIN_AUDIO_DURATION = 1;
export const MAX_AUDIO_DURATION = 600;
export const MAX_VOICE_ID_LENGTH = 100;
export const MAX_AUDIO_PROMPT_LENGTH = 1000;

export type TtsProvider = (typeof TTS_PROVIDERS)[number];
