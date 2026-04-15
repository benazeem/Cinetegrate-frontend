import { Link, useNavigate } from 'react-router';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Video, BookOpen, Settings } from 'lucide-react';
import EmptyState from '../shared/EmptyState';
import StatusBadge from '../shared/StatusBadge';
import Tag from '../shared/Tag';
import type { Story } from '@/services/storyApi';
import type { ContextProfile } from '@/services/contextProfileApi';
import type { GenerationCounts } from '@/services/projectsApi';

type OverviewProps = {
  projectId: string;
  stories: Story[];
  contexts: ContextProfile[];
  isLoadingStories: boolean;
  isLoadingContext: boolean;
  stats: GenerationCounts;
};

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <span className="text-xl font-semibold text-foreground">{value}</span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

function Overview({
  projectId,
  stories,
  contexts,
  isLoadingStories,
  isLoadingContext,
  stats,
}: OverviewProps) {
  const navigate = useNavigate();

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 rounded-lg border border-border bg-muted/30 p-4">
        <Stat label="Stories" value={stats.storiesGenerated} />
        <Stat label="Scenes" value={stats.scenesGenerated} />
        <Stat label="Assets" value={stats.sceneAssetsGenerated} />
        <Stat label="Audios" value={stats.audiosGenerated} />
        <Stat label="Videos" value={stats.videosGenerated} />
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-start justify-between gap-4">
            <div>
              <CardTitle className="text-lg">Recent Stories</CardTitle>
              <CardDescription>Latest stories in this project</CardDescription>
            </div>

            <div className="flex gap-2 shrink-0">
              <Button size="sm" disabled={true}   >
                <Link to={`/app/projects/${projectId}/videos/render`} className='flex items-center'>
                  <Video className="w-4 h-4 mr-1" />
                  Render
                </Link>
              </Button>
              <Button size="sm" variant="outline" asChild>
                <Link to={`/app/projects/${projectId}/stories/new`} className='flex items-center'>
                  <Plus className="w-4 h-4 mr-1" />
                  Flow
                </Link>
              </Button>
            </div>
          </CardHeader>

          <CardContent>
            {isLoadingStories && (
              <p className="text-sm text-muted-foreground">Loading stories…</p>
            )}

            {!isLoadingStories && stories.length === 0 && (
              <EmptyState
                icon={<BookOpen className="w-10 h-10" />}
                title="No stories yet"
                description="Create a video to generate your first story"
              />
            )}

            {!isLoadingStories && stories.length > 0 && (
              <div className="space-y-2">
                {stories.slice(0, 5).map((story) => (
                  <div
                    key={story.id}
                    onClick={() =>
                      navigate(
                        `/app/projects/${projectId}/stories/${story.id}`
                      )
                    }
                    className="flex items-center justify-between gap-3 p-3 rounded-md bg-card/50 hover:bg-card transition cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-foreground truncate">
                        {story.title}
                      </p>
                      <p className="text-xs text-muted-foreground line-clamp-1">
                        {story.description}
                      </p>
                    </div>

                    <StatusBadge status={story.status} />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-start justify-between">
            <div>
              <CardTitle className="text-lg">Context Profile</CardTitle>
              <CardDescription>AI generation configuration</CardDescription>
            </div>

            <Button size="sm" variant="outline" asChild>
              <Link to={`/app/projects/${projectId}/context/create`}>
                <Settings className="w-4 h-4 mr-1" />
                Configure
              </Link>
            </Button>
          </CardHeader>

          <CardContent>
            {isLoadingContext && (
              <p className="text-sm text-muted-foreground">Loading context…</p>
            )}

            {!isLoadingContext && contexts.length === 0 && (
              <EmptyState
                icon={<Settings className="w-10 h-10" />}
                title="No context profile"
                description="Add a context profile for better AI output"
              />
            )}

            {!isLoadingContext && contexts.length > 0 && (
              <div className="space-y-3">
                {contexts.slice(0, 3).map((ctx) => (
                  <div
                    key={ctx.id}
                    className="p-3 rounded-md bg-card/50 border border-border"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium text-foreground">{ctx.name}</p>
                      {ctx.isDefaultForProject && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-accent/20 text-accent">
                          Default
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Tag>{ctx.genre}</Tag>
                      <Tag>{ctx.mood}</Tag>
                      <Tag>{ctx.style}</Tag>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}

export default Overview;
