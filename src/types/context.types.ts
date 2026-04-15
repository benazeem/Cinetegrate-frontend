// ─── ContextProfile types (matches backend sanitizeContextProfileResponse) ─────

export type ContextScope = 'project' | 'global';
export type SeverityLevel = 'hard' | 'soft';

export interface EnvironmentProfile {
  type: string;
  cameraMotion: string;
  description?: string;
}

export interface ForbiddenElement {
  label: string;
  severity: SeverityLevel;
}

export interface ContextCharacter {
  name: string;
  description?: string;
  imageUrl?: string;
}

/** Sanitized context profile — uses id, never exposes userId/projectId raw */
export interface ContextProfile {
  id: string;
  name: string;
  description?: string;
  scope: ContextScope;
  genre: string;
  mood: string;
  style: string;
  narrativeScope?: string;
  environment: EnvironmentProfile;
  worldRules?: string;
  narrativeConstraints?: string;
  characters?: ContextCharacter[];
  forbiddenElements?: ForbiddenElement[];
  isDefaultForProject: boolean;
  lastUsedAt?: string;
  createdAt: string;
  updatedAt: string;
}

// ─── ContextProfile payloads ──────────────────────────────────────────────────

export interface CreateContextProfilePayload {
  projectId?: string;
  name: string;
  description?: string;
  genre: string;
  mood: string;
  style: string;
  narrativeScope?: string;
  environment: EnvironmentProfile;
  worldRules?: string;
  narrativeConstraints?: string;
  characters?: { name: string; description?: string }[];
  forbiddenElements?: { label: string; severity?: SeverityLevel }[];
  makeGlobal?: boolean;
  setAsProjectDefault?: boolean;
}

export interface ContextProfileListParams {
  scope?: ContextScope;
  projectId?: string;
}
