export type LoginPayload = {
  email: string;
  password: string;
};

export type SignupPayload = {
  name: string;
  username: string;
  email: string;
  password: string;
};

export type User = {
  id: string;

  email: string;
  username: string;
  displayName: string;
  avatarUrl?: string | null;
  bio?: string | null;

  role: 'user' | 'admin';
  emailVerified: boolean;
  phoneVerified?: boolean;
  accountStatus: 'active' | 'deactive' | 'delete';

  plan?: {
    id: string;
    name?: string;
  } | null;

  usage?: {
    imagesGenerated: number;
    secondsRendered: number;
    apiCalls: number;
    lastResetAt: string;
  };

  links?: {
    website?: string;
    youtube?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
    facebook?: string;
    github?: string;
  };

  notificationPrefs?: {
    emailOnJobComplete: boolean;
    inApp: boolean;
    marketingEmails: boolean;
  };

  privacyPrefs?: {
    profileVisibility: 'private' | 'public' | 'unlisted';
    showEmailOnProfile: boolean;
    showLinksOnProfile: boolean;
    allowDiscoverability: boolean;
  };

  createdAt?: string;
};
