import { Button } from "@/components/ui/button";

export function About() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* header is global, so just offset main for sticky header */}
      <main >
        <HeroSection />
        <StorySection />
        <PipelineSection />
        <AudienceSection />
        <TechSection />
        <RoadmapSection />
      </main>
    </div>
  );
}

/* ===========================
   Hero
=========================== */

function HeroSection() {
  return (
    <section className="border-b border-slate-800 bg-linear-to-b from-sky-500/15 via-slate-950 to-slate-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 md:py-22">
        <div className="space-y-6 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.25em] text-sky-300/80">
            About Imagine Reels
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Built for people who think in{" "}
            <span className="text-sky-400">scenes</span>, not timelines.
          </h1>
          <p className="text-sm md:text-base text-slate-300">
            Imagine Reels is an experimental studio tool that turns loose ideas
            into structured stories, scene prompts, images, and finally—
            rendered AI videos. No editing software. No keyframes. Just your
            imagination and a pipeline that does the boring stuff.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              asChild
              className="rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold px-6"
            >
              <a href="/app/new">Start creating</a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="rounded-full border-slate-600 bg-slate-950/60 text-slate-100 hover:bg-slate-200 px-6 transition ease-in-out"
            >
              <a href="/demo">View demo project</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===========================
   Story / Why it exists
=========================== */

function StorySection() {
  return (
    <section className="border-b border-slate-800 bg-slate-950">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-14 md:py-16 grid gap-10 md:grid-cols-2">
        <div className="space-y-3">
          <h2 className="text-xl md:text-2xl font-semibold text-slate-50">
            Why Imagine Reels exists
          </h2>
          <p className="text-sm md:text-base text-slate-300 leading-relaxed">
            Most AI video tools feel like black boxes: you type a prompt, wait,
            and hope the result matches the movie in your head. Imagine Reels
            takes a different path—breaking your idea into{" "}
            <span className="text-sky-300">clear, controllable steps</span>:
            story → scenes → images → video.
          </p>
          <p className="text-sm md:text-base text-slate-400 leading-relaxed">
            That means you can tweak individual scenes, refine prompts, control
            pacing, and re‑render parts without throwing the whole video away.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-200">
            The design principles
          </h3>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>• Treat every video as a sequence of scenes, not a monolithic clip.</li>
            <li>• Make the AI explain its choices with structured JSON, not magic.</li>
            <li>• Keep creators in the loop at every stage—story, prompts, visuals.</li>
            <li>• Run heavy lifting on the backend so your browser stays fast.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ===========================
   Pipeline
=========================== */

function PipelineSection() {
  const stages = [
    {
      title: "Idea → Story",
      desc: "You describe the idea. GPT expands it into a full story arc with beats.",
    },
    {
      title: "Story → Scenes",
      desc: "The story is split into numbered scenes with descriptions and durations.",
    },
    {
      title: "Scenes → Image Prompts",
      desc: "Each scene is translated into rich prompts for Grok Imagine.",
    },
    {
      title: "Prompts → Frames → Video",
      desc: "Frames are generated, stitched with ffmpeg, and exported as an MP4.",
    },
  ];

  return (
    <section className="border-b border-slate-800 bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="mb-8 space-y-2 max-w-xl">
          <h2 className="text-xl md:text-2xl font-semibold text-slate-50">
            A transparent AI pipeline.
          </h2>
          <p className="text-sm md:text-base text-slate-400">
            Every stage is visible and editable. You can stop, tweak, and
            regenerate without losing control.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {stages.map((stage, idx) => (
            <div
              key={stage.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-lg shadow-black/40 flex flex-col"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-500/10 border border-sky-500/40 text-xs text-sky-300">
                  {idx + 1}
                </div>
                <h3 className="text-sm font-semibold text-slate-100">
                  {stage.title}
                </h3>
              </div>
              <p className="text-xs md:text-sm text-slate-400 flex-1">
                {stage.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===========================
   Who it's for
=========================== */

function AudienceSection() {
  const items = [
    {
      title: "Indie creators",
      desc: "Test ideas for shorts, music videos, and animated concepts without a production crew.",
    },
    {
      title: "Developers & tinkerers",
      desc: "Experiment with AI pipelines, JSON scene structures, and video generation in a real app.",
    },
    {
      title: "Storytellers & writers",
      desc: "See your concepts visualized as sequences of frames instead of static pages.",
    },
  ];

  return (
    <section className="border-b border-slate-800 bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="mb-8 space-y-2 max-w-xl">
          <h2 className="text-xl md:text-2xl font-semibold text-slate-50">
            Who Imagine Reels is built for.
          </h2>
          <p className="text-sm md:text-base text-slate-400">
            You don’t need to be a VFX artist. You just need ideas and curiosity.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5"
            >
              <h3 className="text-sm font-semibold text-slate-100 mb-2">
                {item.title}
              </h3>
              <p className="text-xs md:text-sm text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===========================
   Tech stack highlight
=========================== */

function TechSection() {
  return (
    <section className="border-b border-slate-800 bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 md:py-16 grid gap-10 md:grid-cols-2">
        <div className="space-y-3">
          <h2 className="text-xl md:text-2xl font-semibold text-slate-50">
            Under the hood.
          </h2>
          <p className="text-sm md:text-base text-slate-300">
            Imagine Reels is built as a modern MERN‑stack application with an AI
            layer on top, designed to be hackable and extendable.
          </p>
          <p className="text-sm md:text-base text-slate-400">
            The goal is not just to create videos—it’s to be a reference
            project for developers who want to stitch together LLMs, image
            models, and video processing into something real.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-xs md:text-sm text-slate-300">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-1">
            <p className="font-semibold text-sky-300">Frontend</p>
            <p>React, Vite, TypeScript, Tailwind, shadcn/ui.</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-1">
            <p className="font-semibold text-sky-300">Backend</p>
            <p>Node.js, Express, MongoDB, JWT auth.</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-1">
            <p className="font-semibold text-sky-300">AI Layer</p>
            <p>GPT for story & scenes, Grok Imagine for frames.</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-1">
            <p className="font-semibold text-sky-300">Video Engine</p>
            <p>ffmpeg for stitching frames, pacing, and export.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===========================
   Roadmap / status
=========================== */

function RoadmapSection() {
  return (
    <section className="bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 md:py-20 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="space-y-3 max-w-xl">
          <h2 className="text-xl md:text-2xl font-semibold text-slate-50">
            What comes next.
          </h2>
          <p className="text-sm md:text-base text-slate-400">
            Imagine Reels is still evolving. The roadmap includes better
            timelines, audio tracks, collaboration features, and deeper control
            over prompts and camera moves.
          </p>
          <ul className="space-y-1 text-xs md:text-sm text-slate-400">
            <li>• Per‑scene prompt history and versions</li>
            <li>• Multiple style presets (anime, noir, painterly, etc.)</li>
            <li>• Soundtrack & voice‑over integration</li>
            <li>• Public shareable project gallery</li>
          </ul>
        </div>

        <div className="flex flex-col gap-3 w-full md:w-auto">
          <Button className="w-full md:w-auto rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold">
            Join early users
          </Button>
          <Button
            asChild
            variant="outline"
            className="w-full md:w-auto rounded-full border-slate-600 bg-slate-950/70 text-slate-100 hover:bg-slate-200 transition ease-in-out"
          >
            <a href="/contact">Collaborate or give feedback</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
