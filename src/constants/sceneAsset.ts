// ─── Scene asset constants ────────────────────────────────────────────────────

export const ASSET_TYPES = ['image', 'video'] as const;
export const ASSET_VISIBILITIES = ['private', 'public'] as const;
export const ASSET_GENERATION_SOURCES = ['ai', 'user'] as const;
export const ASSET_STATUSES = ['not-generated', 'generating', 'ready', 'error'] as const;
