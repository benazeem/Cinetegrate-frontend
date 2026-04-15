import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

type ImportanceLevel = "low" | "medium" | "high";

interface Frame {
  id: string;
  index: number;
  title: string;
  imageUrl: string;
  durationSeconds: number;
  importance: ImportanceLevel;
}

interface AudioTrack {
  url: string;
  durationSeconds: number;
  label: string;
}

export function NewShowcase() {
  const { projectId } = useParams<{ projectId: string }>();

  const [frames, setFrames] = useState<Frame[]>([]);
  const [audio, setAudio] = useState<AudioTrack | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  const [meta] = useState({
    title: "Neon City Whale",
    totalDuration: 45,
  });

  useEffect(() => {
    async function fetchShowcase() {
      setLoading(true);
      try {
        // TODO: Replace with real API:
        // const res = await fetch(`/api/projects/${projectId}/showcase`);
        // const data = await res.json();
        // setFrames(data.frames);
        // setAudio(data.audio);

        const fakeFrames: Frame[] = [
          {
            id: "1",
            index: 1,
            title: "Rooftop in a Drowned City",
            durationSeconds: 8,
            importance: "medium",
            imageUrl:
              "https://images.pexels.com/photos/3404200/pexels-photo-3404200.jpeg?auto=compress&cs=tinysrgb&w=1200",
          },
          {
            id: "2",
            index: 2,
            title: "Silence Before the Glow",
            durationSeconds: 10,
            importance: "medium",
            imageUrl:
              "https://images.pexels.com/photos/3404200/pexels-photo-3404200.jpeg?auto=compress&cs=tinysrgb&w=1200",
          },
          {
            id: "3",
            index: 3,
            title: "The Whale Emerges",
            durationSeconds: 15,
            importance: "high",
            imageUrl:
              "https://images.pexels.com/photos/3404200/pexels-photo-3404200.jpeg?auto=compress&cs=tinysrgb&w=1200",
          },
          {
            id: "4",
            index: 4,
            title: "Shared Loneliness",
            durationSeconds: 8,
            importance: "high",
            imageUrl:
              "https://images.pexels.com/photos/3404200/pexels-photo-3404200.jpeg?auto=compress&cs=tinysrgb&w=1200",
          },
          {
            id: "5",
            index: 5,
            title: "Fade Back to Neon",
            durationSeconds: 4,
            importance: "medium",
            imageUrl:
              "https://images.pexels.com/photos/3404200/pexels-photo-3404200.jpeg?auto=compress&cs=tinysrgb&w=1200",
          },
        ];

        const fakeAudio: AudioTrack = {
          url: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", // TODO: replace with your real audio URL
          durationSeconds: 45,
          label: "Final narration + music mix",
        };

        setFrames(fakeFrames);
        setAudio(fakeAudio);
        setCurrentIndex(0);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchShowcase();
  }, [projectId]);

  const hasFrames = frames.length > 0;
  const current = hasFrames ? frames[currentIndex] : null;

  function prevFrame() {
    if (!hasFrames) return;
    setCurrentIndex((prev) => (prev === 0 ? frames.length - 1 : prev - 1));
  }

  function nextFrame() {
    if (!hasFrames) return;
    setCurrentIndex((prev) => (prev === frames.length - 1 ? 0 : prev + 1));
  }

  const importanceLabel = (level: ImportanceLevel) =>
    level === "high"
      ? "Key scene"
      : level === "medium"
      ? "Important beat"
      : "Background";

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <main className="pt-16">
        {/* Hero */}
        <section className="border-b border-slate-800 bg-gradient-to-b from-sky-500/20 via-slate-950 to-slate-950">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-4">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.25em] text-sky-300/80">
                  Showcase
                </p>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                  Final stills & audio for this story.
                </h1>
                <p className="text-sm md:text-base text-slate-300 max-w-xl">
                  Preview the generated audio and flip through every scene frame
                  in a cinematic gallery before exporting your video.
                </p>
              </div>

              <div className="flex flex-col items-start md:items-end gap-1 text-xs text-slate-400">
                <p className="font-medium text-slate-200">{meta.title}</p>
                <p>
                  ~{meta.totalDuration}s · {frames.length || 0} frames
                </p>
                {projectId && (
                  <p className="text-[11px] text-slate-500">
                    Project ID:{" "}
                    <span className="text-slate-400">{projectId}</span>
                  </p>
                )}
                {loading && (
                  <p className="text-[11px] text-sky-300">Loading showcase…</p>
                )}
              </div>
            </div>

            {/* Audio card */}
            <Card className="border-slate-800 bg-slate-900/80 text-slate-100">
              <CardHeader className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-sm md:text-base">
                    Final audio track
                  </CardTitle>
                  <CardDescription className="text-xs text-slate-400">
                    Voiceover and music generated for this project.
                  </CardDescription>
                </div>
                {audio && (
                  <p className="text-[11px] text-slate-400">
                    ~{audio.durationSeconds}s · {audio.label}
                  </p>
                )}
              </CardHeader>
              <CardContent>
                {audio ? (
                  <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 flex flex-col gap-2">
                    <audio controls src={audio.url} className="w-full">
                      Your browser does not support the audio element.
                    </audio>
                    <p className="text-[11px] text-slate-500">
                      Tip: listen once while scrubbing through the frames below
                      to check pacing and emotional beats.
                    </p>
                  </div>
                ) : (
                  <p className="text-xs text-slate-500">
                    No audio generated yet for this project.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Gallery slider */}
        <section className="bg-slate-950">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-6">
            {!hasFrames && !loading && (
              <p className="text-sm text-slate-400">
                No frames available yet. Generate scene images first, then come
                back to showcase.
              </p>
            )}

            {hasFrames && current && (
              <>
                {/* Main frame viewer */}
                <Card className="border-slate-800 bg-slate-900/80 text-slate-100">
                  <CardContent className="pt-4 space-y-4">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-5 min-w-[26px] items-center justify-center rounded-full bg-slate-800 text-[11px] text-slate-200">
                          #{current.index}
                        </span>
                        <span>
                          ~{current.durationSeconds}s ·{" "}
                          {importanceLabel(current.importance)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={prevFrame}
                          className="rounded-full border-slate-600 bg-slate-950/80 text-slate-100 hover:bg-slate-900 px-3 py-1 text-[11px]"
                        >
                          ← Prev
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={nextFrame}
                          className="rounded-full border-slate-600 bg-slate-950/80 text-slate-100 hover:bg-slate-900 px-3 py-1 text-[11px]"
                        >
                          Next →
                        </Button>
                      </div>
                    </div>

                    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/90">
                      <img
                        src={current.imageUrl}
                        alt={current.title}
                        className="h-full w-full object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-black/40" />
                      <div className="absolute bottom-3 left-3 right-3 flex flex-col gap-1">
                        <p className="text-xs uppercase tracking-[0.2em] text-sky-300/90">
                          Scene {current.index} / {frames.length}
                        </p>
                        <p className="text-sm md:text-base font-medium text-slate-50">
                          {current.title}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Thumbnails strip */}
                <div className="flex flex-col gap-2">
                  <p className="text-xs font-medium text-slate-300">Gallery</p>
                  <div className="flex gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {frames.map((frame, i) => {
                      const active = i === currentIndex;
                      return (
                        <button
                          key={frame.id}
                          type="button"
                          onClick={() => setCurrentIndex(i)}
                          className={[
                            "relative flex-shrink-0 w-32 sm:w-40 md:w-48 aspect-video overflow-hidden rounded-xl border transition-all",
                            active
                              ? "border-sky-400 ring-2 ring-sky-500/60"
                              : "border-slate-800 hover:border-slate-500",
                          ].join(" ")}
                        >
                          <img
                            src={frame.imageUrl}
                            alt={frame.title}
                            className="h-full w-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-black/40" />
                          <div className="absolute bottom-1 left-1 right-1 flex items-center justify-between gap-1">
                            <span className="rounded-full bg-black/60 px-2 py-0.5 text-[10px] text-slate-100">
                              #{frame.index}
                            </span>
                            <span className="rounded-full bg-black/60 px-2 py-0.5 text-[10px] text-slate-200">
                              ~{frame.durationSeconds}s
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
