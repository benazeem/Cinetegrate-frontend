import { useMemo, useState } from 'react';
import { Controller, useFieldArray, useForm } from 'react-hook-form';
import { PlusIcon, TrashIcon } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import type { ContextProfile } from '@/services/contextProfileApi';
import { useAddStoryContextMutation } from '@/services/storyApi';
import { useUpdateProjectContextProfileMutation } from '@/services/projectsApi';
import {
  CAMERA_MOTION_OPTIONS,
  ENVIRONMENT_TYPE_OPTIONS,
  GENRE_OPTIONS,
  MOOD_OPTIONS,
  NARRATIVE_SCOPE_OPTIONS,
  STYLE_OPTIONS,
} from './contextForm.options';
import {
  isEqualContextPayload,
  toContextFormValues,
  toEditablePayloadFromContext,
  type EditableContextPayload,
} from './contextPayload';
import type { ContextPickerMode } from './ChangeContextDialog';

type EditFormValues = {
  name: string;
  description: string;
  genre: string;
  mood: string;
  style: string;
  narrativeScope: string;
  environment: {
    type: string;
    cameraMotion: string;
    description: string;
  };
  worldRules: string;
  narrativeConstraints: string;
  characters: {
    name: string;
    description: string;
  }[];
  forbiddenElements: {
    label: string;
    severity: 'hard' | 'soft';
  }[];
};

interface EditContextDialogProps {
  open: boolean;
  onClose: () => void;
  context: ContextProfile;
  mode: ContextPickerMode;
  storyId?: string;
  projectId?: string;
}

const clean = (value?: string) => {
  const text = value?.trim();
  return text ? text : undefined;
};

const toPayloadFromForm = (values: EditFormValues): EditableContextPayload => {
  const payload: EditableContextPayload = {
    name: values.name.trim(),
    genre: values.genre,
    mood: values.mood,
    style: values.style,
    environment: {
      type: values.environment.type,
      cameraMotion: values.environment.cameraMotion,
    },
  };

  const description = clean(values.description);
  const narrativeScope = clean(values.narrativeScope);
  const environmentDescription = clean(values.environment.description);
  const worldRules = clean(values.worldRules);
  const narrativeConstraints = clean(values.narrativeConstraints);

  if (description) payload.description = description;
  if (narrativeScope) payload.narrativeScope = narrativeScope;
  if (environmentDescription) {
    payload.environment.description = environmentDescription;
  }
  if (worldRules) payload.worldRules = worldRules;
  if (narrativeConstraints) payload.narrativeConstraints = narrativeConstraints;

  const characters = values.characters
    .map((character) => ({
      name: character.name.trim(),
      description: clean(character.description),
    }))
    .filter((character) => character.name)
    .map((character) => ({
      name: character.name,
      ...(character.description ? { description: character.description } : {}),
    }));

  if (characters.length > 0) {
    payload.characters = characters;
  }

  const forbiddenElements = values.forbiddenElements
    .map((item) => ({
      label: item.label.trim(),
      severity: item.severity,
    }))
    .filter((item) => item.label);

  if (forbiddenElements.length > 0) {
    payload.forbiddenElements = forbiddenElements;
  }

  return payload;
};

export function EditContextDialog({
  open,
  onClose,
  context,
  mode,
  storyId,
  projectId,
}: EditContextDialogProps) {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [addStoryContext, { isLoading: isAddingStoryContext }] = useAddStoryContextMutation();
  const [updateProjectContext, { isLoading: isUpdatingProjectContext }] =
    useUpdateProjectContextProfileMutation();

  const isLoading = isAddingStoryContext || isUpdatingProjectContext;

  const basePayload = useMemo(
    () => toEditablePayloadFromContext(context),
    [context],
  );

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<EditFormValues>({
    defaultValues: toContextFormValues(context),
  });

  const { fields: characterFields, append: appendCharacter, remove: removeCharacter } =
    useFieldArray({
      control,
      name: 'characters',
    });

  const {
    fields: forbiddenElementFields,
    append: appendForbiddenElement,
    remove: removeForbiddenElement,
  } = useFieldArray({
    control,
    name: 'forbiddenElements',
  });

  const onSubmit = async (values: EditFormValues) => {
    setSubmitError(null);

    const nextPayload = toPayloadFromForm(values);

    // Avoid creating a new context version when nothing changed.
    if (isEqualContextPayload(basePayload, nextPayload)) {
      onClose();
      return;
    }

    try {
      if (mode === 'story') {
        if (!storyId) return;
        await addStoryContext({ storyId, context: nextPayload }).unwrap();
      } else {
        if (!projectId) return;
        await updateProjectContext({
          projectId,
          data: nextPayload,
        }).unwrap();
      }

      onClose();
    } catch {
      setSubmitError('Failed to update context. Please try again.');
    }
  };

  return (
    <Dialog open={open} onOpenChange={(value) => !value && onClose()}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Context</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 mt-2">
          <div className="space-y-1.5">
            <Label htmlFor="ctx-name">Name *</Label>
            <Input
              id="ctx-name"
              {...register('name', { required: true })}
              placeholder="Context name"
              className={errors.name ? 'border-destructive' : ''}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="ctx-desc">Description</Label>
            <Textarea
              id="ctx-desc"
              {...register('description')}
              placeholder="Brief description"
              rows={2}
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <Label>Genre *</Label>
              <Controller
                control={control}
                name="genre"
                rules={{ required: true }}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Genre" />
                    </SelectTrigger>
                    <SelectContent>
                      {GENRE_OPTIONS.map((item) => (
                        <SelectItem key={item} value={item}>
                          {item}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            <div className="space-y-1.5">
              <Label>Mood *</Label>
              <Controller
                control={control}
                name="mood"
                rules={{ required: true }}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Mood" />
                    </SelectTrigger>
                    <SelectContent>
                      {MOOD_OPTIONS.map((item) => (
                        <SelectItem key={item} value={item}>
                          {item}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            <div className="space-y-1.5">
              <Label>Style *</Label>
              <Controller
                control={control}
                name="style"
                rules={{ required: true }}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Style" />
                    </SelectTrigger>
                    <SelectContent>
                      {STYLE_OPTIONS.map((item) => (
                        <SelectItem key={item} value={item}>
                          {item}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Narrative Scope</Label>
            <Controller
              control={control}
              name="narrativeScope"
              render={({ field }) => (
                <Select value={field.value || ''} onValueChange={field.onChange}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Select scope" />
                  </SelectTrigger>
                  <SelectContent>
                    {NARRATIVE_SCOPE_OPTIONS.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          <Separator />

          <div className="space-y-3">
            <p className="text-sm font-medium">Environment</p>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Type *</Label>
                <Controller
                  control={control}
                  name="environment.type"
                  rules={{ required: true }}
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Environment type" />
                      </SelectTrigger>
                      <SelectContent>
                        {ENVIRONMENT_TYPE_OPTIONS.map((item) => (
                          <SelectItem key={item} value={item}>
                            {item}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              <div className="space-y-1.5">
                <Label>Camera Motion *</Label>
                <Controller
                  control={control}
                  name="environment.cameraMotion"
                  rules={{ required: true }}
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Camera motion" />
                      </SelectTrigger>
                      <SelectContent>
                        {CAMERA_MOTION_OPTIONS.map((item) => (
                          <SelectItem key={item} value={item}>
                            {item}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Environment Description</Label>
              <Input
                {...register('environment.description')}
                placeholder="Optional environment details"
              />
            </div>
          </div>

          <Separator />

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>World Rules</Label>
              <Textarea
                {...register('worldRules')}
                placeholder="Rules of this world..."
                rows={3}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Narrative Constraints</Label>
              <Textarea
                {...register('narrativeConstraints')}
                placeholder="What to avoid..."
                rows={3}
              />
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium">Characters</p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => appendCharacter({ name: '', description: '' })}
              >
                <PlusIcon className="size-3.5 mr-1" />
                Add
              </Button>
            </div>

            {characterFields.map((field, index) => (
              <div key={field.id} className="flex gap-2 items-start">
                <Input
                  {...register(`characters.${index}.name`, { required: true })}
                  placeholder="Name"
                  className="flex-1"
                />
                <Input
                  {...register(`characters.${index}.description`)}
                  placeholder="Description (optional)"
                  className="flex-2"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeCharacter(index)}
                >
                  <TrashIcon className="size-4" />
                </Button>
              </div>
            ))}
          </div>

          <Separator />

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium">Forbidden Elements</p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => appendForbiddenElement({ label: '', severity: 'soft' })}
              >
                <PlusIcon className="size-3.5 mr-1" />
                Add
              </Button>
            </div>

            {forbiddenElementFields.map((field, index) => (
              <div key={field.id} className="flex gap-2 items-start">
                <Input
                  {...register(`forbiddenElements.${index}.label`, { required: true })}
                  placeholder="Element"
                  className="flex-1"
                />
                <Controller
                  control={control}
                  name={`forbiddenElements.${index}.severity`}
                  render={({ field: itemField }) => (
                    <Select value={itemField.value} onValueChange={itemField.onChange}>
                      <SelectTrigger className="w-24">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="soft">soft</SelectItem>
                        <SelectItem value="hard">hard</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeForbiddenElement(index)}
                >
                  <TrashIcon className="size-4" />
                </Button>
              </div>
            ))}
          </div>

          {submitError ? <p className="text-sm text-destructive">{submitError}</p> : null}

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Saving...' : 'Save Context'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
