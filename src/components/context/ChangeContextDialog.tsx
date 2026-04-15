import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  useListContextProfilesQuery,
  useListGlobalContextProfilesQuery,
  useListStoryContextProfilesQuery,
} from '@/services/contextProfileApi';
import { useSetStoryContextMutation, useAddStoryContextMutation } from '@/services/storyApi';
import { useUpdateProjectContextProfileMutation } from '@/services/projectsApi';
import { ContextOptionCard } from './ContextOptionCard';
import { toEditablePayloadFromContext } from './contextPayload';

export type ContextPickerMode = 'story' | 'project';

interface ChangeContextDialogProps {
  open: boolean;
  onClose: () => void;
  mode: ContextPickerMode;
  projectId?: string;
  storyId?: string;
  currentContextId?: string;
}

export function ChangeContextDialog({
  open,
  onClose,
  mode,
  projectId,
  storyId,
  currentContextId,
}: ChangeContextDialogProps) {
  const { data: globalData } = useListGlobalContextProfilesQuery(undefined, {
    skip: !open,
  });
  const { data: projectData } = useListContextProfilesQuery(
    { projectId: projectId! },
    { skip: !open || !projectId },
  );
  const { data: storyContextData } = useListStoryContextProfilesQuery(
    { storyId: storyId! },
    { skip: !open || !storyId || mode !== 'story' },
  );

  const [setStoryContext, { isLoading: isSettingStoryContext }] = useSetStoryContextMutation();
  const [addStoryContext, { isLoading: isAddingStoryContext }] = useAddStoryContextMutation();
  const [updateProjectContext, { isLoading: isUpdatingProjectContext }] =
    useUpdateProjectContextProfileMutation();

  const isLoading =
    isSettingStoryContext || isAddingStoryContext || isUpdatingProjectContext;

  const projectContexts = projectData?.items ?? [];
  const globalContexts = globalData?.items ?? [];
  const storyContexts = storyContextData?.items ?? [];

  const parentProjectContexts = projectContexts.filter((ctx) => ctx.isDefaultForProject);

  const applyProjectContext = async (contextId: string) => {
    const selected = projectContexts.find((ctx) => ctx.id === contextId);
    if (!selected || !projectId) return;

    if (mode === 'story') {
      if (!storyId) return;

      if (selected.isDefaultForProject) {
        await setStoryContext({
          storyId,
          data: { mode: 'use-project' },
        }).unwrap();
        onClose();
        return;
      }

      await addStoryContext({
        storyId,
        context: toEditablePayloadFromContext(selected),
      }).unwrap();
      onClose();
      return;
    }

    await updateProjectContext({
      projectId,
      data: toEditablePayloadFromContext(selected),
    }).unwrap();
    onClose();
  };

  const applyGlobalContext = async (contextId: string) => {
    if (mode === 'story') {
      if (!storyId) return;

      await setStoryContext({
        storyId,
        data: { mode: 'use-global', globalContextId: contextId },
      }).unwrap();
      onClose();
      return;
    }

    if (!projectId) return;

    const selectedGlobal = globalContexts.find((ctx) => ctx.id === contextId);
    if (!selectedGlobal) return;
    await updateProjectContext({
      projectId,
      data: toEditablePayloadFromContext(selectedGlobal),
    }).unwrap();
    onClose();
  };

  const canUseProjectTab = Boolean(projectId);
  const canUseStoryTab = mode === 'story' && Boolean(storyId);
  const defaultTab = canUseStoryTab ? 'story' : canUseProjectTab ? 'project' : 'global';

  return (
    <Dialog open={open} onOpenChange={(value) => !value && onClose()}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Change Context</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue={defaultTab}>
          <TabsList>
            {canUseStoryTab ? <TabsTrigger value="story">Story</TabsTrigger> : null}
            {canUseProjectTab ? <TabsTrigger value="project">Project</TabsTrigger> : null}
            <TabsTrigger value="global">Global</TabsTrigger>
          </TabsList>

          {canUseStoryTab ? (
            <TabsContent value="story" className="space-y-2 mt-4">
              {storyContexts.length > 0 ? (
                storyContexts.map((ctx) => (
                  <ContextOptionCard
                    key={ctx.id}
                    context={ctx}
                    isCurrent={ctx.id === currentContextId}
                    buttonLabel="Use in Story"
                    onUse={() => applyProjectContext(ctx.id)}
                    isLoading={isLoading}
                  />
                ))
              ) : (
                <p className="text-sm text-muted-foreground">
                  No previous story contexts found.
                </p>
              )}
            </TabsContent>
          ) : null}

          {canUseProjectTab ? (
            <TabsContent value="project" className="space-y-2 mt-4">
              {parentProjectContexts.length > 0 ? (
                parentProjectContexts.map((ctx) => (
                  <ContextOptionCard
                    key={ctx.id}
                    context={ctx}
                    isCurrent={ctx.id === currentContextId}
                    buttonLabel={mode === 'story' ? 'Use Project' : 'Set Default'}
                    onUse={() => applyProjectContext(ctx.id)}
                    isLoading={isLoading}
                  />
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No project contexts found.</p>
              )}
            </TabsContent>
          ) : null}

          <TabsContent value="global" className="space-y-2 mt-4">
            {globalContexts.length > 0 ? (
              globalContexts.map((ctx) => (
                <ContextOptionCard
                  key={ctx.id}
                  context={ctx}
                  isCurrent={ctx.id === currentContextId}
                  onUse={() => applyGlobalContext(ctx.id)}
                  buttonLabel={mode === 'story' ? 'Use in Story' : 'Set Default'}
                  isLoading={isLoading}
                />
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No global contexts available.</p>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
