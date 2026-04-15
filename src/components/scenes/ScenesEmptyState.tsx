import { useCreateSceneMutation } from '@/services/scenesApi';
import { Plus } from 'lucide-react';

interface ScenesEmptyStateProps {
  storyId: string;
  onScenesCreated: () => void;
}

export function ScenesEmptyState({
  storyId,
  onScenesCreated,
}: ScenesEmptyStateProps) {
  const [createScene, { isLoading }] = useCreateSceneMutation();

  const handleAddScene = async () => {
    try {
      await createScene({
        storyId,
        data: {
          title: 'New Scene',
          description: 'Describe what happens in this scene.',
          imagePrompt: 'Describe the visual style for this scene.',
        },
      }).unwrap();
      onScenesCreated();
    } catch (error) {
      console.error('Failed to add scene:', error);
    }
  };

  return (
    <div className="h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-xl w-full text-center">
          <div className="text-6xl mb-4">🎬</div>
          <h2 className="text-2xl font-bold mb-2">No Scenes Yet</h2>
          <p className="text-slate-400 mb-2">
            Use AI to generate scenes or upload a JSON file.
          </p>
          <p className="text-xs text-slate-500 mb-8">
            Tip: Start with 5 scenes, then refine with extra prompts.
          </p>

          <div className="flex flex-col gap-4 items-center justify-center">
            <button
              onClick={handleAddScene}
              disabled={isLoading}
              className="flex items-center gap-2 px-6 py-3 rounded-lg border border-dashed border-slate-600 hover:border-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed text-slate-300 hover:text-cyan-400 font-medium transition-colors"
            >
              <Plus size={18} />
              Add Scene
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
