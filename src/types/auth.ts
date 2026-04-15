export interface AuthUser {
  email: string;
  username: string;
  displayName?: string | null;
  avatarUrl?: string | null;
  accountStatus: 'active' | 'deactivated' | 'suspended' | 'deleted';
}

// ─── Auth payloads ────────────────────────────────────────────────────────────

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  token: string;
  password: string;
  confirmPassword: string;
}

export interface VerifyEmailPayload {
  verificationToken: string;
}

export interface VerifyUpdateEmailPayload {
  verificationToken: string;
  code: string;
}
