import React from 'react';
import { Button } from '@/components/ui/button';

export function Landing() {
  return (
    <div>
      <HeroSection />
      <HowItWorksSection />
      <DemoGallerySection />
      <CtaSection />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-card px-3 py-1 text-xs text-accent">
              <span className="inline-block h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span>AI Story · Scene · Image · Video</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground">
                Turn ideas into cinematic{' '}
                <span className="text-accent">AI videos</span> in minutes.
              </h1>
              <p className="text-base md:text-lg text-foreground/70 max-w-xl">
                Start with a single sentence. We generate the story, break it
                into scenes, create images with Grok Imagine, and render a full
                video using an automated pipeline.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                asChild
                className="rounded-full px-6 py-2.5 text-sm md:text-base shadow-lg shadow-accent/30 bg-accent hover:bg-accent/90 text-foreground"
              >
                <a href="/app/new">Create your first video</a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full border-border bg-card text-foreground hover:bg-card/80 text-sm md:text-base"
              >
                <a href="#demo">Watch demo</a>
              </Button>
            </div>

            <div className="max-w-xl space-y-2">
              <HeroPromptForm />
              <p className="text-xs text-muted-foreground">
                Try something like:{' '}
                <span className="italic">
                  “A kid discovers a glowing whale in a flooded city at night.”
                </span>
              </p>
            </div>

            <div className="flex flex-wrap gap-4 text-xs md:text-sm text-muted-foreground">
              <span>⚡ Scene‑based control and pacing</span>
              <span>🎬 Built for storytellers, devs, and creators</span>
            </div>
          </div>

          {/* RIGHT */}
          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroPromptForm() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 rounded-2xl border border-border bg-card px-3 py-2 backdrop-blur-xl"
    >
      <input
        className="flex-1 bg-transparent text-sm md:text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
        placeholder='Describe an idea — e.g. "A lone astronaut on an endless train"'
      />
      <Button
        type="submit"
        size="sm"
        className="rounded-full bg-accent hover:bg-accent/90 text-foreground text-xs md:text-sm px-4"
      >
        Generate
      </Button>
    </form>
  );
}

function HeroVisual() {
  return (
    <div className="relative max-w-md mx-auto">
      {/* glow blob */}
      <div className="pointer-events-none absolute -inset-20 rounded-full bg-accent/20 blur-3xl" />

      {/* main thumbnail */}
      <div className="relative h-64 md:h-72 rounded-3xl border border-border bg-gradient-to-br from-card via-card to-background shadow-2xl overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.5),transparent_60%),radial-gradient(circle_at_bottom,rgba(15,23,42,1),transparent_70%)]" />
        <div className="relative flex h-full items-center justify-center">
          {/* fake waveform/overlay */}
          <div className="absolute inset-x-10 bottom-10 h-12 rounded-full bg-card border border-accent/20 flex items-center justify-center gap-2">
            <div className="flex gap-1">
              {[10, 18, 9, 24, 14, 19].map((h, idx) => (
                <span
                  key={idx}
                  className="w-1 rounded-full bg-accent/70"
                  style={{ height: `${h}px` }}
                />
              ))}
            </div>
            <span className="text-[10px] text-muted-foreground ml-2">
              Cinematic score · 00:46
            </span>
          </div>

          {/* play button */}
          <button
            type="button"
            className="relative flex h-12 w-12 items-center justify-center rounded-full bg-black/70 border border-white/30"
            aria-label="Play demo"
          >
            <span className="ml-1 inline-block border-l-10 border-y-6 border-y-transparent border-l-white" />
          </button>
        </div>
      </div>

      {/* floating scene cards */}
      <div className="absolute -right-4 top-4 flex flex-col gap-3 w-40">
        <div className="rounded-2xl border border-border bg-card px-3 py-2 text-xs text-foreground shadow-lg backdrop-blur-xl">
          <div className="flex justify-between items-center">
            <span className="font-semibold">Scene 1 · Dawn</span>
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </div>
          <p className="mt-1 text-[10px] text-slate-400">
            Rooftop, soft light, flooded skyline.
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card px-3 py-2 text-xs text-foreground shadow-xl backdrop-blur-xl translate-x-3">
          <div className="flex justify-between items-center">
            <span className="font-semibold">Scene 3 · Encounter</span>
            <span className="h-2 w-2 rounded-full bg-accent" />
          </div>
          <p className="mt-1 text-[10px] text-slate-400">
            Giant whale silhouette emerging from neon fog.
          </p>
        </div>
      </div>

      <div className="absolute -left-3 bottom-8 w-32 rounded-2xl border border-border bg-card px-3 py-2 text-[10px] text-muted-foreground shadow-md backdrop-blur-xl">
        <p className="font-semibold text-xs mb-1">Shot style</p>
        <p className="text-[10px] text-muted-foreground">
          Wide‑angle, film grain, slow pan, 24fps.
        </p>
      </div>
    </div>
  );
}

/* ===========================
   How It Works Section
=========================== */

function HowItWorksSection() {
  const steps = [
    {
      title: 'Describe your idea',
      desc: 'Write one or two sentences with mood, setting, and characters. No scriptwriting required.',
    },
    {
      title: 'AI writes the story',
      desc: 'GPT expands your idea into a full story and breaks it into structured, numbered scenes.',
    },
    {
      title: 'Generate scene images',
      desc: 'Each scene becomes a detailed prompt. Grok Imagine turns these into cinematic stills.',
    },
    {
      title: 'Render the final video',
      desc: 'We stitch stills into a video, add timing and music, and export a polished MP4.',
    },
  ];

  return (
    <section className="bg-background py-20 md:py-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 space-y-3">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            A full pipeline, ready out of the box.
          </h2>
          <p className="text-sm md:text-base text-muted-foreground max-w-xl mx-auto">
            Build your own AI director. From text to storyboard to frames to
            final cut — all controlled in one place.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, idx) => (
            <div
              key={step.title}
              className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-lg shadow-black/40"
            >
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 border border-accent/40 text-xs text-accent">
                  {idx + 1}
                </div>
                <h3 className="text-sm font-semibold text-foreground">
                  {step.title}
                </h3>
              </div>
              <p className="text-xs md:text-sm text-muted-foreground flex-1">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===========================
   Demo Gallery Section
=========================== */

function DemoGallerySection() {
  const demos = [
    {
      title: 'Neon City Whale',
      desc: 'Dream‑like sci‑fi short set in a flooded neon metropolis.',
    },
    {
      title: 'Forest Spirits',
      desc: 'Soft Ghibli‑inspired scene of a child meeting forest spirits.',
    },
    {
      title: 'Train to Nowhere',
      desc: 'Slow cinematic loop of an endless train drifting in space.',
    },
  ];

  return (
    <section
      id="demo"
      className="bg-background py-20 md:py-24 border-t border-border"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-3xl font-semibold text-foreground">
              See what it can create.
            </h2>
            <p className="text-sm md:text-base text-muted-foreground">
              These clips started as one or two lines of text. No timeline
              editing. No manual compositing.
            </p>
          </div>
          <Button
            variant="outline"
            className="self-start rounded-full border-border bg-card text-foreground hover:bg-card/80"
          >
            Open demo workspace
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {demos.map((demo) => (
            <article
              key={demo.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-xl"
            >
              {/* thumbnail placeholder */}
              <div className="relative h-44 bg-linear-to-br from-accent/40 via-card to-background">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 flex items-center justify-center">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/80 border border-white/40">
                    <span className="ml-1 inline-block border-l-[9px] border-y-[6px] border-y-transparent border-l-white" />
                  </span>
                </div>
              </div>
              <div className="p-4 space-y-1">
                <h3 className="text-sm font-semibold text-foreground">
                  {demo.title}
                </h3>
                <p className="text-xs md:text-sm text-muted-foreground">{demo.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===========================
   CTA Section
=========================== */

function CtaSection() {
  return (
    <section id="pricing">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground">
            Ready to direct your first AI short?
          </h2>
          <p className="text-sm md:text-base text-muted-foreground">
            Start free, generate a full pipeline, and keep complete control over
            every scene, character and camera move.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <Button className="w-full sm:w-auto rounded-full bg-accent hover:bg-accent/90 text-background font-semibold">
            Start free
          </Button>
          <Button
            variant="outline"
            className="w-full sm:w-auto rounded-full border-border bg-card text-foreground hover:bg-card/80"
          >
            View pricing
          </Button>
        </div>
      </div>
    </section>
  );
}
