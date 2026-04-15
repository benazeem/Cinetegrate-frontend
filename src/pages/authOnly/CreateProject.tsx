import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { useNavigate } from 'react-router';

import { cn } from '@/lib/utils';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

import { createProjectSchema, type CreateProjectInput } from '@/validation/project.schema';
import { useCreateProjectMutation } from '@/services/projectsApi';

export function CreateProject({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  const navigate = useNavigate();
  const [createProject, { isLoading }] = useCreateProjectMutation();

  const form = useForm<CreateProjectInput>({
    resolver: zodResolver(createProjectSchema),
    defaultValues: {
      title: '',
      description: '',
      status: 'draft',
      visibility: 'private',
    },
  });

  async function onSubmit(data: CreateProjectInput) {
    try {
      const project = await createProject(data).unwrap();
      toast.success('Project created. Continue with context setup.');
      navigate(`/app/projects/${project.id}/context/create`);
    } catch (err) {
      toast.error('Failed to create project. ' + (err instanceof Error ? err.message : 'Unknown error'));
    }
  }

  return (
    <div className={cn('container mx-auto py-6 px-4 max-w-4xl', className)} {...props}>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Create New Project</h1>
        <p className="text-muted-foreground mt-2">
          Step 1 of 2: create the project. Context will be added in the next step.
        </p>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Project Details</CardTitle>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field>
                <FieldLabel>Title</FieldLabel>
                <Controller
                  name="title"
                  control={form.control}
                  render={({ field }) => <Input {...field} placeholder="Enter project title" />}
                />
                <FieldError>{form.formState.errors.title?.message}</FieldError>
              </Field>

              <Field>
                <FieldLabel>Description</FieldLabel>
                <Controller
                  name="description"
                  control={form.control}
                  render={({ field }) => <Textarea {...field} placeholder="Enter project description" rows={3} />}
                />
                <FieldError>{form.formState.errors.description?.message}</FieldError>
              </Field>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               

                <Field>
                  <FieldLabel>Visibility</FieldLabel>
                  <Controller
                    name="visibility"
                    control={form.control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select visibility" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="private">Private</SelectItem>
                          <SelectItem value="public">Public</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  <FieldError>{form.formState.errors.visibility?.message}</FieldError>
                </Field>
              </div>
            </FieldGroup>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-4">
          <Button type="button" variant="outline" onClick={() => navigate('/app/projects')}>
            Cancel
          </Button>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? 'Creating...' : 'Create Project & Continue'}
          </Button>
        </div>
      </form>
    </div>
  );
}

export default CreateProject;
