import type { StoryIntent, StoryPlatform } from '@/constants/story';

export type StoryStatus = 'active' | 'draft' | 'archive' | 'delete';
export type StoryContentStatus =
  | 'not-generated'
  | 'generating'
  | 'ready'
  | 'error';
export type StoryAuthorType = 'ai' | 'user';

export interface StoryContent {
  summary?: string;
  body?: string;
  keywords?: string[];
  tags?: string[];
  authorType?: StoryAuthorType;
  contentStatus?: StoryContentStatus;
}

export interface Story {
  id: string;
  projectId?: string;
  contextProfileId?: string | null;

  title: string;
  description?: string;
  timeLimit?: number;

  platform?: StoryPlatform;
  intent?: StoryIntent;

  content?: StoryContent;

  status: StoryStatus;

  createdAt: string;
  updatedAt: string;
}

export interface CreateStoryPayload {
  title: string;
  description: string;
  timeLimit: number;
  platform?: StoryPlatform;
  intent?: StoryIntent;
  status?: StoryStatus;
}

export interface UpdateStoryPayload {
  title?: string;
  description?: string;
  timeLimit?: number;
  platform?: StoryPlatform;
  intent?: StoryIntent;
}

export interface WriteStoryContentPayload {
  content: string;
  summary: string;
  keywords?: string[];
  tags?: string[];
}

export interface RegenerateStoryPayload {
  prompt: string;
}

export type SetStoryContextPayload =
  | { mode: 'use-project' }
  | { mode: 'use-global'; globalContextId: string };
