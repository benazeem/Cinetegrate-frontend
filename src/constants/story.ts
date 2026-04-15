export const STORY_PLATFORMS = [
  'youtube',
  'instagram',
  'tiktok',
  'facebook',
  'linkedin',
  'twitter',
  'snapchat',
  'pinterest',
  'vimeo',
  'reddit',
  'whatsapp',
  'telegram',
] as const;

export const STORY_INTENTS = [
  'short-form',
  'long-form',
  'ad',
  'story',
  'documentary',
  'vlog',
  'tutorial',
  'explainer',
  'presentation',
  'pitch',
  'education',
  'news',
  'entertainment',
  'comedy',
  'trailer',
  'teaser',
  'product-demo',
  'walkthrough',
] as const;

export const STORY_MIN_TIME_LIMIT = 10;
export const STORY_MAX_TIME_LIMIT = 120;

export const CREATE_STORY_STATUSES = ['draft', 'active'] as const;

export type StoryPlatform = (typeof STORY_PLATFORMS)[number];
export type StoryIntent = (typeof STORY_INTENTS)[number];
export type CreateStoryStatus = (typeof CREATE_STORY_STATUSES)[number];
