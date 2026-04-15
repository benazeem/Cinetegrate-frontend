import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

type ExampleType = "short" | "ad" | "trailer" | "story";

interface ExampleItem {
  id: string;
  title: string;
  type: ExampleType;
  durationSeconds: number;
  thumbnail: string;
  tags: string[];
  prompt: string;
}

const EXAMPLES: ExampleItem[] = [
  {
    id: "neon-whale",
    title: "Neon City Whale",
    type: "short",
    durationSeconds: 45,
    thumbnail:
      "https://images.pexels.com/photos/3404200/pexels-photo-3404200.jpeg?auto=compress&cs=tinysrgb&w=1200",
    tags: ["cinematic", "sci‑fi", "emotional"],
    prompt:
      "A lonely kid on a rooftop in a flooded neon city witnesses a giant cosmic whale rising from the water between skyscrapers.",
  },
  {
    id: "street-food",
    title: "Midnight Street Food Ad",
    type: "ad",
    durationSeconds: 20,
    thumbnail:
      "https://images.pexels.com/photos/1399899/pexels-photo-1399899.jpeg?auto=compress&cs=tinysrgb&w=1200",
    tags: ["ad", "food", "fast‑cut"],
    prompt:
      "Fast‑cut shots of sizzling street food at night, neon reflections, slow‑motion close‑ups, and a bold tagline at the end.",
  },
  {
    id: "portal-trailer",
    title: "The Portal in the Parking Lot",
    type: "trailer",
    durationSeconds: 60,
    thumbnail:
      "https://images.pexels.com/photos/799443/pexels-photo-799443.jpeg?auto=compress&cs=tinysrgb&w=1200",
    tags: ["trailer", "mystery", "thriller"],
    prompt:
      "A normal parking lot where one car door opens into other dimensions. Each cut reveals a stranger world, until something steps out.",
  },
  {
    id: "forest-memory",
    title: "Forgotten Forest Memory",
    type: "story",
    durationSeconds: 35,
    thumbnail:
      "https://images.pexels.com/photos/2387793/pexels-photo-2387793.jpeg?auto=compress&cs=tinysrgb&w=1200",
    tags: ["fantasy", "dreamy"],
    prompt:
      "A character walks through a misty forest where each tree trunk plays back a different memory as glowing holograms.",
  },
  {
    id: "coffee-loop",
    title: "Looping Coffee Reel",
    type: "short",
    durationSeconds: 12,
    thumbnail:
      "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=1200",
    tags: ["loop", "aesthetic"],
    prompt:
      "A seamless loop of coffee being poured in slow motion, light rays through a window, and soft dust particles drifting in the air.",
  },
];

const FILTERS: { id: "all" | ExampleType; label: string }[] = [
  { id: "all", label: "All" },
  { id: "short", label: "Shorts" },
  { id: "ad", label: "Ads" },
  { id: "trailer", label: "Trailers" },
  { id: "story", label: "Stories" },
];

export function Examples() {
  const [filter, setFilter] = useState<"all" | ExampleType>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleExamples = useMemo(
    () =>
      filter === "all"
        ? EXAMPLES
        : EXAMPLES.filter((ex) => ex.type === filter),
    [filter]
  );

  function handleCopyPrompt(example: ExampleItem) {
    navigator.clipboard
      .writeText(example.prompt)
      .then(() => {
        setCopiedId(example.id);
        setTimeout(() => setCopiedId(null), 1500);
      })
      .catch(() => {
        // ignore clipboard error
      });
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="pt-16 pb-10">
        {/* Hero */}
        <section className="border-b border-slate-800 bg-gradient-to-b from-sky-500/20 via-slate-950 to-slate-950">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-6">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.25em] text-accent">
                Examples
              </p>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                Steal these ideas and prompts.
              </h1>
              <p className="text-sm md:text-base text-muted-foreground max-w-xl">
                Browse ready‑to‑use examples for shorts, ads, trailers, and
                stories. Copy a prompt, tweak the details, and generate your own
                Imagine Reels video in seconds.
              </p>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2 text-[11px]">
              <span className="self-center text-muted-foreground mr-1">
                Filter by type:
              </span>
              {FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() =>
                      setFilter(f.id as typeof filter)
                    }
                    className={[
                      "px-3 py-1 rounded-full border transition-colors",
                      active
                        ? "border-accent bg-accent/20 text-accent"
                        : "border-border bg-card/70 text-muted-foreground hover:border-border",
                    ].join(" ")}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Examples grid */}
        <section className="bg-card">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10">
            {visibleExamples.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No examples yet for this filter.
              </p>
            ) : (
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {visibleExamples.map((ex) => (
                  <Card
                    key={ex.id}
                    className="border-border bg-card text-card-foreground flex flex-col overflow-hidden"
                  >
                    {/* Thumbnail */}
                    <div className="relative aspect-video w-full overflow-hidden">
                      <img
                        src={ex.thumbnail}
                        alt={ex.title}
                        className="h-full w-full object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/0" />
                      <div className="absolute bottom-2 left-2 flex items-center gap-2 text-[11px]">
                        <span className="inline-flex items-center rounded-full bg-black/60 px-2 py-0.5">
                          ~{ex.durationSeconds}s
                        </span>
                        <span className="inline-flex items-center rounded-full bg-black/40 px-2 py-0.5 capitalize">
                          {ex.type}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <CardHeader className="space-y-1">
                      <CardTitle className="text-sm md:text-base line-clamp-2">
                        {ex.title}
                      </CardTitle>
                      <CardDescription className="text-[11px] text-muted-foreground">
                        {ex.tags.map((tag) => (
                          <span
                            key={tag}
                            className="mr-1 rounded-full bg-muted px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="flex flex-col gap-3 flex-1 pb-4">
                      <p className="text-xs md:text-sm text-foreground/80 line-clamp-3">
                        {ex.prompt}
                      </p>

                      <div className="mt-auto flex flex-col gap-2">
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => handleCopyPrompt(ex)}
                          className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-[11px] px-4"
                        >
                          {copiedId === ex.id
                            ? "Copied!"
                            : "Use this prompt"}
                        </Button>

                        <p className="text-[11px] text-muted-foreground">
                          Paste into the “New video” page as your starting
                          idea, then adjust the details, tone, or style.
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
