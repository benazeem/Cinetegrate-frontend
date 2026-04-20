import { useState } from 'react';
import { X } from 'lucide-react';
import { SceneStatusBadge } from './SceneStatusBadge';
import { SceneAssetsEditor } from '../story-pipeline/SceneAssetsEditor';
import {
  useUpdateSceneMutation,
  useRegenerateSceneMutation,
  useUpdateSceneDurationMutation,
} from '@/services/scenesApi';
import { Textarea } from '../ui/textarea';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import type { Scene } from '@/types/scene.types';

interface SceneDetailModalProps {
  scene: Scene;
  storyId: string;
  onClose: () => void;
  onUpdate: () => void;
}

type Tab = 'content' | 'assets' | 'settings' | 'history';

export function SceneDetailModal({
  scene,
  storyId,
  onClose,
  onUpdate,
}: SceneDetailModalProps) {
  const [activeTab, setActiveTab] = useState<Tab>('content');
  const [isEditing, setIsEditing] = useState(false);

  const [updateScene, { isLoading: isUpdating }] = useUpdateSceneMutation();
  const [regenerateScene, { isLoading: isRegenerating }] =
    useRegenerateSceneMutation();
  const [updateDuration] = useUpdateSceneDurationMutation();

  // Local form state
  const [formData, setFormData] = useState<{
    title: string;
    description: string;
    imagePrompt: string;
    videoPrompt: string | null;
    duration: number;
  }>({
    title: scene.title || `Scene ${scene.order + 1}`,
    description: scene.description,
    imagePrompt: scene.imagePrompt,
    videoPrompt: scene.videoPrompt ?? null,
    duration: scene.duration || 0,
  });

  const handleFieldChange = (
    field: keyof typeof formData,
    value: string | number | null
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    try {
      await updateScene({
        storyId,
        sceneId: scene.id,
        data: {
          title: formData.title,
          description: formData.description,
          imagePrompt: formData.imagePrompt,
          videoPrompt: formData.videoPrompt,
        },
      }).unwrap();

      if (formData.duration !== scene.duration) {
        await updateDuration({
          storyId,
          sceneId: scene.id,
          data: { duration: formData.duration },
        }).unwrap();
      }

      setIsEditing(false);
      onUpdate();
    } catch (error) {
      console.error('Failed to save scene:', error);
    }
  };

  const handleRegenerate = async () => {
    try {
      await regenerateScene({
        storyId,
        sceneId: scene.id,
        data: {},
      }).unwrap();
      onUpdate();
    } catch (error) {
      console.error('Failed to regenerate scene:', error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-500 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between bg-slate-800/50 border-b border-slate-700 px-6 py-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2">
              <div className="inline-flex items-center justify-center h-7 w-7 rounded-full bg-cyan-600 text-white text-xs font-bold shrink-0">
                {scene.order}
              </div>

              {isEditing ? (
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleFieldChange('title', e.target.value)}
                  className="text-lg font-bold text-slate-100 bg-slate-700/50 border border-slate-600 rounded px-3 py-1 flex-1"
                  placeholder="Scene title"
                />
              ) : (
                <h2 className="text-lg font-bold text-slate-100">
                  {formData.title}
                </h2>
              )}
            </div>

            <p className="text-xs text-slate-400">
              Duration:{' '}
              <span className="text-cyan-400 font-semibold">
                {formData.duration}s
              </span>
              {' • '}
              <SceneStatusBadge status={scene.imageStatus} />
            </p>
          </div>

          <button
            onClick={onClose}
            title="Close"
            className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-slate-400 hover:text-slate-200"
          >
            <X size={20} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-700 bg-slate-800/30 px-6 whitespace-nowrap overflow-x-auto">
          {(['content', 'assets', 'settings', 'history'] as const).map(
            (tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`
                px-4 py-3 text-sm font-medium border-b-2 transition-colors
                ${
                  activeTab === tab
                    ? 'border-cyan-500 text-cyan-400'
                    : 'border-transparent text-slate-400 hover:text-slate-300'
                }
              `}
              >
                {tab === 'content' && '📝 Content'}
                {tab === 'assets' && '🖼 Assets'}
                {tab === 'settings' && '⚙ Settings'}
                {tab === 'history' && '📋 History'}
              </button>
            )
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'content' && (
            <ContentTab
              formData={formData}
              isEditing={isEditing}
              scene={scene}
              onFieldChange={handleFieldChange}
            />
          )}

          {activeTab === 'assets' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-100 mb-4">
                Scene Assets
              </h3>
              <SceneAssetsEditor sceneId={scene.id} />
            </div>
          )}

          {activeTab === 'settings' && (
            <SettingsTab
              formData={formData}
              isEditing={isEditing}
              scene={scene}
              onFieldChange={handleFieldChange}
            />
          )}

          {activeTab === 'history' && (
            <div className="text-slate-400 text-sm">
              <p>Version history coming soon...</p>
            </div>
          )}
        </div>

        {/* Footer with Actions */}
        <div className="border-t border-slate-700 bg-slate-800/50 px-6 py-4 flex items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            Last updated: {new Date(scene.updatedAt).toLocaleString()}
          </p>

          <div className="flex gap-2">
            {activeTab === 'content' && (
              <>
                {isEditing ? (
                  <>
                    <Button
                      onClick={() => setIsEditing(false)}
                      variant="outline"
                      className="text-slate-300 border-slate-600 hover:bg-slate-700"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleSave}
                      disabled={isUpdating}
                      className="bg-cyan-600 hover:bg-cyan-700 text-white"
                    >
                      {isUpdating ? 'Saving...' : 'Save Changes'}
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      onClick={() => setIsEditing(true)}
                      variant="outline"
                      className="text-slate-300 border-slate-600 hover:bg-slate-700"
                    >
                      Edit
                    </Button>
                    <Button
                      onClick={handleRegenerate}
                      disabled={isRegenerating}
                      className="bg-cyan-600 hover:bg-cyan-700 text-white"
                    >
                      {isRegenerating ? 'Regenerating...' : 'Regenerate Scene'}
                    </Button>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Content Tab
function ContentTab({
  formData,
  isEditing,
  scene,
  onFieldChange,
}: {
  formData: {
    title: string;
    description: string;
    imagePrompt: string;
    videoPrompt: string | null;
    duration: number;
  };
  isEditing: boolean;
  scene: Scene;
  onFieldChange: (
    field: keyof typeof formData,
    value: string | number | null
  ) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h4 className="text-sm font-medium text-slate-300 mb-3">
          Scene Preview
        </h4>
        <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-slate-800 border border-slate-700 flex items-center justify-center">
          {scene.activeAsset?.url ? (
            <img
              src={scene.activeAsset?.url}
              alt={formData.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-center text-slate-400">
              <p className="text-sm">No image generated yet</p>
            </div>
          )}

          {scene.imageStatus === 'generating' && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <div className="flex flex-col items-center gap-2">
                <div className="animate-spin rounded-full h-8 w-8 border-2 border-cyan-500 border-t-transparent" />
                <p className="text-sm text-cyan-300">Generating image...</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Scene Description
        </label>
        {isEditing ? (
          <Textarea
            value={formData.description}
            onChange={(e) => onFieldChange('description', e.target.value)}
            className="w-full min-h-24 bg-slate-700/50 border-slate-600 text-slate-100"
            placeholder="What happens in this scene?"
          />
        ) : (
          <p className="text-sm text-slate-400 leading-relaxed">
            {formData.description}
          </p>
        )}
        <p className="mt-1 text-xs text-slate-500">
          Describe what the viewer will see and hear in this scene.
        </p>
      </div>

      {/* Prompts */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Image Prompt
          </label>
          {isEditing ? (
            <Textarea
              value={formData.imagePrompt}
              onChange={(e) => onFieldChange('imagePrompt', e.target.value)}
              className="w-full min-h-20 bg-slate-700/50 border-slate-600 text-slate-100"
              placeholder="Describe the visual style..."
            />
          ) : (
            <p className="text-sm text-slate-400">{formData.imagePrompt}</p>
          )}
          <p className="mt-1 text-xs text-slate-500">
            Used to generate the key frame.
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Video Prompt (Optional)
          </label>
          {isEditing ? (
            <Textarea
              value={formData.videoPrompt || ''}
              onChange={(e) => onFieldChange('videoPrompt', e.target.value)}
              className="w-full min-h-20 bg-slate-700/50 border-slate-600 text-slate-100"
              placeholder="Describe movement/animation..."
            />
          ) : (
            <p className="text-sm text-slate-400">
              {formData.videoPrompt || '—'}
            </p>
          )}
          <p className="mt-1 text-xs text-slate-500">
            For video motion effects.
          </p>
        </div>
      </div>

      {/* AI Version Info */}
      <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700">
        <p className="text-xs font-medium text-slate-400 mb-1">
          AI Generation Details
        </p>
        <div className="space-y-1 text-xs text-slate-500">
          <p>
            Role:{' '}
            <span className="text-slate-400 capitalize">
              {scene.narrativeRole}
            </span>
          </p>
          <p>
            Author:{' '}
            <span className="text-slate-400 capitalize">
              {scene.authorType}
            </span>
          </p>
          <p>
            Generated:{' '}
            <span className="text-slate-400">
              {new Date(scene.createdAt).toLocaleString()}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

// Settings Tab
function SettingsTab({
  formData,
  isEditing,
  scene,
  onFieldChange,
}: {
  formData: {
    title: string;
    description: string;
    imagePrompt: string;
    videoPrompt: string | null;
    duration: number;
  };
  isEditing: boolean;
  scene: Scene;
  onFieldChange: (field: keyof typeof formData, value: string | number) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-3">
          Duration (seconds)
        </label>
        {isEditing ? (
          <Input
            type="number"
            min="1"
            max="30"
            value={formData.duration}
            onChange={(e) =>
              onFieldChange('duration', parseInt(e.target.value))
            }
            className="w-24 bg-slate-700/50 border-slate-600 text-slate-100"
          />
        ) : (
          <p className="text-lg font-semibold text-cyan-400">
            {formData.duration}s
          </p>
        )}
        <p className="mt-1 text-xs text-slate-500">
          The duration this scene will play in the final video.
        </p>
      </div>

      <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700 space-y-3">
        <h4 className="font-medium text-slate-300 text-sm">
          Scene Configuration
        </h4>
        <div className="space-y-2 text-xs text-slate-400">
          <p className="flex justify-between">
            <span>Scene order:</span>
            <span className="text-slate-300">Position {scene.order + 1}</span>
          </p>
          <p className="flex justify-between">
            <span>Scene ID:</span>
            <code className="text-slate-500 font-mono text-[10px]">
              {scene.id?.substring(0, 8)}...
            </code>
          </p>
        </div>
      </div>
    </div>
  );
}
