/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useFieldArray, useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router';
import { toast } from 'sonner';
import { ChevronDown, ChevronUp, Plus, Trash2 } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useListGlobalContextProfilesQuery } from '@/services/contextProfileApi';
import { useCreateProjectContextProfileMutation, useGetProjectByIdQuery } from '@/services/projectsApi';
import {
  CameraMotion,
  createProjectContextSchema,
  type CreateProjectContextInput,
  EnvironmentType,
  GenreType,
  MoodType,
  NarrativeScope,
  StyleType,
} from '@/validation/project.schema';

function formatEnumLabel(value: string): string {
  return value
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function CreateContext({ className, ...props }: React.ComponentProps<'div'>) {
  const navigate = useNavigate();
  const { projectId } = useParams<{ projectId: string }>();
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [contextMode, setContextMode] = useState<'new' | 'use-global'>('new');

  const [createContextProfile, { isLoading: isCreatingContext }] = useCreateProjectContextProfileMutation();
  const { data: globalContexts, isLoading: isLoadingContexts } = useListGlobalContextProfilesQuery();
  const globalContextItems = globalContexts?.items ?? [];
  const { data: project, isLoading: isLoadingProject } = useGetProjectByIdQuery(projectId!, {
    skip: !projectId,
  });

  const form = useForm<CreateProjectContextInput>({
    resolver: zodResolver(createProjectContextSchema),
    defaultValues: {
      mode: 'new',
      data: {
        name: '',
        genre: 'drama',
        mood: 'calm',
        style: 'cinematic',
        environment: {
          type: 'city',
          cameraMotion: 'static',
        },
      },
    } as CreateProjectContextInput,
  });

  const { fields: characterFields, append: appendCharacter, remove: removeCharacter } = useFieldArray({
    control: form.control,
    name: 'data.characters' as never,
  });

  const { fields: forbiddenFields, append: appendForbidden, remove: removeForbidden } = useFieldArray({
    control: form.control,
    name: 'data.forbiddenElements' as never,
  });

  const handleContextModeChange = (mode: 'new' | 'use-global') => {
    setContextMode(mode);
    if (mode === 'new') {
      form.setValue('mode', 'new');
      form.setValue(
        'data',
        {
          name: '',
          genre: 'drama',
          mood: 'calm',
          style: 'cinematic',
          environment: {
            type: 'city',
            cameraMotion: 'static',
          },
        },
        { shouldValidate: true }
      );
      return;
    }
    form.setValue('mode', 'use-global');
    form.setValue('globalContextId', '', { shouldValidate: true });
  };

  async function onSubmit(data: CreateProjectContextInput) {
    if (!projectId) {
      toast.error('Missing project ID');
      return;
    }

    try {
      await createContextProfile({
        projectId,
        data,
      }).unwrap();

      toast.success('Context profile created successfully');
      navigate(`/app/projects/${projectId}`);
    } catch (err) {
      toast.error('Failed to create context profile. ' + (err instanceof Error ? err.message : 'Unknown error'));
    }
  }

  if (!projectId) {
    return (
      <div className="container mx-auto py-8 px-4">
        <Card>
          <CardHeader>
            <CardTitle>Invalid Project</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">Project ID is required to create a project context.</p>
            <Button onClick={() => navigate('/app/projects')}>Back to Projects</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className={cn('container mx-auto py-6 px-4 max-w-4xl', className)} {...props}>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Create Project Context</h1>
        <p className="text-muted-foreground mt-2">
          Step 2 of 2: add context for project {isLoadingProject ? '...' : `"${project?.title}"`}.
        </p>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Context Profile</CardTitle>
            <FieldDescription>
              This context becomes the default context profile for the project.
            </FieldDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field>
                <FieldLabel>Context Mode</FieldLabel>
                <Select value={contextMode} onValueChange={(value) => handleContextModeChange(value as 'new' | 'use-global')}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select context mode" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">Create New Context</SelectItem>
                    <SelectItem value="use-global">Use Global Context</SelectItem>
                  </SelectContent>
                </Select>
              </Field>

              {contextMode === 'use-global' && (
                <Field>
                  <FieldLabel>Select Global Context</FieldLabel>
                  {isLoadingContexts ? (
                    <p className="text-sm text-muted-foreground">Loading contexts...</p>
                  ) : (
                    <Controller
                      name="globalContextId"
                      control={form.control}
                      render={({ field }) => (
                        <Select value={field.value as string} onValueChange={field.onChange}>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select a global context" />
                          </SelectTrigger>
                          <SelectContent>
                            {!globalContextItems.length ? (
                              <SelectItem value="none" disabled>
                                No global contexts available
                              </SelectItem>
                            ) : (
                              globalContextItems.map((context) => (
                                <SelectItem key={context.id} value={context.id}>
                                  {context.name}
                                </SelectItem>
                              ))
                            )}
                          </SelectContent>
                        </Select>
                      )}
                    />
                  )}
                  <FieldError>{(form.formState.errors as any)?.globalContextId?.message}</FieldError>
                </Field>
              )}

              {contextMode === 'new' && (
                <>
                  <Field>
                    <FieldLabel>Context Name</FieldLabel>
                    <Controller
                      name="data.name"
                      control={form.control}
                      render={({ field }) => <Input {...field} placeholder="Enter context name" />}
                    />
                    <FieldError>{(form.formState.errors as any)?.data?.name?.message}</FieldError>
                  </Field>

                  <Field>
                    <FieldLabel>Context Description</FieldLabel>
                    <Controller
                      name="data.description"
                      control={form.control}
                      render={({ field }) => (
                        <Textarea {...field} placeholder="Describe the context for your project" rows={2} />
                      )}
                    />
                    <FieldError>{(form.formState.errors as any)?.data?.description?.message}</FieldError>
                  </Field>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Field>
                      <FieldLabel>Genre</FieldLabel>
                      <Controller
                        name="data.genre"
                        control={form.control}
                        render={({ field }) => (
                          <Select value={field.value} onValueChange={field.onChange}>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Select genre" />
                            </SelectTrigger>
                            <SelectContent>
                              {GenreType.map((genre) => (
                                <SelectItem key={genre} value={genre}>
                                  {formatEnumLabel(genre)}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                      />
                      <FieldError>{(form.formState.errors as any)?.data?.genre?.message}</FieldError>
                    </Field>

                    <Field>
                      <FieldLabel>Mood</FieldLabel>
                      <Controller
                        name="data.mood"
                        control={form.control}
                        render={({ field }) => (
                          <Select value={field.value} onValueChange={field.onChange}>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Select mood" />
                            </SelectTrigger>
                            <SelectContent>
                              {MoodType.map((mood) => (
                                <SelectItem key={mood} value={mood}>
                                  {formatEnumLabel(mood)}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                      />
                      <FieldError>{(form.formState.errors as any)?.data?.mood?.message}</FieldError>
                    </Field>

                    <Field>
                      <FieldLabel>Style</FieldLabel>
                      <Controller
                        name="data.style"
                        control={form.control}
                        render={({ field }) => (
                          <Select value={field.value} onValueChange={field.onChange}>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Select style" />
                            </SelectTrigger>
                            <SelectContent>
                              {StyleType.map((style) => (
                                <SelectItem key={style} value={style}>
                                  {formatEnumLabel(style)}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                      />
                      <FieldError>{(form.formState.errors as any)?.data?.style?.message}</FieldError>
                    </Field>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Field>
                      <FieldLabel>Environment Type</FieldLabel>
                      <Controller
                        name="data.environment.type"
                        control={form.control}
                        render={({ field }) => (
                          <Select value={field.value} onValueChange={field.onChange}>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Select environment" />
                            </SelectTrigger>
                            <SelectContent>
                              {EnvironmentType.map((env) => (
                                <SelectItem key={env} value={env}>
                                  {formatEnumLabel(env)}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                      />
                      <FieldError>{(form.formState.errors as any)?.data?.environment?.type?.message}</FieldError>
                    </Field>

                    <Field>
                      <FieldLabel>Camera Motion</FieldLabel>
                      <Controller
                        name="data.environment.cameraMotion"
                        control={form.control}
                        render={({ field }) => (
                          <Select value={field.value} onValueChange={field.onChange}>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Select camera motion" />
                            </SelectTrigger>
                            <SelectContent>
                              {CameraMotion.map((motion) => (
                                <SelectItem key={motion} value={motion}>
                                  {formatEnumLabel(motion)}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                      />
                      <FieldError>{(form.formState.errors as any)?.data?.environment?.cameraMotion?.message}</FieldError>
                    </Field>
                  </div>

                  <Button
                    type="button"
                    variant="ghost"
                    className="w-full justify-between"
                    onClick={() => setShowAdvanced(!showAdvanced)}
                  >
                    Advanced Options
                    {showAdvanced ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </Button>

                  {showAdvanced && (
                    <div className="space-y-4 border-t pt-4">
                      <Field>
                        <FieldLabel>Narrative Scope</FieldLabel>
                        <Controller
                          name="data.narrativeScope"
                          control={form.control}
                          render={({ field }) => (
                            <Select value={field.value} onValueChange={field.onChange}>
                              <SelectTrigger className="w-full">
                                <SelectValue placeholder="Select narrative scope" />
                              </SelectTrigger>
                              <SelectContent>
                                {NarrativeScope.map((scope) => (
                                  <SelectItem key={scope} value={scope}>
                                    {formatEnumLabel(scope)}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          )}
                        />
                      </Field>

                      <Field>
                        <FieldLabel>Environment Description</FieldLabel>
                        <Controller
                          name="data.environment.description"
                          control={form.control}
                          render={({ field }) => (
                            <Textarea {...field} placeholder="Describe the environment in detail" rows={2} />
                          )}
                        />
                      </Field>

                      <Field>
                        <FieldLabel>World Rules</FieldLabel>
                        <Controller
                          name="data.worldRules"
                          control={form.control}
                          render={({ field }) => <Textarea {...field} placeholder="Define the rules of your world" rows={2} />}
                        />
                      </Field>

                      <Field>
                        <FieldLabel>Narrative Constraints</FieldLabel>
                        <Controller
                          name="data.narrativeConstraints"
                          control={form.control}
                          render={({ field }) => (
                            <Textarea {...field} placeholder="Define narrative constraints" rows={2} />
                          )}
                        />
                      </Field>

                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <FieldLabel>Characters</FieldLabel>
                          <Button type="button" variant="outline" size="sm" onClick={() => appendCharacter({ name: '', description: '' })}>
                            <Plus className="h-4 w-4 mr-1" /> Add Character
                          </Button>
                        </div>
                        {characterFields.map((field, index) => (
                          <div key={field.id} className="flex gap-2 items-start p-3 border rounded-md">
                            <div className="flex-1 space-y-2">
                              <Controller
                                name={`data.characters.${index}.name`}
                                control={form.control}
                                render={({ field }) => <Input {...field} placeholder="Character name" />}
                              />
                              <Controller
                                name={`data.characters.${index}.description`}
                                control={form.control}
                                render={({ field }) => <Input {...field} placeholder="Character description" />}
                              />
                            </div>
                            <Button type="button" variant="ghost" size="icon" onClick={() => removeCharacter(index)}>
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <FieldLabel>Forbidden Elements</FieldLabel>
                          <Button type="button" variant="outline" size="sm" onClick={() => appendForbidden({ label: '', severity: 'soft' })}>
                            <Plus className="h-4 w-4 mr-1" /> Add Element
                          </Button>
                        </div>
                        {forbiddenFields.map((field, index) => (
                          <div key={field.id} className="flex gap-2 items-center p-3 border rounded-md">
                            <Controller
                              name={`data.forbiddenElements.${index}.label`}
                              control={form.control}
                              render={({ field }) => <Input {...field} placeholder="Element label" className="flex-1" />}
                            />
                            <Controller
                              name={`data.forbiddenElements.${index}.severity`}
                              control={form.control}
                              render={({ field }) => (
                                <Select value={field.value} onValueChange={field.onChange}>
                                  <SelectTrigger className="w-24">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="soft">Soft</SelectItem>
                                    <SelectItem value="hard">Hard</SelectItem>
                                  </SelectContent>
                                </Select>
                              )}
                            />
                            <Button type="button" variant="ghost" size="icon" onClick={() => removeForbidden(index)}>
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </FieldGroup>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-4">
          <Button type="button" variant="outline" onClick={() => navigate(`/app/projects/${projectId}`)}>
            Back to Project
          </Button>
          <Button type="submit" disabled={isCreatingContext}>
            {isCreatingContext ? 'Creating...' : 'Create Context'}
          </Button>
        </div>
      </form>
    </div>
  );
}

export default CreateContext;
