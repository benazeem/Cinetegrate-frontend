import type { Story, StoryContent } from '@/types/story.types';
import type { Scene } from '@/types/scene.types';
import type { Narration } from '@/types/narration.types';

export type StepId =
  | 'story'
  | 'context'
  | 'script'
  | 'scenes'
  | 'narration'
  | 'videoconfig'
  | 'finalVideo';

type SceneAssetRef = { sceneId: string };

export function resolveInitialStep(data: {
  story?: Story;
  script?: StoryContent;
  scenes?: Scene[];
  sceneAssets?: SceneAssetRef[];
  narration?: Narration | null;
  videoConfig?: unknown;
  finalVideo?: unknown;
}): StepId {
  if (!data.story?.timeLimit) return 'story';
  if (!data.story?.content?.body) return 'script';
  if (!data.scenes || data.scenes.length === 0) return 'scenes';
  if (!data.narration || !data.narration?.activeAudioAsset) return 'narration';
  if (!data.videoConfig) return 'videoconfig';
  if (!data.finalVideo) return 'finalVideo';

  return 'videoconfig';
}
