import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { CheckCircle2, RefreshCw, Sparkles, Upload, Video } from 'lucide-react';
import { toast } from 'sonner';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { STORY_INTENTS, STORY_PLATFORMS, type StoryIntent, type StoryPlatform } from '@/constants/story';
import { useListGlobalContextProfilesQuery } from '@/services/contextProfileApi';
import { useGetProjectByIdQuery } from '@/services/projectsApi';
import {
  useCreateStoryMutation,
  useGenerateStoryMutation,
  useGetStoryByIdQuery,
  useRegenerateStoryMutation,
  useSetStoryContextMutation,
  useWriteStoryContentMutation,
} from '@/services/storyApi';

type StepId = 'outline' | 'context' | 'story' | 'scenes' | 'narration' | 'audio' | 'timeline' | 'render';

const STEPS: { id: StepId; title: string }[] = [
  { id: 'outline', title: 'Outline' },
  { id: 'context', title: 'Context' },
  { id: 'story', title: 'Story' },
  { id: 'scenes', title: 'Scenes + Assets' },
  { id: 'narration', title: 'Narration' },
  { id: 'audio', title: 'Audio' },
  { id: 'timeline', title: 'Remotion Timeline' },
  { id: 'render', title: 'Render' },
];

interface SceneDraft {
  id: string;
  text: string;
  assetStatus: 'empty' | 'generating' | 'ready';
  assetVersion: number;
}

function fmt(value: string) {
  return value
    .split('-')
    .map((item) => item[0].toUpperCase() + item.slice(1))
    .join(' ');
}

function errMsg(error: unknown) {
  if (typeof error === 'object' && error !== null) {
    const value = error as { data?: { message?: string }; message?: string };
    return value.data?.message || value.message || 'Unknown error';
  }
  return 'Unknown error';
}

function splitCsv(value: string): string[] | undefined {
  const list = value.split(',').map((item) => item.trim()).filter(Boolean);
  return list.length ? list : undefined;
}

function makeSceneId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function createSceneText(seed: string, index: number) {
  const cleanSeed = seed.trim();
  const summary = cleanSeed.length > 120 ? `${cleanSeed.slice(0, 120)}...` : cleanSeed;
  return `Scene ${index + 1}: ${summary}`;
}

export default function CreateVideo() {
  const navigate = useNavigate();
  const { projectId } = useParams<{ projectId: string }>();
  const safeProjectId = projectId ?? '';

  const [step, setStep] = useState(0);
  const [storyId, setStoryId] = useState('');
  const [outline, setOutline] = useState({
    title: '',
    description: '',
    timeLimit: 45,
    platform: 'youtube' as StoryPlatform,
    intent: 'story' as StoryIntent,
  });
  const [contextMode, setContextMode] = useState<'project' | 'global'>('project');
  const [globalContextId, setGlobalContextId] = useState('');
  const [storyDraft, setStoryDraft] = useState({
    summary: '',
    content: '',
    keywords: '',
    tags: '',
    prompt: '',
  });
  const [sceneSeedPrompt, setSceneSeedPrompt] = useState('');
  const [scenes, setScenes] = useState<SceneDraft[]>([]);
  const [bulkGeneratingAssets, setBulkGeneratingAssets] = useState(false);
  const [narrationMode, setNarrationMode] = useState<'generate' | 'upload'>('generate');
  const [narrationText, setNarrationText] = useState('');
  const [audioMode, setAudioMode] = useState<'generate' | 'upload'>('generate');
  const [timelineResolution, setTimelineResolution] = useState('1080x1920');
  const [timelineFps, setTimelineFps] = useState(30);
  const [timelineNotes, setTimelineNotes] = useState('');
  const [renderQuality, setRenderQuality] = useState<'draft' | 'final'>('draft');
  const [lastRenderAt, setLastRenderAt] = useState('');

  const [generatedStoryOnce, setGeneratedStoryOnce] = useState(false);
  const [generatedNarrationOnce, setGeneratedNarrationOnce] = useState(false);
  const [generatedAudioOnce, setGeneratedAudioOnce] = useState(false);
  const [contextApplied, setContextApplied] = useState(false);

  const { data: project } = useGetProjectByIdQuery(safeProjectId, { skip: !safeProjectId });
  const { data: globals } = useListGlobalContextProfilesQuery();
  const globalContextItems = globals?.items ?? [];
  const { data: story, refetch: refetchStory } = useGetStoryByIdQuery(storyId, {
    skip: !storyId,
  });

  const [createStory, { isLoading: creatingStory }] = useCreateStoryMutation();
  const [setContext, { isLoading: settingContext }] = useSetStoryContextMutation();
  const [writeStory, { isLoading: writingStory }] = useWriteStoryContentMutation();
  const [generateStory, { isLoading: generatingStory }] = useGenerateStoryMutation();
  const [regenerateStory, { isLoading: regeneratingStory }] = useRegenerateStoryMutation();

  const storyHasContent = storyDraft.content.trim().length > 0 || generatedStoryOnce;

  useEffect(() => {
    if (!story) return;

    setStoryDraft((prev) => ({
      ...prev,
      summary: story.content?.summary ?? '',
      content: story.content?.body ?? '',
      keywords: story.content?.keywords?.join(', ') ?? '',
      tags: story.content?.tags?.join(', ') ?? '',
    }));

    if (story.content?.body?.trim()) {
      setGeneratedStoryOnce(true);
    }
  }, [story]);

  const done = useMemo(
    () => ({
      outline: Boolean(storyId),
      context: contextApplied,
      story: storyHasContent,
      scenes: scenes.length > 0 && scenes.every((scene) => scene.text.trim().length > 0),
      narration: narrationText.trim().length > 0 || narrationMode === 'upload',
      audio: audioMode === 'upload' || generatedAudioOnce,
      timeline:
        timelineNotes.trim().length > 0 || timelineResolution.trim().length > 0 || timelineFps > 0,
      render: Boolean(lastRenderAt),
    }),
    [
      audioMode,
      contextApplied,
      generatedAudioOnce,
      lastRenderAt,
      narrationMode,
      narrationText,
      scenes,
      storyHasContent,
      storyId,
      timelineFps,
      timelineNotes,
      timelineResolution,
    ]
  );

  if (!safeProjectId) {
    return (
      <div className="container mx-auto py-6 px-4">
        <Card>
          <CardHeader>
            <CardTitle>Project ID missing</CardTitle>
          </CardHeader>
        </Card>
      </div>
    );
  }

  async function createOutline() {
    if (!outline.title.trim() || !outline.description.trim()) {
      toast.error('Title and description are required.');
      return;
    }

    try {
      const res = await createStory({
        projectId: safeProjectId,
        data: {
          title: outline.title.trim(),
          description: outline.description.trim(),
          timeLimit: outline.timeLimit,
          platform: outline.platform,
          intent: outline.intent,
          status: 'active',
        },
      }).unwrap();

      setStoryId(res.id);
      setStep(1);
      toast.success('Outline created.');
    } catch (error) {
      toast.error(errMsg(error));
    }
  }

  async function applyContext() {
    if (!storyId) return;

    try {
      if (contextMode === 'project') {
        await setContext({ storyId, data: { mode: 'use-project' } }).unwrap();
      } else {
        if (!globalContextId) {
          toast.error('Select global context.');
          return;
        }
        await setContext({ storyId, data: { mode: 'use-global', globalContextId } }).unwrap();
      }
      setContextApplied(true);
      setStep(2);
      toast.success('Context applied.');
    } catch (error) {
      toast.error(errMsg(error));
    }
  }

  async function generateOrRegenerateStory() {
    if (!storyId) return;

    try {
      if (!storyHasContent) {
        await generateStory({ storyId }).unwrap();
        setGeneratedStoryOnce(true);
        toast.success('Story generated.');
      } else {
        const prompt = storyDraft.prompt.trim() || 'Improve pacing and clarity while keeping the same idea.';
        await regenerateStory({ storyId, data: { prompt } }).unwrap();
        setStoryDraft((prev) => ({ ...prev, prompt: '' }));
        toast.success('Story regenerated.');
      }
      await refetchStory();
    } catch (error) {
      toast.error(errMsg(error));
    }
  }

  async function saveStoryDraft() {
    if (!storyId) return;
    if (storyDraft.summary.length < 10 || storyDraft.content.length < 20) {
      toast.error('Summary/content too short.');
      return;
    }

    try {
      await writeStory({
        storyId,
        data: {
          summary: storyDraft.summary,
          content: storyDraft.content,
          keywords: splitCsv(storyDraft.keywords),
          tags: splitCsv(storyDraft.tags),
        },
      }).unwrap();
      await refetchStory();
      toast.success('Story saved.');
    } catch (error) {
      toast.error(errMsg(error));
    }
  }

  function createOneScene() {
    const seed = sceneSeedPrompt.trim() || storyDraft.content.trim() || outline.description.trim();
    if (!seed) {
      toast.error('Write story content or add a scene seed prompt first.');
      return;
    }

    setScenes((prev) => [
      ...prev,
      {
        id: makeSceneId(),
        text: createSceneText(seed, prev.length),
        assetStatus: 'empty',
        assetVersion: 0,
      },
    ]);

    setSceneSeedPrompt('');
    toast.success('Scene added.');
  }

  function createAllScenes() {
    const seed = sceneSeedPrompt.trim() || storyDraft.content.trim() || outline.description.trim();
    if (!seed) {
      toast.error('Write story content or add a scene seed prompt first.');
      return;
    }

    const generatedScenes: SceneDraft[] = Array.from({ length: 3 }, (_, index) => ({
      id: makeSceneId(),
      text: createSceneText(seed, index),
      assetStatus: 'empty',
      assetVersion: 0,
    }));

    setScenes(generatedScenes);
    setSceneSeedPrompt('');
    toast.success('All scenes created.');
  }

  function updateSceneText(sceneId: string, text: string) {
    setScenes((prev) => prev.map((scene) => (scene.id === sceneId ? { ...scene, text } : scene)));
  }

  function removeScene(sceneId: string) {
    setScenes((prev) => prev.filter((scene) => scene.id !== sceneId));
  }

  async function generateSceneAsset(sceneId: string, silent = false) {
    const scene = scenes.find((item) => item.id === sceneId);
    if (!scene || !scene.text.trim()) {
      toast.error('Scene text is required before generating an asset.');
      return;
    }

    setScenes((prev) =>
      prev.map((item) => (item.id === sceneId ? { ...item, assetStatus: 'generating' } : item))
    );

    await new Promise((resolve) => setTimeout(resolve, 450));

    setScenes((prev) =>
      prev.map((item) =>
        item.id === sceneId
          ? { ...item, assetStatus: 'ready', assetVersion: item.assetVersion + 1 }
          : item
      )
    );

    if (!silent) {
      toast.success('Scene asset generated.');
    }
  }

  async function generateAllSceneAssets() {
    if (scenes.length === 0) {
      toast.error('Create scenes first.');
      return;
    }

    setBulkGeneratingAssets(true);
    try {
      for (const scene of scenes) {
        await generateSceneAsset(scene.id, true);
      }
      toast.success('All scene assets generated.');
    } finally {
      setBulkGeneratingAssets(false);
    }
  }

  function generateNarration() {
    if (generatedNarrationOnce) {
      toast.error('Generate narration once only. Use regenerate.');
      return;
    }

    const seed = storyDraft.summary.trim() || outline.description.trim();
    if (!seed) {
      toast.error('Need summary first.');
      return;
    }

    setNarrationText(`Narration:\n${seed}`);
    setGeneratedNarrationOnce(true);
  }

  function regenNarration() {
    if (!narrationText.trim()) {
      toast.error('No narration to regenerate.');
      return;
    }

    setNarrationText((prev) => `${prev}\n\n[Regenerated narration variant]`);
  }

  function generateAudio() {
    if (generatedAudioOnce) {
      toast.error('Generate audio once only. Use regenerate.');
      return;
    }

    if (!narrationText.trim() && narrationMode !== 'upload') {
      toast.error('Need narration first.');
      return;
    }

    setGeneratedAudioOnce(true);
    toast.success('Audio generated.');
  }

  function regenAudio() {
    if (!generatedAudioOnce && audioMode !== 'upload') {
      toast.error('No audio to regenerate.');
      return;
    }

    toast.success('Audio regenerated.');
  }

  async function renderVideo() {
    if (scenes.length === 0 || scenes.some((scene) => !scene.text.trim())) {
      toast.error('Need scenes before render.');
      return;
    }

    if (!generatedAudioOnce && audioMode !== 'upload') {
      toast.error('Need audio before render.');
      return;
    }

    await new Promise((resolve) => setTimeout(resolve, 900));
    setLastRenderAt(new Date().toISOString());
    toast.success('Render started.');
  }

  const current = STEPS[step];
  const canNavigateForward = step < STEPS.length - 1 && !(step === 0 && !storyId);

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-3xl font-bold">Create Video</h1>
          <p className="text-muted-foreground">Project: "{project?.title ?? '...'}"</p>
        </div>
        <Button variant="outline" onClick={() => navigate(`/app/projects/${safeProjectId}`)}>
          Back
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-[260px_minmax(0,1fr)]">
        <Card className="h-fit">
          <CardContent className="p-3 space-y-3">
            <div className="rounded-lg border border-slate-700 p-3">
              <p className="text-xs text-slate-400">Active step</p>
              <p className="mt-1 text-sm font-medium">
                {step + 1}. {current.title}
              </p>
            </div>

            <div className="flex gap-2 lg:flex-col">
              {STEPS.map((item, index) => {
                const isActive = step === index;
                return (
                  <button
                    key={item.id}
                    type="button"
                    title={`${index + 1}. ${item.title}`}
                    onClick={() => {
                      if (index > 0 && !storyId) {
                        toast.error('Create outline first.');
                        return;
                      }
                      setStep(index);
                    }}
                    className={cn(
                      'flex items-center justify-center rounded border px-3 py-2',
                      isActive
                        ? 'border-sky-500 bg-sky-500/10 text-sky-100 justify-between'
                        : 'border-slate-700 text-slate-300 hover:border-slate-500'
                    )}
                  >
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-xs">
                      {index + 1}
                    </span>
                    {isActive && <span className="ml-3 flex-1 text-left text-sm">{item.title}</span>}
                    {isActive && done[item.id] && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              {step + 1}. {current.title}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-3">
            {current.id === 'outline' && (
              <>
                <Input
                  value={outline.title}
                  onChange={(event) => setOutline((prev) => ({ ...prev, title: event.target.value }))}
                  placeholder="Title"
                />
                <Textarea
                  rows={4}
                  value={outline.description}
                  onChange={(event) => setOutline((prev) => ({ ...prev, description: event.target.value }))}
                  placeholder="Outline description"
                />
                <div className="grid gap-2 md:grid-cols-3">
                  <Input
                    type="number"
                    value={outline.timeLimit}
                    onChange={(event) =>
                      setOutline((prev) => ({ ...prev, timeLimit: Number(event.target.value || 45) }))
                    }
                  />
                  <Select
                    value={outline.platform}
                    onValueChange={(value) =>
                      setOutline((prev) => ({ ...prev, platform: value as StoryPlatform }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {STORY_PLATFORMS.map((value) => (
                        <SelectItem key={value} value={value}>
                          {fmt(value)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select
                    value={outline.intent}
                    onValueChange={(value) =>
                      setOutline((prev) => ({ ...prev, intent: value as StoryIntent }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {STORY_INTENTS.map((value) => (
                        <SelectItem key={value} value={value}>
                          {fmt(value)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end">
                  <Button onClick={createOutline} disabled={creatingStory}>
                    {creatingStory ? 'Creating...' : 'Create Outline'}
                  </Button>
                </div>
              </>
            )}

            {current.id === 'context' && (
              <>
                <Select value={contextMode} onValueChange={(value) => setContextMode(value as 'project' | 'global')}>
                  <SelectTrigger className="md:w-60">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="project">Project Default</SelectItem>
                    <SelectItem value="global">Global Context</SelectItem>
                  </SelectContent>
                </Select>

                {contextMode === 'global' && (
                  <Select value={globalContextId} onValueChange={setGlobalContextId}>
                    <SelectTrigger className="md:w-96">
                      <SelectValue placeholder="Select global context" />
                    </SelectTrigger>
                    <SelectContent>
                      {globalContextItems.map((context) => (
                        <SelectItem key={context.id} value={context.id}>
                          {context.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}

                <div className="flex justify-end">
                  <Button onClick={applyContext} disabled={settingContext}>
                    {settingContext ? 'Applying...' : 'Apply Context'}
                  </Button>
                </div>
              </>
            )}

            {current.id === 'story' && (
              <>
                <Textarea
                  rows={3}
                  value={storyDraft.summary}
                  onChange={(event) => setStoryDraft((prev) => ({ ...prev, summary: event.target.value }))}
                  placeholder="Summary"
                />
                <Textarea
                  rows={8}
                  value={storyDraft.content}
                  onChange={(event) => setStoryDraft((prev) => ({ ...prev, content: event.target.value }))}
                  placeholder="Write or generate story"
                />
                <div className="grid gap-2 md:grid-cols-2">
                  <Input
                    value={storyDraft.keywords}
                    onChange={(event) => setStoryDraft((prev) => ({ ...prev, keywords: event.target.value }))}
                    placeholder="Keywords"
                  />
                  <Input
                    value={storyDraft.tags}
                    onChange={(event) => setStoryDraft((prev) => ({ ...prev, tags: event.target.value }))}
                    placeholder="Tags"
                  />
                </div>
                <Textarea
                  rows={2}
                  value={storyDraft.prompt}
                  onChange={(event) => setStoryDraft((prev) => ({ ...prev, prompt: event.target.value }))}
                  placeholder="Optional prompt for regeneration"
                />

                <div className="flex flex-wrap justify-end gap-2">
                  <Button
                    variant={storyHasContent ? 'secondary' : 'outline'}
                    onClick={generateOrRegenerateStory}
                    disabled={generatingStory || writingStory || regeneratingStory}
                  >
                    {storyHasContent ? (
                      <RefreshCw className="mr-2 h-4 w-4" />
                    ) : (
                      <Sparkles className="mr-2 h-4 w-4" />
                    )}
                    {storyHasContent ? 'Regenerate' : 'Generate'}
                  </Button>
                  <Button onClick={saveStoryDraft} disabled={generatingStory || writingStory || regeneratingStory}>
                    Save
                  </Button>
                </div>
              </>
            )}

            {current.id === 'scenes' && (
              <>
                <Textarea
                  rows={2}
                  value={sceneSeedPrompt}
                  onChange={(event) => setSceneSeedPrompt(event.target.value)}
                  placeholder="Optional scene seed prompt"
                />

                <div className="flex flex-wrap justify-end gap-2">
                  <Button variant="outline" onClick={createOneScene}>
                    Create One Scene
                  </Button>
                  <Button variant="secondary" onClick={createAllScenes}>
                    Bulk Create Scenes
                  </Button>
                  <Button onClick={generateAllSceneAssets} disabled={bulkGeneratingAssets || scenes.length === 0}>
                    {bulkGeneratingAssets ? 'Generating Assets...' : 'Generate All Scene Assets'}
                  </Button>
                </div>

                <div className="space-y-3">
                  {scenes.length === 0 && (
                    <div className="rounded-lg border border-dashed border-slate-700 p-6 text-sm text-slate-400">
                      No scenes yet. Create one scene or bulk create all scenes.
                    </div>
                  )}

                  {scenes.map((scene, index) => (
                    <div key={scene.id} className="rounded-lg border border-slate-700 p-3 space-y-3">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium">Scene {index + 1}</p>
                        <Button variant="ghost" size="sm" onClick={() => removeScene(scene.id)}>
                          Remove
                        </Button>
                      </div>

                      <Textarea
                        rows={4}
                        value={scene.text}
                        onChange={(event) => updateSceneText(scene.id, event.target.value)}
                        placeholder={`Scene ${index + 1} text`}
                      />

                      <div className="rounded-md border border-dashed border-slate-700 bg-slate-900/40 p-4 min-h-28 flex items-center justify-center">
                        {scene.assetStatus === 'ready' ? (
                          <p className="text-sm text-emerald-300">Asset v{scene.assetVersion} ready for scene {index + 1}</p>
                        ) : scene.assetStatus === 'generating' ? (
                          <p className="text-sm text-sky-300">Generating scene asset...</p>
                        ) : (
                          <p className="text-sm text-slate-400">Empty scene asset area</p>
                        )}
                      </div>

                      <div className="flex justify-end">
                        <Button
                          variant={scene.assetStatus === 'ready' ? 'secondary' : 'outline'}
                          onClick={() => generateSceneAsset(scene.id)}
                          disabled={scene.assetStatus === 'generating'}
                        >
                          {scene.assetStatus === 'ready' ? 'Regenerate Scene Asset' : 'Generate Scene Asset'}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {current.id === 'narration' && (
              <>
                <Select
                  value={narrationMode}
                  onValueChange={(value) => setNarrationMode(value as 'generate' | 'upload')}
                >
                  <SelectTrigger className="md:w-60">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="generate">Generate narration</SelectItem>
                    <SelectItem value="upload">Upload narration</SelectItem>
                  </SelectContent>
                </Select>

                {narrationMode === 'generate' ? (
                  <>
                    <Textarea
                      rows={7}
                      value={narrationText}
                      onChange={(event) => setNarrationText(event.target.value)}
                      placeholder="Narration"
                    />
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" onClick={generateNarration}>
                        <Sparkles className="mr-2 h-4 w-4" />
                        Generate Once
                      </Button>
                      <Button variant="secondary" onClick={regenNarration}>
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Regenerate
                      </Button>
                    </div>
                  </>
                ) : (
                  <label className="inline-flex cursor-pointer items-center gap-2 text-sm">
                    <Upload className="h-4 w-4" />
                    Upload narration script
                    <input type="file" className="hidden" accept=".txt,.md,.doc,.docx" />
                  </label>
                )}
              </>
            )}

            {current.id === 'audio' && (
              <>
                <Select value={audioMode} onValueChange={(value) => setAudioMode(value as 'generate' | 'upload')}>
                  <SelectTrigger className="md:w-60">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="generate">Generate audio</SelectItem>
                    <SelectItem value="upload">Upload audio</SelectItem>
                  </SelectContent>
                </Select>

                {audioMode === 'generate' ? (
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={generateAudio}>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Generate Once
                    </Button>
                    <Button variant="secondary" onClick={regenAudio}>
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Regenerate
                    </Button>
                  </div>
                ) : (
                  <label className="inline-flex cursor-pointer items-center gap-2 text-sm">
                    <Upload className="h-4 w-4" />
                    Upload audio
                    <input type="file" className="hidden" accept="audio/*" />
                  </label>
                )}
              </>
            )}

            {current.id === 'timeline' && (
              <>
                <div className="grid gap-2 md:grid-cols-2">
                  <Input
                    value={timelineResolution}
                    onChange={(event) => setTimelineResolution(event.target.value)}
                    placeholder="Resolution"
                  />
                  <Input
                    type="number"
                    value={timelineFps}
                    onChange={(event) => setTimelineFps(Number(event.target.value || 30))}
                    placeholder="FPS"
                  />
                </div>
                <Textarea
                  rows={6}
                  value={timelineNotes}
                  onChange={(event) => setTimelineNotes(event.target.value)}
                  placeholder="Remotion timeline notes and edits"
                />
              </>
            )}

            {current.id === 'render' && (
              <>
                <Select value={renderQuality} onValueChange={(value) => setRenderQuality(value as 'draft' | 'final')}>
                  <SelectTrigger className="md:w-60">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="final">Final</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex justify-end">
                  <Button onClick={renderVideo}>
                    <Video className="mr-2 h-4 w-4" />
                    Start Render
                  </Button>
                </div>
                {lastRenderAt && (
                  <p className="text-xs text-emerald-300">
                    Last render: {new Date(lastRenderAt).toLocaleString()}
                  </p>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-between border-t pt-3">
        <Button variant="outline" onClick={() => setStep((prev) => Math.max(0, prev - 1))} disabled={step === 0}>
          Previous
        </Button>
        <Button onClick={() => setStep((prev) => Math.min(STEPS.length - 1, prev + 1))} disabled={!canNavigateForward}>
          Next
        </Button>
      </div>
    </div>
  );
}
