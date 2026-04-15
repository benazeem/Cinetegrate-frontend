import { forwardRef, useImperativeHandle, useState } from 'react';
import { useUpdateStoryMutation } from '@/services/storyApi';
import type { Story } from '@/types/story.types';
import {
  STORY_INTENTS,
  STORY_PLATFORMS,
  type StoryIntent,
  type StoryPlatform,
} from '@/constants/story';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { toast } from 'sonner';
import type { SaveRef } from '@/pages/authOnly/SingleStory';

interface StoryEditorProps {
  story: Story;
}                    

const StoryEditor = forwardRef<SaveRef, StoryEditorProps>(({ story }, ref) => {
  const [updateStory] = useUpdateStoryMutation();

  const [form, setForm] = useState(() => ({
    title: story.title,
    description: story.description ?? '',
    timeLimit: story.timeLimit ?? 10,
    intent: story.intent,
    platform: story.platform,
    status: story.status,
  }));

  const isReady = async () => {
    if (!form.title.trim()) return false;
    if (!form.description.trim()) return false;
    if (!form.intent) return false;
    if (!form.platform) return false;

    return true;
  };

  const onSave = async () => {
    if (!(await isReady())) {
      toast.error('Fix required fields');
      return;
    }
    if (
      form.timeLimit === story.timeLimit &&
      form.intent === story.intent &&
      form.platform === story.platform &&
      form.description === (story.description ?? '') &&
      form.title === story.title &&
      form.status === 'active'
    ) {
      return;
    } 
    try {
      await updateStory({
        storyId: story.id,
        data: form,
      }).unwrap();
      toast.success('Story updated successfully');
    } catch (error: unknown) {
      toast.error('Failed to update story');
      console.error(
        error instanceof Error ? error.message : 'An unknown error occurred'
      );
    }
  };

  useImperativeHandle(ref, () => ({
    save: onSave,
    isReady,
  }));

  return (
    <div className="space-y-6 pt-4">
      <header>
        <h2 className="text-xl font-semibold">Story Outline</h2>
        <p className="text-sm text-muted-foreground">
          Set the outline and direction before writing full story content.
        </p>
      </header>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <Input
            className="w-full border rounded px-3 py-2"
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <Textarea
            className="w-full border rounded px-3 py-2 min-h-[120px]"
            value={form.description}
            onChange={(e) =>
              setForm((f) => ({ ...f, description: e.target.value }))
            }
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Intent</label>
            <Select
              value={form.intent}
              onValueChange={(value) =>
                setForm((f) => ({ ...f, intent: value as StoryIntent }))
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Intent" />
              </SelectTrigger>
              <SelectContent>
                {STORY_INTENTS.map((intent) => (
                  <SelectItem key={intent} value={intent}>
                    {intent.charAt(0).toUpperCase() + intent.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Platform</label>
            <Select
              value={form.platform}
              onValueChange={(value) =>
                setForm((f) => ({ ...f, platform: value as StoryPlatform }))
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Platform" />
              </SelectTrigger>
              <SelectContent>
                {STORY_PLATFORMS.map((platform) => (
                  <SelectItem key={platform} value={platform}>
                    {platform.charAt(0).toUpperCase() + platform.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            Time Limit (sec)
          </label>
          <Select
            value={String(form.timeLimit)}
            onValueChange={(value) =>
              setForm((f) => ({ ...f, timeLimit: Number(value) }))
            }
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select time limit" />
            </SelectTrigger>

            <SelectContent>
              {Array.from({ length: 59 }, (_, i) => 10 + i * 5).map((sec) => (
                <SelectItem key={sec} value={String(sec)}>
                  {sec} sec
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
});

export default StoryEditor;
