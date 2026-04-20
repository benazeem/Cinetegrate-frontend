import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  useCreateStoryMutation,
} from '@/services/storyApi';
import type { CreateStoryPayload } from '@/types/story.types';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';

export default function CreateStory() {
  const navigate = useNavigate();
  const { projectId } = useParams<{ projectId: string }>();

  const [outline, setOutline] = useState<CreateStoryPayload>({
    title: '',
    description: '',
    timeLimit: 45,
    platform: 'youtube',
    intent: 'story',
    status: 'draft',
  });

  const [createStory, { isLoading }] = useCreateStoryMutation();

  async function handleCreate() {
    if (!outline.title || !outline.description) return;

    const res = await createStory({
      projectId: projectId!,
      data: outline,
    }).unwrap();

    navigate(`/app/projects/${projectId}/stories/${res.id}`);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create Story</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Input
          placeholder="Title"
          value={outline.title}
          onChange={(e) => setOutline({ ...outline, title: e.target.value })}
        />
        <Textarea
          placeholder="Description"
          value={outline.description}
          onChange={(e) =>
            setOutline({ ...outline, description: e.target.value })
          }
        />
        <Button onClick={handleCreate} disabled={isLoading}>
          Create
        </Button>
      </CardContent>
    </Card>
  );
}
