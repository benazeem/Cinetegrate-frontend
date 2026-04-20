import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { Button } from "@/components/ui/button";
import { SceneCard } from "@/components/scenes/SceneCard";
import type { Scene, ImageStatus } from "@/types/scene.types";

type Mode = "new" | "existing"; // new = full editing, existing = preview only

interface ScenesPageProps {
  mode: Mode;
}

type PageStatus = "idle" | "loading" | "regenerating-scene" | "bulk-images";

export function Scenes({ mode }: ScenesPageProps) {
  const { projectId } = useParams<{ projectId: string }>();

  const [status, setStatus] = useState<PageStatus>("loading");
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [editingSceneId, setEditingSceneId] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<Record<string, Scene>>({});
  const [busyImageSceneId, setBusyImageSceneId] = useState<string | null>(null);
  const [favourites, setFavourites] = useState<Record<string, boolean>>({});

  const [meta] = useState({
    title: "Neon City Whale",
    duration: 45,
  });

  const readOnly = mode === "existing";
  const loading = status === "loading";
  const bulkRunning = status === "bulk-images";

  // Load scenes from backend
  useEffect(() => {
    async function fetchScenes() {
      setStatus("loading");
      try {
        // TODO: replace with real API call based on mode
        //   /api/projects/:id/scenes (new)
        //   /api/projects/:id/scenes?readonly=1 (existing)

        const totalDuration = meta.duration;
        const nowIso = new Date().toISOString();
        const storyId = projectId ?? "";
        const baseScenes: Scene[] = [
          {
            id: "1",
            storyId,
            order: 1,
            index: 1,
            title: "Rooftop in a Drowned City",
            status: readOnly ? ("ready" as ImageStatus) : "not-generated",
            durationSeconds: Math.round(totalDuration * 0.18),
            duration: Math.round(totalDuration * 0.18),
            description:
              "A kid sits on a cluttered rooftop above a flooded neon city, watching holographic ads flicker on the water below. Distant thunder rumbles as slow rain begins.",
            imagePrompt:
              "cinematic shot of a small child on a messy rooftop, flooded futuristic city below, neon signs reflecting in dark water, light rain, moody teal and magenta lighting, high detail, 24mm lens, film grain",
            videoPrompt: null,
            narrativeRole: "standard",
            authorType: "user",
            active: true,
            activeAsset: null,
            createdAt: nowIso,
            updatedAt: nowIso,
            importance: "medium",
            imageUrl: readOnly
              ? "https://images.pexels.com/photos/3404200/pexels-photo-3404200.jpeg?auto=compress&cs=tinysrgb&w=800"
              : null,
            imageStatus: readOnly ? ("ready" as ImageStatus) : "not-generated",
          },
          {
            id: "2",
            storyId,
            order: 2,
            index: 2,
            title: "Silence Before the Glow",
            status: readOnly ? ("ready" as ImageStatus) : "not-generated",
            durationSeconds: Math.round(totalDuration * 0.22),
            duration: Math.round(totalDuration * 0.22),
            description:
              "The city power surges and all neon lights snap off at once. The soundscape cuts to a heavy, echoing silence. The kid leans forward, sensing something coming.",
            imagePrompt:
              "wide shot of dark futuristic city suddenly blacked out, only moonlight and faint rain visible, child silhouette at foreground, tense atmosphere, subtle volumetric fog",
            videoPrompt: null,
            narrativeRole: "standard",
            authorType: "user",
            active: true,
            activeAsset: null,
            createdAt: nowIso,
            updatedAt: nowIso,
            importance: "medium",
            imageUrl: readOnly
              ? "https://images.pexels.com/photos/3404200/pexels-photo-3404200.jpeg?auto=compress&cs=tinysrgb&w=800"
              : null,
            imageStatus: readOnly ? ("ready" as ImageStatus) : "not-generated",
          },
          {
            id: "3",
            storyId,
            order: 3,
            index: 3,
            title: "The Whale Emerges",
            status: readOnly ? ("ready" as ImageStatus) : "not-generated",
            durationSeconds: Math.round(totalDuration * 0.32),
            duration: Math.round(totalDuration * 0.32),
            description:
              "The water between skyscrapers begins to glow. A massive translucent whale rises slowly from the depths, its body filled with stars and drifting constellations.",
            imagePrompt:
              "epic cinematic shot of a giant translucent cosmic whale emerging between skyscrapers in a flooded neon city, body made of galaxies and constellations, water glowing, ultra wide angle, highly detailed",
            videoPrompt: null,
            narrativeRole: "standard",
            authorType: "user",
            active: true,
            activeAsset: null,
            createdAt: nowIso,
            updatedAt: nowIso,
            importance: "high",
            imageUrl: readOnly
              ? "https://images.pexels.com/photos/3404200/pexels-photo-3404200.jpeg?auto=compress&cs=tinysrgb&w=800"
              : null,
            imageStatus: readOnly ? ("ready" as ImageStatus) : "not-generated",
          },
        ];

        setScenes(baseScenes);
        setStatus("idle");
      } catch (err) {
        console.error(err);
        setStatus("idle");
      }
    }

    fetchScenes();
  }, [projectId, meta.duration, mode, readOnly]);

  /* ========= helpers ========= */

  function startEditing(id: string) {
    if (readOnly) return;
    const scene = scenes.find((s) => s.id === id);
    if (!scene) return;
    setEditingSceneId(id);
    setDrafts((prev) => ({ ...prev, [id]: { ...scene } }));
  }

  function cancelEditing(id: string) {
    setEditingSceneId((prev) => (prev === id ? null : prev));
    setDrafts((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  }

  function updateDraft(id: string, patch: Partial<Scene>) {
    if (readOnly) return;
    setDrafts((prev) => ({
      ...prev,
      [id]: { ...(prev[id] ?? scenes.find((s) => s.id === id)!), ...patch },
    }));
    // also optimistically update list while editing
    setScenes((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...patch } : s))
    );
  }

  async function saveScene(id: string) {
    if (readOnly) return;
    const draft = drafts[id];
    if (!draft) return;
    try {
      // TODO: PUT /api/projects/:projectId/scenes/:id
      setScenes((prev) => prev.map((s) => (s.id === id ? { ...draft } : s)));
      cancelEditing(id);
    } catch (err) {
      console.error(err);
    }
  }

  async function regenerateScene(id: string) {
    if (readOnly) return;
    const scene = scenes.find((s) => s.id === id);
    if (!scene) return;

    setStatus("regenerating-scene");
    try {
      // TODO: POST /api/projects/:id/scenes/:sceneId/regenerate
      const updated: Scene = {
        ...scene,
        description:
          scene.description +
          "\n\n[Regenerated: added subtle extra atmospheric detail.]",
        imagePrompt:
          scene.imagePrompt +
          ", slightly more atmospheric fog, refined lighting",
      };
      setScenes((prev) => prev.map((s) => (s.id === id ? updated : s)));
    } catch (err) {
      console.error(err);
    } finally {
      setStatus("idle");
    }
  }

  async function generateImage(id: string, _isRegenerate = false) {
    if (readOnly) return;
    const scene = scenes.find((s) => s.id === id);
    if (!scene) return;

    setBusyImageSceneId(id);
    setScenes((prev) =>
      prev.map((s) => (s.id === id ? { ...s, imageStatus: "generating" } : s))
    );

    try {
      // TODO: call image backend
      const fakeUrl =
        "https://images.pexels.com/photos/3404200/pexels-photo-3404200.jpeg?auto=compress&cs=tinysrgb&w=800";

      setScenes((prev) =>
        prev.map((s) =>
          s.id === id ? { ...s, imageUrl: fakeUrl, imageStatus: "ready" } : s
        )
      );
    } catch (err) {
      console.error(err);
      setScenes((prev) =>
        prev.map((s) => (s.id === id ? { ...s, imageStatus: "error" } : s))
      );
    } finally {
      setBusyImageSceneId(null);
    }
  }

  function toggleFavourite(id: string) {
    setFavourites((prev) => ({ ...prev, [id]: !prev[id] }));
    // TODO: POST /api/favourites
  }

  async function generateAllImages() {
    if (readOnly) return;
    setStatus("bulk-images");

    // simple sequential loop – you can later parallelise or queue
    for (const scene of scenes) {
      // skip if already ready
      if (scene.imageStatus === "ready") continue;
      await generateImage(scene.id, false);
    }

    setStatus("idle");
  }

  /* ========= render ========= */

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <main className="pt-16">
        {/* Hero */}
        <section className="border-b border-slate-800 bg-linear-to-b from-sky-500/15 via-slate-950 to-slate-950">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.25em] text-sky-300/80">
                  {readOnly ? "Scenes preview" : "Step 2 · Scenes & Images"}
                </p>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                  {readOnly
                    ? "Browse scenes from this project."
                    : "Edit scenes and generate frames in one place."}
                </h1>
                <p className="text-sm md:text-base text-slate-300 max-w-xl">
                  {readOnly
                    ? "Use favourites to save reusable scenes for future projects."
                    : "Tweak text, adjust prompts, and generate scene images before rendering the final video."}
                </p>
              </div>

              <div className="flex flex-col items-start md:items-end gap-2 text-xs text-slate-400">
                <div className="text-right space-y-1">
                  <p className="font-medium text-slate-200">{meta.title}</p>
                  <p>
                    ~{meta.duration}s total · {scenes.length} scenes
                  </p>
                  {projectId && (
                    <p className="text-[11px] text-slate-500">
                      Project ID:{" "}
                      <span className="text-slate-400">{projectId}</span>
                    </p>
                  )}
                </div>

                {!readOnly && (
                  <Button
                    type="button"
                    size="sm"
                    disabled={bulkRunning || scenes.length === 0}
                    onClick={generateAllImages}
                    className="rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs px-4"
                  >
                    {bulkRunning
                      ? "Generating all images…"
                      : "Generate all scene images"}
                  </Button>
                )}

                {loading && (
                  <p className="text-[11px] text-sky-300">Loading scenes…</p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Body */}
        <section className="bg-slate-950">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-5">
            {scenes.length === 0 && !loading && (
              <p className="text-sm text-slate-400">
                No scenes found for this project.
              </p>
            )}

            {scenes.map((scene) => {
              const isEditing = !readOnly && editingSceneId === scene.id;
              const draft = drafts[scene.id] ?? scene;

              return (
                <SceneCard
                  key={scene.id}
                  scene={draft}
                  isEditing={isEditing}
                  readOnly={readOnly}
                  canFavourite
                  isFavourite={!!favourites[scene.id]}
                  busyScene={status === "regenerating-scene"}
                  busyImage={busyImageSceneId === scene.id}
                  onChange={
                    readOnly
                      ? undefined
                      : (patch) => {
                          // special: first click on "Edit scene" uses onChange({})
                          if (!isEditing && Object.keys(patch).length === 0) {
                            startEditing(scene.id);
                          } else {
                            updateDraft(scene.id, patch);
                          }
                        }
                  }
                  onSave={readOnly ? undefined : () => saveScene(scene.id)}
                  onCancel={
                    readOnly ? undefined : () => cancelEditing(scene.id)
                  }
                  onRegenerateScene={
                    readOnly ? undefined : () => regenerateScene(scene.id)
                  }
                  onGenerateImage={
                    readOnly
                      ? undefined
                      : (isRegenerate) => generateImage(scene.id, isRegenerate)
                  }
                  onToggleFavourite={() => toggleFavourite(scene.id)}
                />
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
