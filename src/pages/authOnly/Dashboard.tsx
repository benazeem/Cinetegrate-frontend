import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import {
  ArrowRight,
  Film,
  Sparkles,
  Clock,
  Play,
  FolderOpen,
  BarChart3,
} from 'lucide-react';

interface Project {
  id: string;
  title: string;
  status: 'draft' | 'rendering' | 'completed';
  durationSeconds: number;
  updatedAt: string;
}

const recentProjectsMock: Project[] = [
  {
    id: 'proj_1',
    title: 'Neon City Whale',
    status: 'completed',
    durationSeconds: 45,
    updatedAt: '2025-12-02T09:42:00.000Z',
  },
  {
    id: 'proj_2',
    title: 'Midnight Tunnel Chase',
    status: 'draft',
    durationSeconds: 30,
    updatedAt: '2025-12-01T18:15:00.000Z',
  },
  {
    id: 'proj_3',
    title: 'Rain on the Spaceport Roof',
    status: 'rendering',
    durationSeconds: 60,
    updatedAt: '2025-12-01T14:03:00.000Z',
  },
];

function formatDate(iso: string) {
  return new Date(iso).toLocaleString();
}

function formatStatus(status: Project['status']) {
  if (status === 'completed') return 'Completed';
  if (status === 'rendering') return 'Rendering…';
  return 'Draft';
}

function statusBadgeClasses(status: Project['status']) {
  if (status === 'completed')
    return 'bg-emerald-500/10 text-emerald-300 border-emerald-400/40';
  if (status === 'rendering')
    return 'bg-sky-500/10 text-sky-300 border-sky-400/40';
  return 'bg-slate-500/10 text-slate-200 border-slate-400/40';
}

export function Dashboard() {
  // later you can fetch this from backend:
  const projects = recentProjectsMock;

  const totalVideos = projects.length;
  const completedCount = projects.filter(
    (p) => p.status === 'completed'
  ).length;
  const totalDuration = projects.reduce((sum, p) => sum + p.durationSeconds, 0);

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
            Turn ideas into cinematic shorts in minutes.
          </h1>
          <p className="text-sm md:text-base text-slate-300 max-w-xl">
            Start a new AI‑generated video, or pick up where you left off. Your
            stories, scenes, images, and renders all live here.
          </p>
        </div>

        <div className="flex flex-col items-start md:items-end gap-2">
          <Link to="/app/new">
            <Button className="rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs md:text-sm flex items-center gap-2 px-5">
              <Sparkles className="w-4 h-4" />
              New AI Video
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <p className="text-[11px] text-slate-400">
            Start from a single idea, logline, or paragraph.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Card>
          <CardContent className="flex items-center justify-between py-3 px-4">
            <div className="space-y-1">
              <p className="text-[11px] text-slate-400 uppercase tracking-[0.14em]">
                Projects
              </p>
              <p className="text-lg font-semibold">{totalVideos}</p>
            </div>
            <div className="rounded-full bg-slate-800/80 p-2">
              <Film className="w-4 h-4 text-sky-300" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between py-3 px-4">
            <div className="space-y-1">
              <p className="text-[11px] text-slate-400 uppercase tracking-[0.14em]">
                Completed
              </p>
              <p className="text-lg font-semibold">{completedCount}</p>
            </div>
            <div className="rounded-full bg-slate-800/80 p-2">
              <Play className="w-4 h-4 text-emerald-300" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between py-3 px-4">
            <div className="space-y-1">
              <p className="text-[11px] text-slate-400 uppercase tracking-[0.14em]">
                Total runtime
              </p>
              <p className="text-lg font-semibold">~{totalDuration}s</p>
            </div>
            <div className="rounded-full bg-slate-800/80 p-2">
              <Clock className="w-4 h-4 text-violet-300" />
            </div>
          </CardContent>
        </Card>
      </div>

      <section>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10 grid gap-6 lg:grid-cols-[minmax(0,2fr),minmax(0,1.1fr)]">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2">
              <div>
                <CardTitle className="text-sm md:text-base">
                  Recent projects
                </CardTitle>
                <CardDescription className="text-xs text-slate-400">
                  Continue editing, generating images, or rendering your latest
                  videos.
                </CardDescription>
              </div>
              <Link to="/app/projects">
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full text-[11px] "
                >
                  <FolderOpen className="w-3 h-3 mr-1" />
                  View all
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="pt-0">
              {projects.length === 0 ? (
                <p className="text-sm  py-4">
                  No projects yet. Create your first AI video above.
                </p>
              ) : (
                <div className="overflow-hidden rounded-xl border ">
                  <div className="grid grid-cols-[minmax(0,2.5fr),minmax(0,1fr),minmax(0,1.4fr),minmax(0,1.2fr)] gap-3 px-4 py-2 text-[11px]  border-b ">
                    <span>Title</span>
                    <span className="hidden sm:inline">Status</span>
                    <span className="hidden md:inline">Updated</span>
                    <span className="text-right">Actions</span>
                  </div>

                  <div className="divide-y divide-slate-800">
                    {projects.map((project) => (
                      <div
                        key={project.id}
                        className="grid grid-cols-[minmax(0,2.5fr),minmax(0,1fr),minmax(0,1.4fr),minmax(0,1.2fr)] gap-3 px-4 py-3 text-xs items-center"
                      >
                        <div className="space-y-0.5">
                          <p className="font-medium  line-clamp-1">
                            {project.title}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            ~{project.durationSeconds}s cinematic short
                          </p>
                        </div>

                        <div className="hidden sm:flex items-center">
                          <span
                            className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] ${statusBadgeClasses(
                              project.status
                            )}`}
                          >
                            {formatStatus(project.status)}
                          </span>
                        </div>

                        <div className="hidden md:flex flex-col text-[11px] text-slate-400">
                          <span>{formatDate(project.updatedAt)}</span>
                        </div>

                        <div className="flex justify-end gap-2">
                          <Link to={`/app/projects/${project.id}/scenes`}>
                            <Button
                              variant="outline"
                              size="sm"
                              className="rounded-full  text-[11px] px-3"
                            >
                              Edit
                            </Button>
                          </Link>
                          <Link to={`/app/projects/${project.id}/output`}>
                            <Button
                              size="sm"
                              className="rounded-full  text-[11px] px-3"
                            >
                              Open
                            </Button>
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm md:text-base flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-sky-300" />
                  Workflow shortcuts
                </CardTitle>
                <CardDescription className="text-xs text-slate-400">
                  Jump directly into the main steps of your creation pipeline.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-2 text-[11px]">
                <Link to="/app/new/story">
                  <Button
                    variant="outline"
                    className="w-full justify-between rounded-xl border-slate-700 bg-slate-950/80 hover:bg-slate-900"
                  >
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-3 h-3 text-sky-300" />
                      Generate story
                    </span>
                    <ArrowRight className="w-3 h-3" />
                  </Button>
                </Link>

                <Link to="/app/new/scenes">
                  <Button
                    variant="outline"
                    className="w-full justify-between rounded-xl border-slate-700 bg-slate-950/80 hover:bg-slate-900"
                  >
                    <span className="flex items-center gap-2">
                      <Film className="w-3 h-3 text-violet-300" />
                      Edit scenes & prompts
                    </span>
                    <ArrowRight className="w-3 h-3" />
                  </Button>
                </Link>

                <Link to="/app/new/images">
                  <Button
                    variant="outline"
                    className="w-full justify-between rounded-xl border-slate-700 bg-slate-950/80 hover:bg-slate-900"
                  >
                    <span className="flex items-center gap-2">
                      <Film className="w-3 h-3 text-sky-300" />
                      Generate scene images
                    </span>
                    <ArrowRight className="w-3 h-3" />
                  </Button>
                </Link>

                <Link to="/app/new/showcase">
                  <Button
                    variant="outline"
                    className="w-full justify-between rounded-xl border-slate-700 bg-slate-950/80 hover:bg-slate-900"
                  >
                    <span className="flex items-center gap-2">
                      <Play className="w-3 h-3 text-emerald-300" />
                      Preview audio & stills
                    </span>
                    <ArrowRight className="w-3 h-3" />
                  </Button>
                </Link>

                <Link to="/app/new/output">
                  <Button className="w-full justify-between rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950">
                    <span className="flex items-center gap-2">
                      <Play className="w-3 h-3" />
                      Final render & download
                    </span>
                    <ArrowRight className="w-3 h-3" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm md:text-base">
                  Tips for better outputs
                </CardTitle>
                <CardDescription className="text-xs text-slate-400">
                  Small tweaks that make your AI videos feel more cinematic.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-[11px] text-slate-400 space-y-2">
                <p>
                  · Keep story prompts under 2–3 paragraphs for tight pacing.
                </p>
                <p>
                  · Use clear camera language in image prompts (e.g. “24mm, low
                  angle, backlit”).
                </p>
                <p>
                  · Mark only 2–3 scenes as “Key moment” to focus visual polish.
                </p>
                <p>
                  · In showcase, scrub audio while flipping frames to tune
                  beats.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
