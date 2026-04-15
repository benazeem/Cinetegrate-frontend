import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

const BASE_URL = "https://api.imaginereels.com/v1";

export function ApiPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <main className="pt-16 pb-10">
        {/* Hero */}
        <section className="border-b border-slate-800 bg-linear-to-b from-sky-500/20 via-slate-950 to-slate-950">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-6">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.25em] text-sky-300/80">
                API / Developers
              </p>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                Build on top of ImagineReels.
              </h1>
              <p className="text-sm md:text-base text-slate-300 max-w-2xl">
                Use the ImagineReels API to programmatically create projects,
                generate stories & scenes, render images, and export final
                videos from your own apps, backends, or automations.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 text-[11px]">
              <Button
                size="sm"
                className="rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs"
              >
                Go to API keys (in settings)
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="rounded-full border-slate-700 bg-slate-950/70 text-xs"
                onClick={() => {
                  const el = document.getElementById("quick-start");
                  el?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                View quickstart
              </Button>
            </div>
          </div>
        </section>

        {/* Body */}
        <section className="bg-slate-950">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-6">
            {/* Auth & base URL */}
            <Card className="border-slate-800 bg-slate-900/80">
              <CardHeader>
                <CardTitle className="text-sm md:text-base">
                  Authentication & base URL
                </CardTitle>
                <CardDescription className="text-xs text-slate-400">
                  All requests use JSON over HTTPS with Bearer tokens. You can
                  create and rotate keys from the Settings → API section.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-xs md:text-sm text-slate-200">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-1">
                    <p className="font-medium">Base URL</p>
                    <div className="rounded-lg bg-slate-950/80 border border-slate-800 px-3 py-2 font-mono text-[11px] text-sky-200">
                      {BASE_URL}
                    </div>
                    <p className="text-[11px] text-slate-500">
                      All endpoints documented below are relative to this base.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <p className="font-medium">Auth header</p>
                    <div className="rounded-lg bg-slate-950/80 border border-slate-800 px-3 py-2 font-mono text-[11px] text-sky-200 break-all">
                      Authorization: Bearer <span className="opacity-70">{`IMR_API_KEY`}</span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Never expose your secret key in client‑side code or
                      public repos.
                    </p>
                  </div>
                </div>

                <div className="space-y-1" id="quick-start">
                  <p className="font-medium">Quickstart: create project</p>
                  <div className="rounded-lg bg-slate-950/90 border border-slate-800 px-3 py-3 overflow-auto">
                    <pre className="font-mono text-[11px] leading-relaxed text-slate-200">
{`curl -X POST "${BASE_URL}/projects" \\
  -H "Authorization: Bearer IMR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "title": "Neon City Whale",
    "idea": "A kid on a rooftop in a flooded neon city sees a cosmic whale.",
    "duration_seconds": 45,
    "aspect_ratio": "9:16"
  }'`}
                    </pre>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Core endpoints */}
            <Card className="border-slate-800 bg-slate-900/80">
              <CardHeader>
                <CardTitle className="text-sm md:text-base">
                  Core endpoints overview
                </CardTitle>
                <CardDescription className="text-xs text-slate-400">
                  These are the main endpoints used by the ImagineReels app
                  itself. More detailed docs can live in a versioned API spec
                  later.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-xs md:text-sm text-slate-200">
                <div className="grid gap-3 md:grid-cols-2">
                  {/* Projects */}
                  <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3 space-y-2">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400">
                      Projects
                    </p>
                    <div className="space-y-1 font-mono text-[11px] text-sky-200">
                      <p>
                        <span className="text-emerald-300">POST</span>{" "}
                        /projects
                      </p>
                      <p>
                        <span className="text-blue-300">GET</span>{" "}
                        /projects
                      </p>
                      <p>
                        <span className="text-blue-300">GET</span>{" "}
                        /projects/:project_id
                      </p>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Create and list projects. A project groups story, scenes,
                      images, audio, and final outputs.
                    </p>
                  </div>

                  {/* Story */}
                  <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3 space-y-2">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400">
                      Story
                    </p>
                    <div className="space-y-1 font-mono text-[11px] text-sky-200">
                      <p>
                        <span className="text-emerald-300">POST</span>{" "}
                        /projects/:project_id/story:generate
                      </p>
                      <p>
                        <span className="text-blue-300">GET</span>{" "}
                        /projects/:project_id/story
                      </p>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Turn a short idea into a structured story. You can store
                      your own text and skip AI story generation if you prefer.
                    </p>
                  </div>

                  {/* Scenes */}
                  <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3 space-y-2">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400">
                      Scenes
                    </p>
                    <div className="space-y-1 font-mono text-[11px] text-sky-200">
                      <p>
                        <span className="text-emerald-300">POST</span>{" "}
                        /projects/:project_id/scenes:generate
                      </p>
                      <p>
                        <span className="text-blue-300">GET</span>{" "}
                        /projects/:project_id/scenes
                      </p>
                      <p>
                        <span className="text-amber-300">PATCH</span>{" "}
                        /projects/:project_id/scenes/:scene_id
                      </p>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Break a story into beats with duration and importance
                      levels. Scenes map directly to the Scenes editor in the UI.
                    </p>
                  </div>

                  {/* Images */}
                  <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3 space-y-2">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400">
                      Images
                    </p>
                    <div className="space-y-1 font-mono text-[11px] text-sky-200">
                      <p>
                        <span className="text-emerald-300">POST</span>{" "}
                        /projects/:project_id/images:generate
                      </p>
                      <p>
                        <span className="text-emerald-300">POST</span>{" "}
                        /projects/:project_id/scenes/:scene_id/image:generate
                      </p>
                      <p>
                        <span className="text-blue-300">GET</span>{" "}
                        /projects/:project_id/images
                      </p>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Generate keyframes for each scene. Use per‑scene or
                      bulk generation depending on your workflow.
                    </p>
                  </div>

                  {/* Audio & Output */}
                  <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3 space-y-2 md:col-span-2">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400">
                      Audio & Output
                    </p>
                    <div className="grid gap-3 md:grid-cols-2 font-mono text-[11px] text-sky-200">
                      <div className="space-y-1">
                        <p>
                          <span className="text-emerald-300">POST</span>{" "}
                          /projects/:project_id/audio:generate
                        </p>
                        <p>
                          <span className="text-blue-300">GET</span>{" "}
                          /projects/:project_id/audio
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p>
                          <span className="text-emerald-300">POST</span>{" "}
                          /projects/:project_id/output:render
                        </p>
                        <p>
                          <span className="text-blue-300">GET</span>{" "}
                          /projects/:project_id/output
                        </p>
                      </div>
                    </div>
                    <p className="mt-2 text-[11px] text-slate-400">
                      Combine frames and audio into a final video file. Rendering is
                      asynchronous; poll the <span className="font-mono">GET</span>{" "}
                      endpoint or subscribe to webhooks (coming soon).
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Example request/response */}
            <Card className="border-slate-800 bg-slate-900/80">
              <CardHeader>
                <CardTitle className="text-sm md:text-base">
                  Example: full flow in pseudo‑code
                </CardTitle>
                <CardDescription className="text-xs text-slate-400">
                  A high‑level example that mirrors what your own backend might
                  do when wrapping the ImagineReels API.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-xs md:text-sm text-slate-200">
                <div className="rounded-lg bg-slate-950/90 border border-slate-800 px-3 py-3 overflow-auto">
                  <pre className="font-mono text-[11px] leading-relaxed text-slate-200">
{`// 1) Create project
POST ${BASE_URL}/projects

// 2) Generate story from idea
POST ${BASE_URL}/projects/:id/story:generate

// 3) Generate scenes from story
POST ${BASE_URL}/projects/:id/scenes:generate

// 4) Generate one image per scene
POST ${BASE_URL}/projects/:id/images:generate

// 5) Generate audio from story or custom script
POST ${BASE_URL}/projects/:id/audio:generate

// 6) Render final video
POST ${BASE_URL}/projects/:id/output:render

// 7) Poll for status and download URL
GET  ${BASE_URL}/projects/:id/output`}
                  </pre>
                </div>

                <div className="rounded-lg bg-slate-950/90 border border-slate-800 px-3 py-3 overflow-auto">
                  <p className="font-medium mb-2 text-[11px] text-slate-300">
                    Sample JSON response (trimmed):
                  </p>
                  <pre className="font-mono text-[11px] leading-relaxed text-slate-200">
{`{
  "id": "proj_123",
  "title": "Neon City Whale",
  "status": "ready",
  "duration_seconds": 45,
  "aspect_ratio": "9:16",
  "output": {
    "status": "completed",
    "url": "https://cdn.imaginereels.com/outputs/proj_123.mp4",
    "size_bytes": 18432000
  }
}`}
                  </pre>
                </div>
              </CardContent>
            </Card>

            {/* Limits & best practices */}
            <Card className="border-slate-800 bg-slate-900/80">
              <CardHeader>
                <CardTitle className="text-sm md:text-base">
                  Rate limits & best practices
                </CardTitle>
                <CardDescription className="text-xs text-slate-400">
                  Keep your integration fast, stable, and respectful of API
                  limits.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-xs md:text-sm text-slate-200">
                <ul className="space-y-1.5 list-disc list-inside">
                  <li>
                    <span className="font-semibold">Retry with backoff:</span>{" "}
                    if you hit transient errors or rate limits, retry with
                    exponential backoff instead of tight loops.
                  </li>
                  <li>
                    <span className="font-semibold">Avoid client‑side keys:</span>{" "}
                    call the API from your backend or serverless functions, not
                    from the browser.
                  </li>
                  <li>
                    <span className="font-semibold">Cache reads:</span> projects,
                    scenes and images rarely need to be refetched every second.
                  </li>
                  <li>
                    <span className="font-semibold">Use webhooks when available:</span>{" "}
                    prefer webhooks (when enabled) over polling for long renders.
                  </li>
                </ul>
                <p className="text-[11px] text-slate-500">
                  Exact numeric limits (requests per minute, max duration per
                  render, etc.) can be exposed later from a{" "}
                  <span className="font-mono">/limits</span> endpoint or your
                  billing plan metadata.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
}
