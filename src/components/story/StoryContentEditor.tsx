import { forwardRef, useImperativeHandle, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';

import {
  useGenerateStoryMutation,
  useRegenerateStoryMutation,
  useWriteStoryContentMutation,
} from '@/services/storyApi';

import type { Story } from '@/types/story.types';
import type { StoryContent } from '@/types/story.types';
import { Info, RefreshCw, WandSparkles } from 'lucide-react';
import { toast } from 'sonner';

interface Props {
  story: Story;
}

function normalizeList(values?: string[]) {
  return (values ?? []).map((value) => value.trim()).filter(Boolean);
}

function isSameStoryContent(a: StoryContent, b: StoryContent) {
  const aKeywords = normalizeList(a.keywords);
  const bKeywords = normalizeList(b.keywords);
  const aTags = normalizeList(a.tags);
  const bTags = normalizeList(b.tags);

  return (
    (a.summary ?? '').trim() === (b.summary ?? '').trim() &&
    (a.body ?? '').trim() === (b.body ?? '').trim() &&
    aKeywords.length === bKeywords.length &&
    aKeywords.every((value, index) => value === bKeywords[index]) &&
    aTags.length === bTags.length &&
    aTags.every((value, index) => value === bTags[index])
  );
}

function toContent(story: Story): StoryContent {
  return {
    summary: story.content?.summary ?? '',
    body: story.content?.body ?? '',
    keywords: story.content?.keywords ?? [],
    tags: story.content?.tags ?? [],
  };
}

const StoryContentEditor = forwardRef(({ story }: Props, ref) => {
  const [draft, setDraft] = useState<StoryContent>(() => toContent(story));
  const [prompt, setPrompt] = useState<string>('');

  const currentStoryContent = toContent(story);
  const updatedDraftContent = draft;

  const [generateStory, { isLoading: generating }] = useGenerateStoryMutation();

  const [regenerateStory, { isLoading: regenerating }] =
    useRegenerateStoryMutation();

  const [writeStory] = useWriteStoryContentMutation();

  const hasBody = Boolean(draft.body?.trim());
  const hasDraftChanges = !isSameStoryContent(
    currentStoryContent,
    updatedDraftContent
  );

  const applyReturnedStory = (updatedStory?: Story) => {
    if (!updatedStory) return;
    setDraft(toContent(updatedStory));
  };

  const update = <K extends keyof StoryContent>(
    key: K,
    value: StoryContent[K]
  ) => {
    setDraft((d) => ({ ...d, [key]: value }));
  };

  const isReady = async () => {
    if (!(draft.body ?? '').trim()) return false;
    return true;
  };

  const save = async () => {
    if (!isReady()) {
      toast.error('Generate or Write story content before saving');
      return;
    }
    if (!hasDraftChanges) {
      return;
    }

    await writeStory({
      storyId: story.id,
      data: {
        content: draft.body ?? '',
        summary: draft.summary ?? '',
        keywords: draft.keywords,
        tags: draft.tags,
      },
    }).unwrap();
  };

  useImperativeHandle(ref, () => ({
    save,
    isReady,
  }));

  const generate = async () => {
    try {
      const res = await generateStory({
        storyId: story.id,
      }).unwrap();
      applyReturnedStory(res);
    } catch (err: unknown) {
      const message =
        err && typeof err === 'object' && 'data' in err
          ? (err as { data?: { message?: string } }).data?.message
          : undefined;
      toast.error(message ?? 'Failed to generate story');
    }
  };

  const regenerate = async () => {
    try {
      const res = await regenerateStory({
        storyId: story.id,
        data: { prompt: prompt ?? '' },
      }).unwrap();
      applyReturnedStory(res);
    } catch (err: unknown) {
      const message =
        err && typeof err === 'object' && 'data' in err
          ? (err as { data?: { message?: string } }).data?.message
          : undefined;
      toast.error(message ?? 'Failed to regenerate story');
    }
  };

  const showInfo = () => {
    toast.info('Scenes will be generated strictly from this story body.');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mt-3">
        <header>
          <h3 className="text-lg font-semibold">Story Content</h3>
          <p className="text-sm text-muted-foreground">
            Write the full story that will drive scene generation.
          </p>
        </header>

        <div className="space-x-2 relative">
          <Button onClick={() => showInfo()} variant="outline">
            <Info />
          </Button>

          {!hasBody && (
            <Button disabled={generating} onClick={generate}>
              {generating ? (
                <WandSparkles size={16} className="text-gray-400" />
              ) : (
                <WandSparkles size={16} />
              )}
            </Button>
          )}
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium">Summary</label>
        <Textarea
          rows={3}
          value={draft.summary}
          onChange={(e) => update('summary', e.target.value)}
          placeholder="Short summary of the story…"
        />
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium">Story body</label>
        <Textarea
          rows={12}
          value={draft.body}
          onChange={(e) => update('body', e.target.value)}
          placeholder="Full story text used to generate scenes…"
        />
      </div>

      {hasBody && (
        <div className="space-y-2">
          <label className="text-sm font-medium">Regenerate</label>
          <div className="flex items-center justify-between">
            {' '}
            <Input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Story regeneration prompt…"
            />
            <Button
              variant="outline"
              disabled={regenerating || !prompt?.trim()}
              onClick={regenerate}
            >
              {regenerating ? (
                <RefreshCw size={16} className="text-gray-400" />
              ) : (
                <RefreshCw size={16} />
              )}
            </Button>
          </div>
        </div>
      )}

      <div className="space-y-1">
        <label className="text-sm font-medium">Keywords</label>
        <Input
          value={draft.keywords?.join(', ') ?? ''}
          onChange={(e) =>
            update(
              'keywords',
              e.target.value
                .split(',')
                .map((k) => k.trim())
                .filter(Boolean)
            )
          }
          placeholder="comma, separated, keywords"
        />
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium">Tags</label>
        <Input
          value={draft.tags?.join(', ') ?? ''}
          onChange={(e) =>
            update(
              'tags',
              e.target.value
                .split(',')
                .map((t) => t.trim())
                .filter(Boolean)
            )
          }
          placeholder="comma, separated, tags"
        />
      </div>

      <div className="flex gap-2 flex-wrap"></div>
    </div>
  );
});

export default StoryContentEditor;
