import { forwardRef, useImperativeHandle, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useGetContextProfileQuery } from '@/services/contextProfileApi';
import { ChangeContextDialog } from '@/components/context/ChangeContextDialog';
import {
  EditContextDialog,
} from '@/components/context/EditContextDialog';
import type { ContextPickerMode } from '@/components/context/ChangeContextDialog';
import type { ContextCharacter } from '@/types/context.types';

interface ContextStepProps {
  contextId?: string;
  mode?: ContextPickerMode;
  storyId?: string;
  projectId?: string;
}

const ContextStep = forwardRef(({ contextId, mode = 'story', storyId, projectId }: ContextStepProps, ref) => {
  const [changeOpen, setChangeOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  const context = useGetContextProfileQuery(contextId!, {
    skip: !contextId,
  }).data;

  const canChangeContext = mode === 'story' ? Boolean(storyId) : Boolean(projectId);
  const canEditContext = mode === 'story'
    ? Boolean(storyId && context)
    : Boolean(projectId && context);

  useImperativeHandle(ref, () => ({
    save: async () => {
      // No save action needed for context step since changes are made through dialogs
    },
    isReady: async () => {
      // Context step is considered ready as long as a context is selected
      return true;
    }, 
  }));

  if (!context) {
    return (
      <>
        <Card>
          <CardHeader>
            <CardTitle>Context</CardTitle>
            <CardDescription>
              Select a context profile that will guide script generation.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => setChangeOpen(true)} disabled={!canChangeContext}>
              Select Context
            </Button>
          </CardContent>
        </Card>

        {canChangeContext ? (
          <ChangeContextDialog
            open={changeOpen}
            onClose={() => setChangeOpen(false)}
            mode={mode}
            storyId={storyId}
            projectId={projectId}
            currentContextId={contextId}
          />
        ) : null}
      </>
    );
  }

  return (
    <>
      <Card className="w-full mt-4 mb-4">
        <CardHeader>
          <CardTitle>{context.name}</CardTitle>
          <CardDescription>
            This context influences how the script will be generated.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{context.genre}</Badge>
            <Badge variant="secondary">{context.mood}</Badge>
            <Badge variant="secondary">{context.style}</Badge>
            <Badge variant="secondary">{context.environment.type}</Badge>
          </div>

          {context.description && (
            <p className="text-sm text-muted-foreground">{context.description}</p>
          )}

          {context.worldRules && (
            <div>
              <h4 className="text-sm font-medium mb-1">World Rules</h4>
              <p className="text-sm text-muted-foreground">{context.worldRules}</p>
            </div>
          )}

          {context.characters?.length ? (
            <div>
              <h4 className="text-sm font-medium mb-2">Characters</h4>
              <div className="space-y-2">
                {context.characters.slice(0, 3).map((char: ContextCharacter) => (
                  <div key={char.name} className="text-sm border rounded px-3 py-2">
                    <div className="font-medium">{char.name}</div>
                    {char.description && (
                      <div className="text-muted-foreground text-xs">{char.description}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div className="flex gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => setChangeOpen(true)}
              disabled={!canChangeContext}
            >
              Change Context
            </Button>
            <Button
              variant="secondary"
              onClick={() => setEditOpen(true)}
              disabled={!canEditContext}
            >
              Edit Context
            </Button>
          </div>
        </CardContent>
      </Card>

      {canChangeContext ? (
        <>
          <ChangeContextDialog
            open={changeOpen}
            onClose={() => setChangeOpen(false)}
            mode={mode}
            storyId={storyId}
            projectId={projectId}
            currentContextId={contextId}
          />
          {editOpen && canEditContext ? (
            <EditContextDialog
              key={contextId}
              open={editOpen}
              onClose={() => setEditOpen(false)}
              mode={mode}
              storyId={storyId}
              projectId={projectId}
              context={context}
            />
          ) : null}
        </>
      ) : null}
    </>
  );
});

export default ContextStep;