import { useState, useMemo, forwardRef, useImperativeHandle } from 'react';
import {
  useGenerateAllScenesMutation,
  useGetStoryScenesQuery,
  useRegenerateAllScenesMutation,
  // useRegenerateSceneMutation,
  useUploadScenesFileMutation,
} from '@/services/scenesApi';
import { useGetStoryByIdQuery } from '@/services/storyApi';
import { SceneTimelineCard } from './SceneTimelineCard';
import { SceneDetailModal } from './SceneDetailModal';
import { ScenesEmptyState } from './ScenesEmptyState';
import type { SanitizedScene } from '@/types/scene.types';
import { Plus, RefreshCw } from 'lucide-react';
import { Button } from '../ui/button';
import { toast } from 'sonner';
import ScenesHeader from './ScenesHeader';
import { Input } from '../ui/input';
import type { SaveRef } from '@/pages/authOnly/SingleStory';

interface ScenesContainerProps {
  storyId: string;
}

const ScenesContainer = forwardRef<SaveRef, ScenesContainerProps>(
  ({ storyId }, ref) => {
    // scenes is now Scene[] directly (transformResponse unwraps the envelope)
    const { data: scenes, refetch: refetchScenes } =
      useGetStoryScenesQuery(storyId);
    const { data: story } = useGetStoryByIdQuery(storyId);
    const [selectedSceneId, setSelectedSceneId] = useState<string | null>(null);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [extraPrompt, setExtraPrompt] = useState('');
    const [numScenes, setNumScenes] = useState(5);
    const [generateScenes, { isLoading: generatingScenes }] =
      useGenerateAllScenesMutation();

    const [regenerateAllScenes, { isLoading: regeneratingAllScenes }] =
      useRegenerateAllScenesMutation();

    // const [regenerateScene] = useRegenerateSceneMutation();
    const [uploadScenesFile] = useUploadScenesFileMutation();

    const selectedScene = useMemo(
      () =>
        scenes?.find?.((s: SanitizedScene) => s.id === selectedSceneId) ??
        null,
      [scenes, selectedSceneId]
    );

    const totalDuration = useMemo(
      () =>
        scenes?.reduce?.(
          (sum: number, scene: SanitizedScene) => sum + (scene.duration || 0),
          0
        ) || 0,
      [scenes]
    );

    const sceneStats = useMemo(() => {
      if (!scenes)
        return { draft: 0, ready: 0, generating: 0, failed: 0, total: 0 };

      return {
        draft: scenes.filter?.(
          (s: SanitizedScene) => !s.activeAsset && s.status === 'not-generated'
        ).length,
        ready: scenes.filter?.(
          (s: SanitizedScene) => s.activeAsset?.url && s.status === 'ready'
        ).length,
        generating: scenes.filter?.(
          (s: SanitizedScene) =>
            s.status === 'generating' || s.activeAsset?.status === 'generating'
        ).length,
        failed: scenes.filter?.(
          (s: SanitizedScene) => s.status === 'error'
        ).length,
        total: scenes.length,
      };
    }, [scenes]);

    const handleRegenerateAll = async () => {
      if (!scenes || scenes.length === 0) {
        toast.error('No scenes to regenerate');
        return;
      }

      try {
        await regenerateAllScenes({
          storyId,
          data: {
            extraPrompt: extraPrompt.trim() || undefined,
          },
        }).unwrap();
        setExtraPrompt('');
        await refetchScenes();
      } catch (error: any) {
        toast.error(error.data?.message || 'Failed to regenerate scenes');
      }
    };

    const handleGenerateScenes = async () => {
      try {
        const total = Math.max(1, Math.min(20, numScenes || 5));
        await generateScenes({
          storyId,
          data: { total },
        }).unwrap();

        await refetchScenes();
      } catch (error) {
        console.error('Failed to generate scenes:', error);
      }
    };

    const handleUploadJSON = (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) {
        toast.error('No file selected');
        return;
      }

      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const formData = new FormData();
          formData.append(
            'file',
            new Blob([e.target?.result as string], {
              type: 'application/json',
            })
          );
          await uploadScenesFile({
            storyId,
            file: formData,
          });
          toast.success('Scenes uploaded successfully');
          await refetchScenes();
        } catch (error: any) {
          toast.error(error.data.message || 'Failed to upload scenes');
        }
      };
      reader.readAsText(file);
    };

    const handleAddScene = (
      position: 'before' | 'after' | 'between',
      index?: number
    ) => {
      // TODO: Implement manual scene addition
      console.log('Add scene:', position, index);
    };

    const isReady = async () => {
      if (sceneStats.ready / sceneStats.total < 1) {
        return false;
      }

      return true;
    };

    useImperativeHandle(ref, () => ({
      save: async () => {
        if (!(await isReady())) {
          toast.error('All scenes must be ready before proceeding');
          return;
        }
      },
      isReady,
    }));

    return (
      <div className=" flex flex-col">
        <ScenesHeader
          story={story!}
          sceneStats={sceneStats}
          numScenes={numScenes}
          setNumScenes={setNumScenes}
          generatingScenes={generatingScenes}
          handleGenerateScenes={handleGenerateScenes}
          handleUploadJSON={handleUploadJSON}
          totalDuration={totalDuration}
        />

        {!scenes || scenes.length === 0 ? (
          <ScenesEmptyState
            storyId={storyId}
            onScenesCreated={() => refetchScenes()}
          />
        ) : null}

        {
          <>
            <div className="flex flex-1 overflow-hidden z-50">
              <div className="w-full  border-r border-bordder ">
                <div className="p-4 space-y-2 ">
                  <div className="flex gap-4 items-center overflow-y-auto py-2 px-1">
                    <Button
                      onClick={() => handleAddScene('before', 0)}
                      className=" py-2 flex items-center justify-center gap-1 rounded-lg border border-dashed border-border bg-background/20 hover:bg-background text-xs font-medium transition-colors group"
                      title="Add Scene at Beginning"
                    >
                      <Plus
                        size={14}
                        className="group-hover:rotate-90 text-primary transition-transform"
                      />
                    </Button>

                    {scenes &&
                      scenes.map(
                        (scene: SanitizedScene, index: number) => (
                          <div
                            key={scene.id}
                            className="flex gap-4 items-center "
                          >
                            <SceneTimelineCard
                              scene={scene}
                              isSelected={selectedSceneId === scene.id}
                              onSelect={() => {
                                setSelectedSceneId(scene.id);
                                setShowDetailModal(true);
                              }}
                              order={scene.order}
                              index={index}
                            />

                            <Button
                              onClick={() => handleAddScene('after', index)}
                              className=" py-2 flex items-center justify-center gap-1 rounded-lg border border-dashed border-border bg-background/20 hover:bg-background text-xs font-medium transition-colors group"
                              title="Insert Scene"
                            >
                              <Plus
                                size={12}
                                className="group-hover:rotate-90 text-primary transition-transform"
                              />
                            </Button>
                          </div>
                        )
                      )}
                  </div>
                </div>
                <div className="flex items-center gap-2 p-2 border-t border-slate-800">
                  <Input
                    placeholder="Extra context for regeneration..."
                    value={extraPrompt}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setExtraPrompt(e.target.value)
                    }
                    className="min-w-xs px-3 py-2 border-border rounded-lg text-sm  focus:outline-none focus:border-cyan-500"
                  />

                  <Button
                    title="Regenerate"
                    onClick={handleRegenerateAll}
                    disabled={
                      !scenes ||
                      scenes.length === 0 ||
                      regeneratingAllScenes ||
                      extraPrompt.trim() === ''
                    }
                    className="disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <RefreshCw
                      size={16}
                      className={regeneratingAllScenes ? 'animate-spin' : ''}
                    />
                  </Button>
                </div>
              </div>
            </div>

            {showDetailModal && selectedScene && (
              <SceneDetailModal
                scene={selectedScene}
                storyId={storyId}
                onClose={() => setShowDetailModal(false)}
                onUpdate={() => refetchScenes()}
              />
            )}
          </>
        }
      </div>
    );
  }
);

export default ScenesContainer;
