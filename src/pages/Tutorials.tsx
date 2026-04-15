import { useMemo, useState } from "react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

type TutorialCategory = "basics" | "advanced" | "workflow";

interface TutorialItem {
  id: string;
  slug: string;
  title: string;
  category: TutorialCategory;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedMinutes: number;
  stepsCount: number;
  heroLabel: string;
  description: string;
}

const TUTORIALS: TutorialItem[] = [
  {
    id: "tut-1",
    slug: "from-idea-to-story",
    title: "From raw idea to AI story",
    category: "basics",
    difficulty: "Beginner",
    estimatedMinutes: 8,
    stepsCount: 5,
    heroLabel: "Step 1 · Story",
    description:
      "Learn how to turn a one‑line idea into a tight story prompt that gives you clean, cinematic scenes.",
  },
  {
    id: "tut-2",
    slug: "scenes-like-a-director",
    title: "Writing scenes like a director",
    category: "advanced",
    difficulty: "Intermediate",
    estimatedMinutes: 10,
    stepsCount: 7,
    heroLabel: "Step 2 · Scenes",
    description:
      "Master scene beats, importance levels, and how to describe camera moves for better visual outputs.",
  },
  {
    id: "tut-3",
    slug: "image-prompts-for-cinema",
    title: "Image prompts for cinematic frames",
    category: "advanced",
    difficulty: "Advanced",
    estimatedMinutes: 12,
    stepsCount: 6,
    heroLabel: "Step 3 · Images",
    description:
      "Use lenses, lighting, and composition language so your AI images feel like real movie stills.",
  },
  {
    id: "tut-4",
    slug: "reels-workflow",
    title: "Optimized workflow for Reels & Shorts",
    category: "workflow",
    difficulty: "Intermediate",
    estimatedMinutes: 9,
    stepsCount: 5,
    heroLabel: "Workflow",
    description:
      "A full pipeline from idea to exported vertical short, using ImagineReels in under 20 minutes.",
  },
  {
    id: "tut-5",
    slug: "brand-safe-ads",
    title: "Brand‑safe AI ads in minutes",
    category: "workflow",
    difficulty: "Beginner",
    estimatedMinutes: 7,
    stepsCount: 4,
    heroLabel: "Ads",
    description:
      "Structure product shots, text overlays, and CTAs so your AI ad looks intentional, not random.",
  },
];

const CATEGORIES: { id: "all" | TutorialCategory; label: string }[] = [
  { id: "all", label: "All tutorials" },
  { id: "basics", label: "Basics" },
  { id: "advanced", label: "Advanced" },
  { id: "workflow", label: "Workflow" },
];

export function Tutorials() {
  const [category, setCategory] = useState<"all" | TutorialCategory>("all");

  const visibleTutorials = useMemo(
    () =>
      category === "all"
        ? TUTORIALS
        : TUTORIALS.filter((t) => t.category === category),
    [category]
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="pt-16 pb-10">
        {/* Hero */}
        <section className="border-b border-slate-800 bg-gradient-to-b from-sky-500/20 via-slate-950 to-slate-950">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-6">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.25em] text-accent">
                Tutorials
              </p>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                Learn the ImagineReels workflow step by step.
              </h1>
              <p className="text-sm md:text-base text-muted-foreground max-w-xl">
                Short, focused guides that walk you from first idea to final
                video. No fluff—just the tricks that actually improve your AI
                shorts.
              </p>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2 text-[11px]">
              <span className="self-center text-muted-foreground mr-1">
                Filter by focus:
              </span>
              {CATEGORIES.map((c) => {
                const active = category === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCategory(c.id as typeof category)}
                    className={[
                      "px-3 py-1 rounded-full border transition-colors",
                      active
                        ? "border-accent bg-accent/20 text-accent"
                        : "border-border bg-card/70 text-muted-foreground hover:border-border",
                    ].join(" ")}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Tutorials grid */}
        <section className="bg-card">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10">
            {visibleTutorials.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No tutorials yet for this category.
              </p>
            ) : (
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {visibleTutorials.map((tut) => (
                  <Card
                    key={tut.id}
                    className="border-border bg-card text-card-foreground flex flex-col"
                  >
                    <CardHeader className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                          {tut.heroLabel}
                        </span>

                        <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                          <span className="inline-flex items-center rounded-full bg-muted border border-border px-2 py-0.5">
                            {tut.difficulty}
                          </span>
                          <span className="inline-flex items-center rounded-full bg-muted border border-border px-2 py-0.5">
                            ~{tut.estimatedMinutes} min
                          </span>
                        </div>
                      </div>

                      <CardTitle className="text-sm md:text-base line-clamp-2">
                        {tut.title}
                      </CardTitle>

                      <CardDescription className="text-[11px] text-muted-foreground">
                        {tut.category === "basics"
                          ? "Basics"
                          : tut.category === "advanced"
                          ? "Advanced craft"
                          : "End‑to‑end workflow"}
                        {" • "}
                        {tut.stepsCount} steps
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="flex flex-col gap-3 pb-4 flex-1">
                      <p className="text-xs md:text-sm text-foreground/80 line-clamp-4">
                        {tut.description}
                      </p>

                      <div className="mt-auto flex flex-col gap-2">
                        <Link to={`/tutorials/${tut.slug}`}>
                          <Button
                            type="button"
                            size="sm"
                            className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-[11px] px-4"
                          >
                            Open tutorial
                          </Button>
                        </Link>

                        <p className="text-[11px] text-muted-foreground">
                          You’ll see a breakdown with concrete prompts, scene
                          examples, and suggested settings.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
