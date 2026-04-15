import * as z from 'zod';
import {
  CREATE_STORY_STATUSES,
  STORY_INTENTS,
  STORY_MAX_TIME_LIMIT,
  STORY_MIN_TIME_LIMIT,
  STORY_PLATFORMS,
} from '@/constants/story';

export const createStorySchema = z.object({
  title: z
    .string()
    .min(5, { message: 'Title must be at least 5 characters' })
    .max(255, { message: 'Title must be less than 255 characters' }),
  description: z
    .string()
    .min(5, { message: 'Description must be at least 5 characters' })
    .max(500, { message: 'Description must be less than 500 characters' }),
  timeLimit: z
    .number()
    .min(STORY_MIN_TIME_LIMIT, {
      message: `Time limit must be at least ${STORY_MIN_TIME_LIMIT} seconds`,
    })
    .max(STORY_MAX_TIME_LIMIT, {
      message: `Time limit cannot exceed ${STORY_MAX_TIME_LIMIT} seconds`,
    }),
  platform: z.enum(STORY_PLATFORMS),
  intent: z.enum(STORY_INTENTS),
  status: z.enum(CREATE_STORY_STATUSES),
});

export type CreateStoryInput = z.infer<typeof createStorySchema>;
