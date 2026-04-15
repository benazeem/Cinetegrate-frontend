import type { ContextProfile } from '@/services/contextProfileApi';

export type EditableContextPayload = {
  name: string;
  description?: string;
  genre: string;
  mood: string;
  style: string;
  narrativeScope?: string;
  environment: {
    type: string;
    cameraMotion: string;
    description?: string;
  };
  worldRules?: string;
  narrativeConstraints?: string;
  characters?: {
    name: string;
    description?: string;
  }[];
  forbiddenElements?: {
    label: string;
    severity: 'hard' | 'soft';
  }[];
};

const clean = (value?: string) => {
  const text = value?.trim();
  return text ? text : undefined;
};

export const toEditablePayloadFromContext = (
  context: ContextProfile,
): EditableContextPayload => {
  const payload: EditableContextPayload = {
    name: context.name.trim(),
    genre: context.genre,
    mood: context.mood,
    style: context.style,
    environment: {
      type: context.environment.type,
      cameraMotion: context.environment.cameraMotion,
    },
  };

  const description = clean(context.description);
  const narrativeScope = clean(context.narrativeScope);
  const environmentDescription = clean(context.environment.description);
  const worldRules = clean(context.worldRules);
  const narrativeConstraints = clean(context.narrativeConstraints);

  if (description) payload.description = description;
  if (narrativeScope) payload.narrativeScope = narrativeScope;
  if (environmentDescription) {
    payload.environment.description = environmentDescription;
  }
  if (worldRules) payload.worldRules = worldRules;
  if (narrativeConstraints) payload.narrativeConstraints = narrativeConstraints;

  const characters =
    context.characters
      ?.map((char) => ({
        name: char.name.trim(),
        description: clean(char.description),
      }))
      .filter((char) => char.name)
      .map((char) => ({
        name: char.name,
        ...(char.description ? { description: char.description } : {}),
      })) ?? [];

  if (characters.length > 0) {
    payload.characters = characters;
  }

  const forbiddenElements =
    context.forbiddenElements
      ?.map((item) => ({
        label: item.label.trim(),
        severity: item.severity,
      }))
      .filter((item) => item.label) ?? [];

  if (forbiddenElements.length > 0) {
    payload.forbiddenElements = forbiddenElements;
  }

  return payload;
};

export const toContextFormValues = (context: ContextProfile) => {
  const payload = toEditablePayloadFromContext(context);

  return {
    name: payload.name,
    description: payload.description ?? '',
    genre: payload.genre,
    mood: payload.mood,
    style: payload.style,
    narrativeScope: payload.narrativeScope ?? '',
    environment: {
      type: payload.environment.type,
      cameraMotion: payload.environment.cameraMotion,
      description: payload.environment.description ?? '',
    },
    worldRules: payload.worldRules ?? '',
    narrativeConstraints: payload.narrativeConstraints ?? '',
    characters:
      payload.characters?.map((char) => ({
        name: char.name,
        description: char.description ?? '',
      })) ?? [],
    forbiddenElements:
      payload.forbiddenElements?.map((item) => ({
        label: item.label,
        severity: item.severity,
      })) ?? [],
  };
};

export const isEqualContextPayload = (
  left: EditableContextPayload,
  right: EditableContextPayload,
) => JSON.stringify(left) === JSON.stringify(right);
