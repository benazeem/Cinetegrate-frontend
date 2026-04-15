import type { StoryIntent, StoryPlatform } from '@/constants/story';

export interface CreateStoryPayload {
  title: string;
  description: string;
  timeLimit: number;
  platform?: StoryPlatform;
  intent?: StoryIntent;
  status: 'draft' | 'active';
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