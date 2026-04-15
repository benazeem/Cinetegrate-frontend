import type { Story } from '@/types/story.types';
import NarrationEditor from './NarrationEditor/NarrationEditor';
import StoryContentEditor from '@/components/story/StoryContentEditor';
import StoryEditor from './StoryEditor';
import ScenesContainer from '../scenes/ScenesContainer';
import { forwardRef, useImperativeHandle, useRef } from 'react';
import type { SaveRef } from '@/pages/authOnly/SingleStory';
import ContextStep from './ContextStep';

const PipelineStage = forwardRef(
  ({ step, story }: { step: string; story: Story }, ref) => {
    const stageRef = useRef<SaveRef | null>(null);

    useImperativeHandle(ref, () => ({
      save: async () => {
        await stageRef.current?.save();
      },
      isReady: async () => {
        return (await stageRef.current?.isReady()) ?? false;
      },
    }));

    switch (step) {
      case 'story':
        return (
          <div className="space-y-8">
            <StoryEditor ref={stageRef} story={story} />
          </div>
        );
      case 'context':
        return (
          <ContextStep
            ref={stageRef}
            contextId={story.contextProfileId ?? undefined}
            storyId={story.id}
            projectId={story.projectId}
          />
        );
      case 'script':
        return <StoryContentEditor ref={stageRef} story={story} />;

      case 'scenes':
        return <ScenesContainer ref={stageRef} storyId={story.id} />;

      case 'narration':
        return (
          <NarrationEditor
            ref={stageRef}
            storyId={story.id}
            limit={story.timeLimit ?? 0}
          />
        );

      case 'videoconfig':
        return null;

      default:
        return null;
    }
  }
);

export default PipelineStage;
