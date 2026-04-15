// ─── User / Account constants ─────────────────────────────────────────────────

export const ROLES = ['user', 'admin'] as const;
export const ACCOUNT_STATUSES = ['active', 'deactivated', 'suspended', 'deleted'] as const;
export const BILLING_STATUSES = ['none', 'active', 'past_due', 'canceled'] as const;
export const PROFILE_VISIBILITIES = ['public', 'private'] as const;

export type Role = (typeof ROLES)[number];
