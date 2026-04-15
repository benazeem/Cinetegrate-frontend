import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

export function AddNew() {
  const [duration, setDuration] = useState<number[]>([45]);
  const [characters, setCharacters] = useState<number[]>([2]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // TODO: call backend API:
    // 1. POST /api/videos -> create project
    // 2. trigger story + scene generation
    // Fake delay for now:
    setTimeout(() => {
      setLoading(false);
      // navigate to /app/projects or /app/:id later
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* header is global, so just offset main if header is sticky */}
      <main className="pt-16">
        <section className="border-b border-slate-800 bg-linear-to-b from-sky-500/15 via-slate-950 to-slate-950">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.25em] text-sky-300/80">
                  New project
                </p>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                  Create a new{" "}
                  <span className="text-sky-400">ImagineReels</span> video.
                </h1>
                <p className="text-sm md:text-base text-slate-300 max-w-xl">
                  Describe your idea, choose duration and style, and let the
                  pipeline handle story, scenes, images, and final render.
                </p>
              </div>

              <div className="flex flex-col items-start md:items-end gap-1 text-xs text-slate-400">
                <p>✨ Idea → Story → Scenes → Frames → Video</p>
                <p className="text-[11px]">
                  You can tweak scenes and prompts later before rendering.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-950">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10 grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            {/* LEFT: Form */}
            <form
              onSubmit={handleSubmit}
              className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 md:p-6 shadow-lg shadow-black/40"
            >
              {/* Title + type row */}
              <div className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1.2fr)]">
                <div className="space-y-1.5">
                  <label
                    htmlFor="title"
                    className="text-xs font-medium text-slate-200"
                  >
                    Project title
                  </label>
                  <Input
                    id="title"
                    required
                    placeholder="Neon City Whale – flooded skyline at night"
                    className="bg-slate-950/60 border-slate-700 text-sm text-slate-100 placeholder:text-slate-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-200">
                    Video type
                  </label>
                  <Select defaultValue="cinematic-short">
                    <SelectTrigger className="bg-slate-950/60 border-slate-700 text-xs text-slate-100">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-700">
                      <SelectItem value="cinematic-short">
                        Cinematic short
                      </SelectItem>
                      <SelectItem value="story-reel">
                        Story reel (vertical)
                      </SelectItem>
                      <SelectItem value="explainer">
                        Explainer / concept
                      </SelectItem>
                      <SelectItem value="storyboard-only">
                        Storyboard only
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label
                  htmlFor="description"
                  className="text-xs font-medium text-slate-200"
                >
                  Basic description / prompt
                </label>
                <Textarea
                  id="description"
                  required
                  rows={4}
                  className="bg-slate-950/60 border-slate-700 text-sm text-slate-100 placeholder:text-slate-500 resize-y"
                  placeholder='Example: "A kid on a rooftop in a flooded neon city who discovers a massive glowing whale swimming between skyscrapers. Moody, emotional, slow camera moves."'
                />
                <p className="text-[11px] text-slate-500">
                  Write like you’re describing the movie to a friend. We’ll
                  handle the story structure.
                </p>
              </div>

              {/* Duration + characters */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-medium text-slate-200">
                      Target duration (seconds)
                    </label>
                    <span className="text-[11px] text-slate-400">
                      ~{duration[0]} sec
                    </span>
                  </div>
                  <Slider
                    value={duration}
                    min={15}
                    max={120}
                    step={5}
                    onValueChange={setDuration}
                    className="mt-1"
                  />
                  <p className="text-[11px] text-slate-500">
                    Affects number of scenes and pacing in the generated story.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-medium text-slate-200">
                      Number of main characters
                    </label>
                    <span className="text-[11px] text-slate-400">
                      {characters[0]} character{characters[0] !== 1 && "s"}
                    </span>
                  </div>
                  <Slider
                    value={characters}
                    min={1}
                    max={5}
                    step={1}
                    onValueChange={setCharacters}
                    className="mt-1"
                  />
                  <p className="text-[11px] text-slate-500">
                    Helps the AI keep track of who is who across scenes.
                  </p>
                </div>
              </div>

              {/* Style + aspect ratio */}
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-200">
                    Visual style
                  </label>
                  <Select defaultValue="cinematic">
                    <SelectTrigger className="bg-slate-950/60 border-slate-700 text-xs text-slate-100">
                      <SelectValue placeholder="Select style" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-700">
                      <SelectItem value="cinematic">Cinematic realistic</SelectItem>
                      <SelectItem value="anime">Anime / stylized</SelectItem>
                      <SelectItem value="ghibli">Ghibli‑inspired</SelectItem>
                      <SelectItem value="noir">Noir / high contrast</SelectItem>
                      <SelectItem value="painterly">Painterly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-200">
                    Aspect ratio
                  </label>
                  <Select defaultValue="9-16">
                    <SelectTrigger className="bg-slate-950/60 border-slate-700 text-xs text-slate-100">
                      <SelectValue placeholder="Select ratio" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-700">
                      <SelectItem value="9-16">9:16 (vertical reel)</SelectItem>
                      <SelectItem value="16-9">16:9 (YouTube)</SelectItem>
                      <SelectItem value="1-1">1:1 (square)</SelectItem>
                      <SelectItem value="21-9">21:9 (ultra‑wide)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-200">
                    Tone / pacing
                  </label>
                  <Select defaultValue="slow">
                    <SelectTrigger className="bg-slate-950/60 border-slate-700 text-xs text-slate-100">
                      <SelectValue placeholder="Select tone" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-700">
                      <SelectItem value="slow">Slow & atmospheric</SelectItem>
                      <SelectItem value="balanced">Balanced</SelectItem>
                      <SelectItem value="fast">Fast & punchy</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Options row */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/60 px-3 py-3">
                  <Switch id="auto-scenes" defaultChecked />
                  <div className="space-y-0.5">
                    <label
                      htmlFor="auto-scenes"
                      className="text-xs font-medium text-slate-200"
                    >
                      Auto‑generate scenes
                    </label>
                    <p className="text-[11px] text-slate-500">
                      Let GPT decide number of scenes based on duration.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/60 px-3 py-3">
                  <Switch id="generate-images" defaultChecked />
                  <div className="space-y-0.5">
                    <label
                      htmlFor="generate-images"
                      className="text-xs font-medium text-slate-200"
                    >
                      Generate images automatically
                    </label>
                    <p className="text-[11px] text-slate-500">
                      Create image prompts + call Grok Imagine for each scene.
                    </p>
                  </div>
                </div>
              </div>

              {/* Submit */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2">
                <Button
                  type="submit"
                  disabled={loading}
                  className="rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold px-6"
                >
                  {loading ? "Setting up project..." : "Generate story & scenes"}
                </Button>
                <p className="text-[11px] text-slate-500">
                  Next step: review scenes, edit prompts, then generate images &
                  render the final video.
                </p>
              </div>
            </form>

            {/* RIGHT: Preview / Summary */}
            <aside className="space-y-4">
              <Card className="border-slate-800 bg-slate-900/70 text-slate-100">
                <CardHeader>
                  <CardTitle className="text-sm">Pipeline preview</CardTitle>
                  <CardDescription className="text-xs text-slate-400">
                    How ImagineReels will process this project.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-xs text-slate-300">
                  <Step
                    label="1. Story & beats"
                    text="Generate a full story arc and emotional beats from your description."
                  />
                  <Step
                    label="2. Scene breakdown"
                    text="Split into numbered scenes with timings and camera directions."
                  />
                  <Step
                    label="3. Image prompts"
                    text="Convert scenes into detailed prompts for Grok Imagine."
                  />
                  <Step
                    label="4. Frame generation"
                    text="Call image API for each scene and store results in the project."
                  />
                  <Step
                    label="5. Video render"
                    text="Stitch frames using ffmpeg with pacing based on your duration."
                  />
                </CardContent>
              </Card>

              <Card className="border-slate-800 bg-slate-900/70 text-slate-100">
                <CardHeader>
                  <CardTitle className="text-sm">Tips for better results</CardTitle>
                  <CardDescription className="text-xs text-slate-400">
                    Small tweaks to your prompt can make a big difference.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-xs text-slate-300">
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Mention time of day, mood, and setting clearly.</li>
                    <li>
                      Describe 1–3 key visual elements you always want to see.
                    </li>
                    <li>
                      If characters matter, describe their look and role briefly.
                    </li>
                    <li>
                      Use &quot;slow&quot; or &quot;fast&quot; pacing that matches
                      your story energy.
                    </li>
                  </ul>
                </CardContent>
                <CardFooter className="text-[11px] text-slate-500">
                  You can always regenerate scenes or individual images later.
                </CardFooter>
              </Card>
            </aside>
          </div>
        </section>
      </main>
    </div>
  );
}

/* Small helper component */

function Step({ label, text }: { label: string; text: string }) {
  return (
    <div className="flex gap-2">
      <div className="mt-[3px] h-1.5 w-1.5 rounded-full bg-sky-400" />
      <div>
        <p className="font-medium text-[11px] text-slate-100">{label}</p>
        <p className="text-[11px] text-slate-400">{text}</p>
      </div>
    </div>
  );
}
