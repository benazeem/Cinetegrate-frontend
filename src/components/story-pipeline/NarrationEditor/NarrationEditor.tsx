import { forwardRef, useImperativeHandle, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { AudioPlayer } from './AudioPlayer';
import { TimelineBar } from './TimelineBar';
import { AudioSelectorModal } from './AudioSelectorModal';
import { NarrationSegmentCard } from './NarrationSegmentCard';
import { NarrationAccordion } from './NarrationAccordion';
import type { SaveRef } from '@/pages/authOnly/SingleStory';
import {
  useCreateEmptyNarrationMutation,
  useGenerateNarrationMutation,
  useGetActiveNarrationQuery,
  useGetAllNarrationsForStoryQuery,
  // useGetNarrationByIdQuery,
  useSwitchActiveNarrationMutation,
  useUpdateNarrationSegmentsMutation,
  type NarrationSegment,
} from '@/services/narrationApi';
import {
  useGenerateAudioAssetMutation,
  useGetAudioAssetsQuery,
  useGetActiveAudioAssetQuery,
  useRegenerateAudioAssetMutation,
  useSetActiveAudioAssetMutation,
} from '@/services/audioApi';

type NarrationEditorProps = {
  storyId: string;
  limit: number;
};

type ApiError = {
  data?: {
    message?: string;
  };
};

type EditableNarrationSegment = {
  startTime: number;
  endTime: number;
  duration: number;
  narration: string;
  character?: string;
  source?: 'ai' | 'manual';
  targetWordCount?: number;
  minWords?: number;
  maxWords?: number;
};

const WORDS_PER_MINUTE = 150;
const MIN_SEGMENT_DURATION = 1;

function estimateDuration(text: string) {
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  return Math.max(MIN_SEGMENT_DURATION, (wordCount / WORDS_PER_MINUTE) * 60);
}

function normalizeSegments(segments: EditableNarrationSegment[]) {
  let cursor = 0;

  return segments.map((segment) => {
    const duration = Math.max(
      MIN_SEGMENT_DURATION,
      segment.duration || estimateDuration(segment.narration)
    );
    const startTime = cursor;
    const endTime = startTime + duration;

    cursor = endTime;

    return {
      ...segment,
      startTime,
      endTime,
      duration,
    };
  });
}

function reflowSegments(
  segments: EditableNarrationSegment[],
  changedIndex: number
) {
  const next = [...segments];
  const startCursor = changedIndex > 0 ? next[changedIndex - 1].endTime : 0;
  let cursor = startCursor;

  for (let index = changedIndex; index < next.length; index += 1) {
    const segment = next[index];
    const duration = Math.max(
      MIN_SEGMENT_DURATION,
      segment.duration || estimateDuration(segment.narration)
    );
    const startTime = index === changedIndex ? segment.startTime : cursor;
    const endTime = startTime + duration;

    next[index] = {
      ...segment,
      startTime,
      endTime,
      duration,
    };

    cursor = endTime;
  }

  return next;
}

function getErrorMessage(error: unknown, fallback: string) {
  if (typeof error === 'object' && error !== null && 'data' in error) {
    const apiError = error as ApiError;
    return apiError.data?.message ?? fallback;
  }

  return fallback;
}

function toEditableSegments(
  segments: NarrationSegment[]
): EditableNarrationSegment[] {
  return segments.map((segment) => ({
    ...segment,
  }));
}

function toPersistedSegments(
  segments: EditableNarrationSegment[]
): NarrationSegment[] {
  return segments.map((segment) => ({
    startTime: segment.startTime,
    endTime: segment.endTime,
    duration: Math.max(
      MIN_SEGMENT_DURATION,
      segment.endTime - segment.startTime
    ),
    narration: segment.narration,
    character: segment.character?.trim() || 'Narrator',
    source: segment.source ?? 'manual',
    targetWordCount: segment.targetWordCount ?? 0,
    minWords: segment.minWords ?? 0,
    maxWords: segment.maxWords ?? 0,
  }));
}

export default forwardRef<SaveRef, NarrationEditorProps>(
  function NarrationEditor({ storyId, limit }, ref) {
    const { data } = useGetAllNarrationsForStoryQuery({ storyId });
    const { data: activeNarration } = useGetActiveNarrationQuery(storyId);
    const narrations = useMemo(() => data?.items ?? [], [data]);

    // const { data: activeNarrationDetails } = useGetNarrationByIdQuery(
    //   activeNarration?.id ?? '',
    //   { skip: !activeNarration?.id }
    // );
    const [draftSegmentsByNarrationId, setDraftSegmentsByNarrationId] =
      useState<Record<string, EditableNarrationSegment[]>>({});
    const [currentTimeByNarrationId, setCurrentTimeByNarrationId] = useState<
      Record<string, number>
    >({});
    const [showSelector, setShowSelector] = useState(false);

    const { data: audioAssets } = useGetAudioAssetsQuery(
      { narrationId: activeNarration?.id ?? '' },
      { skip: !activeNarration?.id }
    );
    const { data: activeAudioAsset } = useGetActiveAudioAssetQuery(
      activeNarration?.id ?? '',
      {
        skip: !activeNarration?.id,
      }
    );

    const [createEmptyNarration, { isLoading: creatingNarration }] =
      useCreateEmptyNarrationMutation();
    const [generateNarration, { isLoading: generatingNarration }] =
      useGenerateNarrationMutation();
    const [updateSegments] = useUpdateNarrationSegmentsMutation();
    const [switchActiveNarration] = useSwitchActiveNarrationMutation();
    const [setActiveAudioAsset] = useSetActiveAudioAssetMutation();
    const [generateAudioAsset, { isLoading: generatingAudio }] =
      useGenerateAudioAssetMutation();
    const [regenerateAudioAsset, { isLoading: regeneratingAudio }] =
      useRegenerateAudioAssetMutation();

    const segments = useMemo(() => {
      if (!activeNarration) {
        return [];
      }

      if (draftSegmentsByNarrationId[activeNarration?.id]) {
        return draftSegmentsByNarrationId[activeNarration?.id];
      }

      const sourceSegments = activeNarration.narrationSegments ?? [];

      console.log('Active narration:', activeNarration);
      console.log('Source segments from narration:', sourceSegments);

      if (Array.isArray(sourceSegments) && sourceSegments.length > 0) {
        return normalizeSegments(toEditableSegments(sourceSegments));
      }

      const fallbackDuration = activeNarration.totalDuration ?? limit;

      if (fallbackDuration > 0 && !activeNarration.narrationSegments) {
        return [
          {
            startTime: 0,
            endTime: fallbackDuration,
            duration: fallbackDuration,
            narration: 'Fallback narration for existing audio asset',
            character: 'Narrator',
            source: 'manual' as const,
            targetWordCount: 0,
            minWords: 0,
            maxWords: 0,
          },
        ];
      }

      return [];
    }, [activeNarration, draftSegmentsByNarrationId, limit]);

    console.log(segments);

    const currentTime = activeNarration?.id
      ? (currentTimeByNarrationId[activeNarration?.id] ?? 0)
      : 0;

    const setCurrentTime = (time: number) => {
      if (!activeNarration?.id) {
        return;
      }

      setCurrentTimeByNarrationId((current) => ({
        ...current,
        [activeNarration?.id]: time,
      }));
    };

    const saveDraftSegments = (nextSegments: EditableNarrationSegment[]) => {
      if (!activeNarration?.id) {
        return;
      }

      setDraftSegmentsByNarrationId((current) => ({
        ...current,
        [activeNarration?.id]: nextSegments,
      }));
    };

    const updateSegment = (
      index: number,
      patch: Partial<EditableNarrationSegment>
    ) => {
      if (!activeNarration?.id || !activeNarration) {
        return;
      }

      const baseSegments = segments;
      const nextSegments = baseSegments.map((segment, segmentIndex) =>
        segmentIndex === index ? { ...segment, ...patch } : segment
      );

      if (patch.narration !== undefined) {
        nextSegments[index] = {
          ...nextSegments[index],
          duration: estimateDuration(nextSegments[index].narration),
        };
      }

      if (patch.startTime !== undefined || patch.endTime !== undefined) {
        const currentSegment = nextSegments[index];
        const startTime = patch.startTime ?? currentSegment.startTime;
        const endTime = patch.endTime ?? currentSegment.endTime;
        const normalizedStart = Math.max(0, startTime);
        const normalizedEnd = Math.max(
          normalizedStart + MIN_SEGMENT_DURATION,
          endTime
        );

        nextSegments[index] = {
          ...currentSegment,
          startTime: normalizedStart,
          endTime: normalizedEnd,
          duration: normalizedEnd - normalizedStart,
        };
      }

      saveDraftSegments(reflowSegments(nextSegments, index));
    };

    const totalDuration = Math.max(
      limit,
      segments[segments.length - 1]?.endTime ??
        activeNarration?.totalDuration ??
        0
    );

    const activeIndex = useMemo(() => {
      return segments.findIndex(
        (segment) =>
          currentTime >= segment.startTime && currentTime <= segment.endTime
      );
    }, [currentTime, segments]);

    const activeAudioUrl =
      activeAudioAsset?.url ?? activeNarration?.activeAudioAsset?.url;

    const handleGenerateAudio = async () => {
      if (!activeNarration?.id) {
        toast.error('Create a narration version first');
        return;
      }

      try {
        await generateAudioAsset({
          narrationId: activeNarration?.id,
          data: {
            voiceId: activeAudioAsset?.voiceId ?? 'default',
          },
        }).unwrap();
      } catch (error: unknown) {
        toast.error(getErrorMessage(error, 'Failed to generate audio'));
      }
    };

    const handleRegenerateAudio = async () => {
      if (!activeAudioAsset) {
        return;
      }

      try {
        await regenerateAudioAsset({
          audioAssetId: activeAudioAsset.id,
          data: {
            voiceId: activeAudioAsset.voiceId ?? undefined,
          },
        }).unwrap();
      } catch (error: unknown) {
        toast.error(getErrorMessage(error, 'Failed to regenerate audio'));
      }
    };

    const handleCreateNarration = async () => {
      try {
        await createEmptyNarration(storyId).unwrap();
        toast.success('Narration version created');
      } catch (error: unknown) {
        toast.error(getErrorMessage(error, 'Failed to create narration'));
      }
    };

    const handleGenerateNarration = async () => {
      try {
        await generateNarration(storyId).unwrap();
        toast.success('Narration generated');
      } catch (error: unknown) {
        toast.error(getErrorMessage(error, 'Failed to generate narration'));
      }
    };

    const handleAddManualSegment = () => {
      if (!activeNarration?.id) {
        return;
      }

      const lastSegment = segments[segments.length - 1];
      const startTime = lastSegment?.endTime ?? 0;
      const endTime = Math.min(limit || startTime + 10, startTime + 10);

      saveDraftSegments([
        ...segments,
        {
          startTime,
          endTime: endTime > startTime ? endTime : startTime + 1,
          duration: Math.max(1, endTime - startTime),
          narration: '',
          character: 'Narrator',
          source: 'manual',
          targetWordCount: 0,
          minWords: 0,
          maxWords: 0,
        },
      ]);
      setCurrentTime(startTime);
    };

    useImperativeHandle(ref, () => ({
      save: async () => {
        if (!activeNarration?.id) {
          return;
        }

        await updateSegments({
          storyId,
          narrationId: activeNarration?.id,
          data: { narrationSegments: toPersistedSegments(segments) },
        }).unwrap();
      },
      isReady: async () => {
        return Boolean(
          (activeAudioAsset || activeNarration?.activeAudioAsset) &&
          segments.length > 0 &&
          segments.every((segment) => segment.narration.trim())
        );
      },
    }));

    if (!activeNarration) {
      return (
        <div className="rounded-xl border border-dashed border-border bg-card p-6 space-y-3">
          <div>
            <h3 className="text-lg font-semibold">Narration</h3>
            <p className="text-sm text-muted-foreground">
              No narration version exists for this story yet.
            </p>
          </div>

          <button
            type="button"
            onClick={handleCreateNarration}
            disabled={creatingNarration}
            className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-accent disabled:opacity-60"
          >
            {creatingNarration ? 'Creating…' : 'Create narration version'}
          </button>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <AudioPlayer
          audioUrl={activeAudioUrl}
          currentTime={currentTime}
          setCurrentTime={setCurrentTime}
          onGenerate={handleGenerateAudio}
          onRegenerate={handleRegenerateAudio}
          onOpenSelector={() => setShowSelector(true)}
          canGenerate={!generatingAudio}
          canRegenerate={Boolean(activeAudioUrl) && !regeneratingAudio}
        />

        <TimelineBar
          segments={segments}
          totalDuration={totalDuration}
          currentTime={currentTime}
          onSeek={(time: number) => setCurrentTime(time)}
        />

        <div>
          <h2 className="text-lg font-semibold">Narration Segments</h2>
          <p className="text-sm text-muted-foreground">
            Edit narration segments and timing for the active narration version.
          </p>
        </div>

        {segments.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-card p-5 space-y-4">
            <div className="space-y-1">
              <h3 className="font-medium">No narration segments yet</h3>
              <p className="text-sm text-muted-foreground">
                Generate segments from the story or add the first segment
                manually.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleGenerateNarration}
                disabled={generatingNarration}
                className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-accent disabled:opacity-60"
              >
                {generatingNarration ? 'Generating…' : 'Generate narration'}
              </button>

              <button
                type="button"
                onClick={handleAddManualSegment}
                className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-accent"
              >
                Add manual segment
              </button>
            </div>
          </div>
        ) : null}

        <div className="grid gap-4 md:grid-cols-2">
          {segments.map((segment, index) => (
            <NarrationSegmentCard
              key={`${segment.character}-${index}`}
              segment={segment}
              isActive={index === activeIndex}
              onSelect={() => setCurrentTime(segment.startTime)}
              onNarrationChange={(text: string) =>
                updateSegment(index, {
                  narration: text,
                  source: 'manual',
                })
              }
              onStartChange={(value: number) =>
                updateSegment(index, { startTime: value })
              }
              onEndChange={(value: number) =>
                updateSegment(index, { endTime: value })
              }
            />
          ))}
        </div>

        <AudioSelectorModal
          open={showSelector}
          onClose={() => setShowSelector(false)}
          assets={audioAssets?.items ?? []}
          activeAudioId={
            activeAudioAsset?.id ?? activeNarration.activeAudioAsset?.id
          }
          onSelect={async (audioAssetId: string) => {
            try {
              if (!activeNarration?.id) {
                toast.error('No active narration selected');
                return;
              }

              await setActiveAudioAsset({
                narrationId: activeNarration?.id,
                data: { audioAssetId },
              }).unwrap();
              setShowSelector(false);
            } catch (error: unknown) {
              toast.error(getErrorMessage(error, 'Failed to select audio'));
            }
          }}
        />

        <NarrationAccordion
          narrations={narrations}
          onActivate={async (narrationIdToActivate: string) => {
            try {
              await switchActiveNarration(narrationIdToActivate).unwrap();
            } catch (error: unknown) {
              toast.error(
                getErrorMessage(error, 'Failed to activate narration')
              );
            }
          }}
        />
      </div>
    );
  }
);
