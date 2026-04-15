// ─── User types (matches backend sanitizeUserResponse output) ─────────────────

export type UserRole = 'user' | 'admin';
export type AccountStatus = 'active' | 'deactivated' | 'suspended' | 'deleted';
export type BillingStatus = 'none' | 'active' | 'past_due' | 'canceled';
export type ProfileVisibility = 'public' | 'private';

export interface UserLinks {
  website?: string;
  youtube?: string;
  twitter?: string;
  instagram?: string;
  linkedin?: string;
  facebook?: string;
  github?: string;
}

export interface NotificationPrefs {
  emailOnJobComplete: boolean;
  inApp: boolean;
  marketingEmails: boolean;
}

export interface PrivacyPrefs {
  profileVisibility: ProfileVisibility;
  showEmailOnProfile: boolean;
  showLinksOnProfile: boolean;
  allowDiscoverability: boolean;
}

/** Full sanitized user profile — returned by /api/user/profile */
export interface UserProfile {
  id: string;
  email: string;
  username: string;
  displayName?: string;
  bio?: string;
  avatarUrl?: string;
  role: UserRole;
  emailVerified: boolean;
  phoneVerified: boolean;
  twoFactorEnabled: boolean;
  accountStatus: AccountStatus;
  links?: UserLinks;
  oauthProviders: string[];
  notificationPrefs: NotificationPrefs;
  privacyPrefs: PrivacyPrefs;
  createdAt: string;
}

export interface UserSettings {
  notificationPrefs?: NotificationPrefs;
  privacyPrefs?: PrivacyPrefs;
}

export interface UserSession {
  sessionId: string;
  current: boolean;
  device: string;
  browser: string;
  location: string;
  createdAt: string;
  lastUsedAt: string;
  revokedAt?: string;
}

export interface BillingInfo {
  plan?: string;
  billingInfo?: Record<string, unknown>;
}

// ─── User payloads ────────────────────────────────────────────────────────────

export interface UpdateProfilePayload {
  displayName?: string;
  bio?: string;
  links?: UserLinks;
}

export interface UpdateNotificationsPayload {
  emailNotifications?: boolean;
  pushNotifications?: boolean;
  newsletter?: boolean;
}

export interface UpdatePrivacySettingsPayload {
  profileVisibility?: ProfileVisibility;
  showEmailOnProfile?: boolean;
  showLinksOnProfile?: boolean;
  allowDiscoverability?: boolean;
}

export interface UpdatePasswordPayload {
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
}

export interface UpdateEmailPayload {
  newEmail: string;
  confirmNewEmail: string;
}

export interface DeleteAllSessionsPayload {
  removeCurrent?: boolean;
}
