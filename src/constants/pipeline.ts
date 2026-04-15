import type { StepId } from '@/utils/resolveInitialStep';

const STEPS: { id: StepId; label: string }[] = [
  { id: 'story', label: 'Outline' },
  { id: 'context', label: 'Context' },
  { id: 'script', label: 'Script' },
  { id: 'scenes', label: 'Scenes' },
  { id: 'narration', label: 'Narration' },
  { id: 'videoconfig', label: 'Video Config' },
  { id: 'finalVideo', label: 'Final Video' },
];

export { STEPS };
