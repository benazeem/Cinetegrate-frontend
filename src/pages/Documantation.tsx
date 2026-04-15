import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

const sections = [
  { id: "getting-started", label: "Getting started" },
  { id: "workflow", label: "Core workflow" },
  { id: "limits", label: "Limits & best practices" },
  { id: "faq", label: "FAQ" },
];

export function Documentation() {
  const [activeId, setActiveId] = useState<string>("getting-started");

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveId(id);
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <main className="pt-16 pb-10">
        {/* Hero */}
        <section className="border-b border-slate-800 bg-gradient-to-b from-sky-500/20 via-slate-950 to-slate-950">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-4">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.25em] text-sky-300/80">
                Documentation
              </p>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                How ImagineReels works, from idea to final video.
              </h1>
              <p className="text-sm md:text-base text-slate-300 max-w-2xl">
                This guide explains the full pipeline, recommended settings, and
                answers to the most common questions so you can ship AI videos
                without guesswork.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 text-[11px]">
              <Button
                size="sm"
                variant="outline"
                className="rounded-full border-slate-700 bg-slate-950/70 text-xs"
                onClick={() => scrollToSection("getting-started")}
              >
                Read getting started
              </Button>
              <Button
                size="sm"
                className="rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs"
                onClick={() => scrollToSection("workflow")}
              >
                View core workflow
              </Button>
            </div>
          </div>
        </section>

        {/* Body: TOC + content */}
        <section className="bg-slate-950">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10 flex flex-col gap-8 md:flex-row">
            {/* Table of contents */}
            <aside className="md:w-56 md:flex-shrink-0">
              <div className="md:sticky md:top-20 md:space-y-3">
                <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400 mb-1">
                  On this page
                </p>
                <nav className="space-y-1">
                  {sections.map((s) => {
                    const active = activeId === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => scrollToSection(s.id)}
                        className={[
                          "w-full text-left text-xs px-2 py-1.5 rounded-lg transition-colors",
                          active
                            ? "bg-sky-500/15 text-sky-100"
                            : "text-slate-400 hover:bg-slate-900",
                        ].join(" ")}
                      >
                        {s.label}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </aside>

            {/* Main content */}
            <div className="flex-1 space-y-6">
              {/* Getting started */}
              <Card
                id="getting-started"
                className="border-slate-800 bg-slate-900/80 scroll-mt-24"
              >
                <CardHeader>
                  <CardTitle className="text-sm md:text-base">
                    Getting started in 3 minutes
                  </CardTitle>
                  <CardDescription className="text-xs text-slate-400">
                    The fastest way to understand ImagineReels is to run through
                    one full mini‑project.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-xs md:text-sm text-slate-200">
                  <ol className="list-decimal list-inside space-y-1.5">
                    <li>
                      Go to <span className="font-mono text-sky-300">New video</span>{" "}
                      and paste a one‑line idea (or pick from the Examples page).
                    </li>
                    <li>
                      Choose duration (e.g. <span className="font-mono">45s</span>) and
                      aspect ratio (<span className="font-mono">9:16</span> for Reels /
                      Shorts, or <span className="font-mono">16:9</span> for YouTube).
                    </li>
                    <li>
                      Generate story → then scenes → then images → then audio →
                      then final output.
                    </li>
                  </ol>
                  <p className="text-[11px] text-slate-400">
                    You can edit at every step. The more specific your story +
                    scenes are, the better your images and final video will feel.
                  </p>
                </CardContent>
              </Card>

              {/* Workflow */}
              <Card
                id="workflow"
                className="border-slate-800 bg-slate-900/80 scroll-mt-24"
              >
                <CardHeader>
                  <CardTitle className="text-sm md:text-base">
                    Core workflow: from idea to final video
                  </CardTitle>
                  <CardDescription className="text-xs text-slate-400">
                    ImagineReels is built as a linear pipeline, but you can jump
                    back and forth between steps at any time.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-xs md:text-sm text-slate-200">
                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400 mb-1">
                        Step 1 · Story
                      </p>
                      <p className="font-medium mb-1">
                        Turn your idea into a short script.
                      </p>
                      <p className="text-[11px] text-slate-400">
                        You describe the mood, setting, and rough plot. The AI
                        returns a structured story with implied beats and tone.
                      </p>
                    </div>

                    <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400 mb-1">
                        Step 2 · Scenes
                      </p>
                      <p className="font-medium mb-1">
                        Break the story into visual beats.
                      </p>
                      <p className="text-[11px] text-slate-400">
                        Each scene gets a title, description, importance level
                        and time estimate. You can edit text and regenerate with
                        AI.
                      </p>
                    </div>

                    <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400 mb-1">
                        Step 3 · Images
                      </p>
                      <p className="font-medium mb-1">
                        Generate keyframes for each scene.
                      </p>
                      <p className="text-[11px] text-slate-400">
                        Image prompts are created from your scenes. You can edit
                        prompts, regenerate single images or all scenes at once.
                      </p>
                    </div>

                    <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400 mb-1">
                        Step 4 · Audio & Showcase
                      </p>
                      <p className="font-medium mb-1">
                        Add narration / music and preview.
                      </p>
                      <p className="text-[11px] text-slate-400">
                        Combine images with generated audio to review pacing in
                        the Showcase step before rendering the final video.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400 mb-1">
                      Step 5 · Output
                    </p>
                    <p className="font-medium mb-1">
                      Render and download your final video.
                    </p>
                    <p className="text-[11px] text-slate-400">
                      ImagineReels stitches your frames and audio into a single
                      file. You can then download, or (in future) publish
                      directly to platforms.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Limits / best practices */}
              <Card
                id="limits"
                className="border-slate-800 bg-slate-900/80 scroll-mt-24"
              >
                <CardHeader>
                  <CardTitle className="text-sm md:text-base">
                    Limits, performance, and best practices
                  </CardTitle>
                  <CardDescription className="text-xs text-slate-400">
                    These guidelines help avoid slow renders and weird outputs.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-xs md:text-sm text-slate-200">
                  <ul className="space-y-1.5 list-disc list-inside">
                    <li>
                      <span className="font-semibold">Duration:</span> keep early
                      experiments under{" "}
                      <span className="font-mono">60s</span>. Shorter videos
                      render faster and are easier to iterate.
                    </li>
                    <li>
                      <span className="font-semibold">Scenes:</span> aim for{" "}
                      <span className="font-mono">5–12</span> scenes. Too many
                      tiny beats can make the video feel chaotic.
                    </li>
                    <li>
                      <span className="font-semibold">Image prompts:</span> be
                      specific about lighting, lens, and mood, but avoid
                      extremely long prompts with unrelated adjectives.
                    </li>
                    <li>
                      <span className="font-semibold">Regeneration:</span> making
                      small edits to story/scenes first usually gives better
                      results than spamming image regenerations.
                    </li>
                    <li>
                      <span className="font-semibold">Saving work:</span> use
                      the Projects page to reopen old work. Scenes and images
                      can be reused as “favorites” in future updates.
                    </li>
                  </ul>

                  <p className="text-[11px] text-slate-400">
                    The UI may show soft usage limits (videos per month, max
                    duration, etc.). Exact numbers depend on your current plan.
                  </p>
                </CardContent>
              </Card>

              {/* FAQ */}
              <Card
                id="faq"
                className="border-slate-800 bg-slate-900/80 scroll-mt-24"
              >
                <CardHeader>
                  <CardTitle className="text-sm md:text-base">
                    Frequently asked questions
                  </CardTitle>
                  <CardDescription className="text-xs text-slate-400">
                    Quick answers to common issues. You can turn each of these
                    into its own help article later.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-xs md:text-sm text-slate-200">
                  <div>
                    <p className="font-medium mb-1">
                      Why do my images not match the story perfectly?
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Scenes are generated from your story, then prompts are
                      generated from scenes. If something feels off, tweak the
                      scene text first, then regenerate its image. This keeps
                      everything consistent.
                    </p>
                  </div>

                  <div>
                    <p className="font-medium mb-1">
                      Can I reuse scenes or images between projects?
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Yes. The Scenes editor lets you favorite scenes (soon) and
                      reuse them. Image boxes can also be reused as starting
                      points in new projects.
                    </p>
                  </div>

                  <div>
                    <p className="font-medium mb-1">
                      What happens if a render fails?
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Your project and all scenes/images stay saved. You can
                      retry the Output step, or reduce duration / resolution to
                      improve stability.
                    </p>
                  </div>

                  <div>
                    <p className="font-medium mb-1">
                      Does ImagineReels support audio upload?
                    </p>
                    <p className="text-[11px] text-slate-400">
                      The UI is designed to support generated and uploaded audio
                      tracks. Depending on your current version/plan, you may
                      see an option to upload your own music or voiceover.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
