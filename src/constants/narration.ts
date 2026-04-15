// ─── Narration constants ──────────────────────────────────────────────────────

export const NARRATION_STATUSES = ['not-generated', 'generating', 'ready', 'error'] as const;
export const NARRATION_SOURCES = ['ai', 'user'] as const;

export const DEFAULT_WORDS_PER_SECOND = 2.5;
export const MAX_NARRATION_LENGTH = 20000;
export const NARRATION_VERSION_GAP = 1;
