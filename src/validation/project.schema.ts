import * as z from 'zod';

export const GenreType = [
  'horror',
  'psychological-horror',
  'thriller',
  'crime',
  'noir',
  'sci-fi',
  'hard-sci-fi',
  'cyberpunk',
  'fantasy',
  'dark-fantasy',
  'drama',
  'historical',
  'war',
  'mystery',
  'romance',
  'tragedy',
  'adventure',
  'post-apocalyptic',
] as const;

export const MoodType = [
  'eerie',
  'tense',
  'calm',
  'melancholic',
  'ominous',
  'lonely',
  'paranoid',
  'desperate',
  'hopeless',
  'bittersweet',
] as const;

export const StyleType = [
  'cinematic',
  'poetic',
  'minimal',
  'literary',
  'gritty-realism',
  'experimental',
  'voiceover-heavy',
] as const;

export const EnvironmentType = [
  'apartment',
  'motel',
  'city',
  'megacity',
  'suburb',
  'forest',
  'desert',
  'mountains',
  'space-station',
  'spaceship',
  'underground',
  'bunker',
  'village',
  'abandoned-facility',
  'ocean',
] as const;

export const CameraMotion = [
  'static',
  'slow-pan',
  'dolly',
  'handheld',
  'steadicam',
  'tracking',
  'drifting',
] as const;

export const NarrativeScope = [
  'intimate',
  'local',
  'regional',
  'epic',
] as const;

export const createProjectSchema = z.object({
  title: z
    .string()
    .min(5, { message: 'Title must be at least 5 characters' })
    .max(255, { message: 'Title must be less than 255 characters' }),
  description: z
    .string()
    .min(5, { message: 'Description must be at least 5 characters' })
    .max(500, { message: 'Description must be less than 500 characters' }),
  status: z.enum(['active', 'draft']),
  visibility: z.enum(['public', 'private']).optional(),
});

export const contextProfileDataSchema = z.object({
  name: z
    .string()
    .min(1, { message: 'Name is required' })
    .max(100, { message: 'Name must be less than 100 characters' }),
  description: z
    .string()
    .max(600, { message: 'Description must be less than 600 characters' })
    .optional(),
  genre: z.enum(GenreType, { message: 'Genre is required' }),
  mood: z.enum(MoodType, { message: 'Mood is required' }),
  style: z.enum(StyleType, { message: 'Style is required' }),
  narrativeScope: z.enum(NarrativeScope).optional(),
  environment: z.object({
    type: z.enum(EnvironmentType, {
      message: 'Environment type is required',
    }),
    cameraMotion: z.enum(CameraMotion, {
      message: 'Camera motion is required',
    }),
    description: z
      .string()
      .max(300, {
        message: 'Environment description must be less than 300 characters',
      })
      .optional(),
  }),
  worldRules: z
    .string()
    .max(1000, { message: 'World rules must be less than 1000 characters' })
    .optional(),
  narrativeConstraints: z
    .string()
    .max(1000, {
      message: 'Narrative constraints must be less than 1000 characters',
    })
    .optional(),
  characters: z
    .array(
      z.object({
        name: z.string().min(1, { message: 'Character name is required' }),
        description: z
          .string()
          .max(300, {
            message: 'Character description must be less than 300 characters',
          })
          .optional(),
      })
    )
    .max(20, { message: 'Maximum 20 characters allowed' })
    .optional(),
  forbiddenElements: z
    .array(
      z.object({
        label: z.string().min(1, { message: 'Label is required' }),
        severity: z.enum(['hard', 'soft']).optional(),
      })
    )
    .optional(),
});

export const newContextSchema = z.object({
  mode: z.literal('new'),
  data: contextProfileDataSchema,
});

export const useGlobalContextSchema = z.object({
  mode: z.literal('use-global'),
  globalContextId: z
    .string()
    .min(1, { message: 'Global context ID is required' }),
});

export const createProjectContextSchema = z.discriminatedUnion('mode', [
  newContextSchema,
  useGlobalContextSchema,
]);

export const createProjectWithContextSchema = z.object({
  project: createProjectSchema,
  context: createProjectContextSchema.optional(),
});

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type ContextProfileDataInput = z.infer<typeof contextProfileDataSchema>;
export type CreateProjectContextInput = z.infer<
  typeof createProjectContextSchema
>;
export type CreateProjectWithContextInput = z.infer<
  typeof createProjectWithContextSchema
>;
