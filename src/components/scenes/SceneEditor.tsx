import {
  useUpdateSceneMutation,
  useRegenerateSceneMutation,
  useGenerateAllScenesMutation,
  useUpdateSceneDurationMutation,
} from '@/services/scenesApi';

import { SceneAssetsEditor } from '@/components/story-pipeline/SceneAssetsEditor';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function SceneEditor({ scene }: any) {
  const [updateScene] = useUpdateSceneMutation();
  const [generateScene] = useGenerateAllScenesMutation();
  const [regenerateScene] = useRegenerateSceneMutation();
  const [updateDuration] = useUpdateSceneDurationMutation();

  return (
    <div className="space-y-6 max-w-4xl">
      <header>
        <h2 className="text-xl font-semibold">
          {scene.title || `Scene ${scene.position + 1}`}
        </h2>
      </header>

      {/* Description */}
      <div>
        <Label className="text-sm font-medium">Description</Label>
        <Textarea
          defaultValue={scene.description}
          className="w-full min-h-[100px] border rounded p-2"
          onBlur={(e) =>
            updateScene({
              storyId: scene.storyId,
              sceneId: scene.id,
              data: { description: e.target.value },
            })
          }
        />
      </div>

      {/* Prompts */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm">Image Prompt</label>
          <Textarea
            defaultValue={scene.imagePrompt}
            className="w-full min-h-20 border rounded p-2"
            onBlur={(e) =>
              updateScene({
                storyId: scene.storyId,
                sceneId: scene.id,
                data: { imagePrompt: e.target.value },
              })
            }
          />
        </div>

        <div>
          <label className="text-sm">Video Prompt</label>
          <Textarea
            defaultValue={scene.videoPrompt}
            className="w-full min-h-20 border rounded p-2"
            onBlur={(e) =>
              updateScene({
                storyId: scene.storyId,
                sceneId: scene.id,
                data: { videoPrompt: e.target.value },
              })
            }
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <label className="text-sm">Duration (sec)</label>
        <Input
          type="number"
          defaultValue={scene.duration}
          className="w-24 border rounded px-2 py-1"
          onBlur={(e) =>
            updateDuration({
              storyId: scene.storyId,
              sceneId: scene.id,
              data: { duration: Number(e.target.value) },
            })
          }
        />
      </div>

      <div className="flex gap-3">
        <Button
          onClick={() =>
            generateScene({ storyId: scene.storyId, data: { total: 1 } })
          }
          className="px-4 py-2 bg-cyan-600 rounded text-white"
        >
          Generate Scene
        </Button>

        <Button
          onClick={() =>
            regenerateScene({
              storyId: scene.storyId,
              sceneId: scene.id,
            })
          }
          className="px-4 py-2 border rounded"
        >
          Regenerate
        </Button>
      </div>

      <SceneAssetsEditor sceneId={scene.id} />
    </div>
  );
}
