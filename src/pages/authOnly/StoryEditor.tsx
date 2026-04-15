import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

type Status = "idle" | "loading" | "saving" | "regenerating";

export function StoryEditor() {
  const { projectId } = useParams<{ projectId: string }>();

  const [originalStory, setOriginalStory] = useState("");
  const [editedStory, setEditedStory] = useState("");
  const [status, setStatus] = useState<Status>("loading");

  // You can also load metadata from backend (duration, type, etc.)
  const [meta] = useState({
    title: "Neon City Whale",
    duration: 45,
    type: "Cinematic short",
    characters: 2,
  });

  // Load generated story from API when page mounts
  useEffect(() => {
    async function fetchStory() {
      try {
        setStatus("loading");

        // TODO: replace with real API call, e.g.
        // const res = await fetch(`/api/projects/${projectId}/story`);
        // const data = await res.json();
        // setOriginalStory(data.story);
        // setEditedStory(data.story);

        // For now, use a placeholder story
        const fakeStory = [
          "In a flooded neon city, a lonely rooftop becomes a child's entire world.",
          "Every night, the kid watches holographic ads flicker against the dark water below.",
          "One evening, the lights go out. In the silence, the water begins to glow.",
          "A massive, translucent whale rises between the skyscrapers, its body made of drifting constellations.",
          "As it swims past, the city reflects in its surface like broken memories.",
          "The kid reaches out a hand—and for a moment, the whale turns its eye toward them, recognizing a kindred loneliness.",
        ].join("\n\n");

        setOriginalStory(fakeStory);
        setEditedStory(fakeStory);
        setStatus("idle");
      } catch (err) {
        console.error(err);
        setStatus("idle");
      }
    }

    fetchStory();
  }, [projectId]);

  const isDirty = editedStory !== originalStory;

  async function handleSave() {
    setStatus("saving");
    try {
      // TODO: POST updated story to backend
      // await fetch(`/api/projects/${projectId}/story`, {
      //   method: "PUT",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ story: editedStory }),
      // });

      setOriginalStory(editedStory);
    } catch (err) {
      console.error(err);
    } finally {
      setStatus("idle");
    }
  }

  async function handleRegenerate() {
    setStatus("regenerating");
    try {
      // TODO: call backend to regenerate story from base idea
      // const res = await fetch(`/api/projects/${projectId}/regenerate-story`, { method: "POST" });
      // const data = await res.json();
      // setOriginalStory(data.story);
      // setEditedStory(data.story);

      // For now simulate a slightly tweaked story
      const regenerated =
        originalStory +
        "\n\n[Regenerated: added a new emotional beat at the end.]";
      setOriginalStory(regenerated);
      setEditedStory(regenerated);
    } catch (err) {
      console.error(err);
    } finally {
      setStatus("idle");
    }
  }

  function handleReset() {
    setEditedStory(originalStory);
  }

  const loading = status === "loading";
  const saving = status === "saving";
  const regenerating = status === "regenerating";

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <main className="pt-16">
        {/* Hero / Title */}
        <section className="border-b border-slate-800 bg-linear-to-b from-sky-500/15 via-slate-950 to-slate-950">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.25em] text-sky-300/80">
                  Story · Scene foundation
                </p>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                  Refine your story before we break it into scenes.
                </h1>
                <p className="text-sm md:text-base text-slate-300 max-w-xl">
                  This is the narrative that will be used to generate scene
                  descriptions, image prompts, and eventually each frame of your
                  video.
                </p>
              </div>

              <div className="flex flex-col items-start md:items-end gap-1 text-xs text-slate-400">
                <p className="font-medium text-slate-200">{meta.title}</p>
                <p>
                  {meta.duration}s · {meta.type} · {meta.characters} character
                  {meta.characters !== 1 && "s"}
                </p>
                {projectId && (
                  <p className="text-[11px] text-slate-500">
                    Project ID:{" "}
                    <span className="text-slate-400">{projectId}</span>
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Main content */}
        <section className="bg-slate-950">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10 grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            {/* LEFT: Story editor */}
            <Card className="border-slate-800 bg-slate-900/70 text-slate-100">
              <CardHeader className="flex flex-row items-center justify-between gap-3">
                <div className="space-y-1">
                  <CardTitle className="text-sm md:text-base">
                    Story draft
                  </CardTitle>
                  <CardDescription className="text-xs text-slate-400">
                    Edit, rewrite, or polish the generated story. We’ll use this
                    version for scene generation.
                  </CardDescription>
                </div>
                {loading && (
                  <span className="text-[11px] text-sky-300">
                    Loading story…
                  </span>
                )}
              </CardHeader>

              <CardContent>
                <div className="space-y-2">
                  <Textarea
                    value={editedStory}
                    onChange={(e) => setEditedStory(e.target.value)}
                    rows={18}
                    className="min-h-80 bg-slate-950/60 border-slate-700 text-sm text-slate-100 placeholder:text-slate-500 resize-y"
                    placeholder="Your generated story will appear here..."
                    disabled={loading || regenerating}
                  />
                  <p className="text-[11px] text-slate-500">
                    Tips: keep the story linear, avoid camera directions here.
                    Focus on emotion, beats, and what happens. Shots come later.
                  </p>
                </div>
              </CardContent>

              <CardFooter className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    onClick={handleSave}
                    disabled={loading || saving || !isDirty}
                    className="rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold px-5 text-sm"
                  >
                    {saving ? "Saving..." : isDirty ? "Save changes" : "Saved"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleReset}
                    disabled={loading || !isDirty}
                    className="rounded-full border-slate-600 bg-slate-950/70 text-slate-100 hover:bg-slate-900 text-xs px-4"
                  >
                    Reset to generated
                  </Button>
                </div>
                <p className="text-[11px] text-slate-500">
                  After saving, you can move on to scene generation and visual
                  prompts.
                </p>
              </CardFooter>
            </Card>

            {/* RIGHT: Actions / context */}
            <div className="space-y-4">
              <Card className="border-slate-800 bg-slate-900/70 text-slate-100">
                <CardHeader>
                  <CardTitle className="text-sm">AI regeneration</CardTitle>
                  <CardDescription className="text-xs text-slate-400">
                    Let the model rewrite the story from your original idea if
                    you’re not happy with this version.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-xs text-slate-300">
                  <p>
                    Regeneration will overwrite the current story with a new
                    version. You can still edit it afterwards.
                  </p>
                  <ul className="list-disc pl-4 space-y-1 text-slate-400">
                    <li>Uses your original project prompt and settings</li>
                    <li>Can change pacing, scenes, and emotional beats</li>
                    <li>Great if the first draft feels too generic or flat</li>
                  </ul>
                </CardContent>
                <CardFooter className="flex flex-col gap-2">
                  <Button
                    type="button"
                    onClick={handleRegenerate}
                    disabled={loading || regenerating}
                    variant="outline"
                    className="rounded-full border-sky-500/60 text-sky-200 hover:bg-slate-900 text-sm"
                  >
                    {regenerating
                      ? "Regenerating story..."
                      : "Regenerate with AI"}
                  </Button>
                  <p className="text-[11px] text-slate-500">
                    You may want to copy your current version somewhere if
                    you’re unsure about losing it.
                  </p>
                </CardFooter>
              </Card>

              <Card className="border-slate-800 bg-slate-900/70 text-slate-100">
                <CardHeader>
                  <CardTitle className="text-sm">
                    What makes a good story here?
                  </CardTitle>
                  <CardDescription className="text-xs text-slate-400">
                    The better the story, the better the scenes and images.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-xs text-slate-300">
                  <ul className="list-disc pl-4 space-y-1">
                    <li>
                      Clearly establish the setting in the first paragraph.
                    </li>
                    <li>Introduce main characters early with 1–2 details.</li>
                    <li>
                      Keep events in chronological order, avoid flashbacks.
                    </li>
                    <li>Use strong visual language (light, color, motion).</li>
                    <li>End with a clear emotional beat or change.</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
