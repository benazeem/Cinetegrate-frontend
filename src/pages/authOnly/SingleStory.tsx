import { useGetStoryByIdQuery } from '@/services/storyApi';
import { resolveInitialStep, type StepId } from '@/utils/resolveInitialStep';
import { useMemo, useRef, useState } from 'react';
import { useParams } from 'react-router';
import PipelineStage from '@/components/story-pipeline/PipelineStage';
import { useGetStoryScenesQuery } from '@/services/scenesApi';
import { useGetActiveNarrationQuery } from '@/services/narrationApi';
import { Button } from '@/components/ui/button';
import { STEPS } from '@/constants/pipeline';
import { toast } from 'sonner';
import { ArrowBigLeftDash, ArrowBigRightDash, RefreshCw } from 'lucide-react';
import { PipelinePagination } from '@/components/story-pipeline/PipelinePagination';

export type SaveRef = {
  save: () => Promise<void>;
  isReady: () => Promise<boolean>;
};

export default function SingleStory() {
  const childRef = useRef<SaveRef | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const { storyId } = useParams<{
    storyId: string;
  }>();

  const { data: story } = useGetStoryByIdQuery(storyId!);
  console.log('Story data:', story);
  const { data: scenes } = useGetStoryScenesQuery(storyId!);
  const { data: narration } = useGetActiveNarrationQuery(storyId!);

  const resolvedInitialStep = useMemo(() => {
    if (!story) return null;

    return resolveInitialStep({
      story,
      scenes,
      narration,
    });
  }, [story, scenes, narration]);

  const [userStep, setUserStep] = useState<StepId | null>(null);
  const step = userStep ?? resolvedInitialStep;

  if (!step || !story) {
    return <div>Loading pipeline…</div>;
  }

  async function handleSaveAndNext() {
    if (isProcessing) return; 

    setIsProcessing(true);

    try {
      const ready = await childRef.current?.isReady();

      if (!ready) {
        toast.error('Fix required fields before continuing');
        return;
      }

      await childRef.current?.save();

      setUserStep(
        (prev) => prev && STEPS[STEPS.findIndex((s) => s.id === prev) + 1]?.id
      );

      await new Promise((res) => setTimeout(res, 100));
    } finally {
      setIsProcessing(false);
    }
  }

  return (
    <div className="relative h-full">
      <div className="flex items-center justify-between px-2 mt-4 ">
        <Button
          onClick={() =>
            setUserStep(
              (prev) =>
                prev && STEPS[STEPS.findIndex((s) => s.id === prev) - 1]?.id
            )
          }
          className="max-w-40"
        >
          <ArrowBigLeftDash />
          Previous Step
        </Button>
        <PipelinePagination
          step={step}
          onChange={setUserStep}
          maxStep={resolvedInitialStep}
        />
        <Button
          onClick={handleSaveAndNext}
          className="max-w-40"
          disabled={isProcessing}
        >
          Next Step
          {isProcessing ? (
            <RefreshCw className="animate-spin" />
          ) : (
            <ArrowBigRightDash />
          )}
        </Button>
      </div>
      <div className="min-h-[70dvh] pt-4 ">
        <PipelineStage ref={childRef} step={step} story={story} />
      </div>
    </div>
  );
}
