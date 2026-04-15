import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

interface FinalVideo {
  url: string;
  posterUrl?: string;
  resolution: string;
  sizeMb: number;
  format: string;
  durationSeconds: number;
  createdAt: string; // ISO
}

export function OutputVideo() {
  const { projectId } = useParams<{ projectId: string }>();

  const [video, setVideo] = useState<FinalVideo | null>(null);
  const [loading, setLoading] = useState(true);
  const [reRendering, setReRendering] = useState(false);

  const [meta] = useState({
    title: "Neon City Whale",
  });

  useEffect(() => {
    async function fetchFinalVideo() {
      setLoading(true);
      try {
        // TODO: replace with your real API call:
        // const res = await fetch(`/api/projects/${projectId}/output`);
        // const data = await res.json();
        // setVideo(data.video);

        const fake: FinalVideo = {
          url: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
          posterUrl:
            "https://images.pexels.com/photos/3404200/pexels-photo-3404200.jpeg?auto=compress&cs=tinysrgb&w=1200",
          resolution: "1920×1080",
          sizeMb: 42.7,
          format: "mp4",
          durationSeconds: 45,
          createdAt: new Date().toISOString(),
        };

        setVideo(fake);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchFinalVideo();
  }, [projectId]);

  function formatDate(iso: string) {
    const d = new Date(iso);
    return d.toLocaleString();
  }

  async function handleReRender() {
    setReRendering(true);
    try {
      // TODO: POST /api/projects/:projectId/render
      // await fetch(...)

      // For now just simulate:
      await new Promise((r) => setTimeout(r, 1200));
    } catch (err) {
      console.error(err);
    } finally {
      setReRendering(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <main className="pt-16">
        {/* Hero */}
        <section className="border-b border-slate-800 bg-linear-to-b from-sky-500/20 via-slate-950 to-slate-950">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.25em] text-sky-300/80">
                  Final output
                </p>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                  Watch and download your finished video.
                </h1>
                <p className="text-sm md:text-base text-slate-300 max-w-xl">
                  This is the rendered output combining your story, scenes,
                  images, and audio into a single cinematic clip.
                </p>
              </div>

              <div className="flex flex-col items-start md:items-end gap-2 text-xs text-slate-400">
                <div className="text-right space-y-1">
                  <p className="font-medium text-slate-200">{meta.title}</p>
                  {projectId && (
                    <p className="text-[11px] text-slate-500">
                      Project ID:{" "}
                      <span className="text-slate-400">{projectId}</span>
                    </p>
                  )}
                </div>

                {loading && (
                  <p className="text-[11px] text-sky-300">
                    Loading final video…
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Video + details */}
        <section className="bg-slate-950">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-6">
            {!video && !loading && (
              <Card className="border-slate-800 bg-slate-900/80 text-slate-100">
                <CardHeader>
                  <CardTitle className="text-sm md:text-base">
                    No final video yet
                  </CardTitle>
                  <CardDescription className="text-xs text-slate-400">
                    It looks like this project hasn&apos;t been rendered yet.
                    Run the render step first, then come back here.
                  </CardDescription>
                </CardHeader>
              </Card>
            )}

            {video && (
              <>
                {/* Main player */}
                <Card className="border-slate-800 bg-slate-900/80 text-slate-100">
                  <CardContent className="pt-4 space-y-4">
                    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
                      <video
                        src={video.url}
                        poster={video.posterUrl}
                        controls
                        className="h-full w-full object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/40 via-black/0 to-black/30" />
                    </div>
                  </CardContent>
                </Card>

                {/* Info + actions */}
                <div className="grid gap-4 md:grid-cols-[minmax(0,2fr),minmax(0,1.2fr)] items-start">
                  <Card className="border-slate-800 bg-slate-900/80 text-slate-100">
                    <CardHeader>
                      <CardTitle className="text-sm md:text-base">
                        Video details
                      </CardTitle>
                      <CardDescription className="text-xs text-slate-400">
                        Technical info for this render. You can use this for
                        uploads to YouTube, X, or any other platform.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 gap-4 text-xs md:text-sm">
                      <div className="space-y-1">
                        <p className="text-slate-500">Format</p>
                        <p className="font-medium text-slate-100 uppercase">
                          {video.format}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-slate-500">Resolution</p>
                        <p className="font-medium text-slate-100">
                          {video.resolution}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-slate-500">Duration</p>
                        <p className="font-medium text-slate-100">
                          ~{video.durationSeconds}s
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-slate-500">File size</p>
                        <p className="font-medium text-slate-100">
                          {video.sizeMb.toFixed(1)} MB
                        </p>
                      </div>
                      <div className="space-y-1 col-span-2">
                        <p className="text-slate-500">Rendered at</p>
                        <p className="font-medium text-slate-100 text-xs">
                          {formatDate(video.createdAt)}
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-slate-800 bg-slate-900/80 text-slate-100">
                    <CardHeader>
                      <CardTitle className="text-sm md:text-base">
                        Download & export
                      </CardTitle>
                      <CardDescription className="text-xs text-slate-400">
                        Save the MP4 locally or open it in a new tab to share or
                        upload anywhere.
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-col gap-2">
                        <a
                          href={video.url}
                          download={`project-${projectId || "video"}.mp4`}
                        >
                          <Button className="w-full rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs md:text-sm">
                            Download MP4
                          </Button>
                        </a>

                        <a href={video.url} target="_blank" rel="noreferrer">
                          <Button
                            variant="outline"
                            className="w-full rounded-full border-slate-600 bg-slate-950/80 text-slate-100 hover:bg-slate-900 text-xs md:text-sm"
                          >
                            Open in new tab
                          </Button>
                        </a>

                        <Button
                          type="button"
                          variant="outline"
                          disabled={reRendering}
                          onClick={handleReRender}
                          className="w-full rounded-full border-slate-600 bg-slate-950/80 text-slate-200 hover:bg-slate-900 text-[11px]"
                        >
                          {reRendering
                            ? "Re‑rendering…"
                            : "Re‑render with new settings (soon)"}
                        </Button>

                        <p className="text-[11px] text-slate-500 mt-2">
                          Pro tip: keep this file as your master. You can always
                          re‑encode it later for different platforms.
                        </p>
                      </div>
                    </CardContent>
                    <CardFooter />
                  </Card>
                </div>
              </>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
