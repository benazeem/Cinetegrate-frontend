import React from "react";
import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* header is global, so just offset main for sticky header */}
      <main >
        <ContactHero />
        <ContactBody />
      </main>
    </div>
  );
}

/* =============== Hero strip =============== */

function ContactHero() {
  return (
    <section className="border-b border-slate-800 bg-linear-to-b from-sky-500/15 via-slate-950 to-slate-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="space-y-4 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.25em] text-sky-300/80">
            Get in touch
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Let’s build something cinematic together.
          </h1>
          <p className="text-sm md:text-base text-slate-300">
            Questions about the AI video pipeline, integration ideas, or
            collabs? Drop a message and we’ll get back as soon as we’re off the
            timeline.
          </p>
        </div>
      </div>
    </section>
  );
}

/* =============== Main content =============== */

function ContactBody() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // hook this up to your backend or 3rd-party form later
  };

  return (
    <section className="bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-6 pb-14 md:pb-18 grid gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        {/* Form */}
        <div>
          <h2 className="text-xl md:text-2xl font-semibold text-slate-50 mb-4">
            Send a message
          </h2>
          <p className="text-sm md:text-base text-slate-400 mb-6">
            Share as much context as you can — what you’re building, what you’d
            like ImagineReels to do, and how we can help.
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 md:p-6 shadow-lg shadow-black/40"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="name"
                  className="text-xs font-medium text-slate-200"
                >
                  Name
                </label>
                <input
                  id="name"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/60 focus:border-sky-500/60"
                  placeholder="Your name"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="email"
                  className="text-xs font-medium text-slate-200"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/60 focus:border-sky-500/60"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="subject"
                className="text-xs font-medium text-slate-200"
              >
                Subject
              </label>
              <input
                id="subject"
                className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/60 focus:border-sky-500/60"
                placeholder="Feature idea, integration, feedback…"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="message"
                className="text-xs font-medium text-slate-200"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/60 focus:border-sky-500/60 resize-y"
                placeholder="Tell us about your project, use case, or what you’d like ImagineReels to help you create."
                required
              />
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2">
              <Button className="rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold px-6">
                Send message
              </Button>
              <p className="text-[11px] text-slate-500">
                We usually reply within 24–48 hours. No spam, ever.
              </p>
            </div>
          </form>
        </div>

        {/* Sidebar info */}
        <aside className="space-y-6">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <h3 className="text-sm font-semibold text-slate-100 mb-2">
              Contact channels
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                Email:{" "}
                <span className="text-sky-300">hello@imaginereels.com</span>
              </li>
              <li>
                GitHub issues:{" "}
                <span className="text-sky-300">/imaginereels</span>
              </li>
              <li>Time zone: IST (Indian Standard Time)</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 space-y-2">
            <h3 className="text-sm font-semibold text-slate-100">
              Good reasons to reach out
            </h3>
            <ul className="space-y-1 text-xs md:text-sm text-slate-400">
              <li>• You want to use ImagineReels in a client project.</li>
              <li>
                • You’d like to extend the pipeline or integrate another AI.
              </li>
              <li>• You found a bug or have a sharp UX idea.</li>
              <li>• You’re hiring or looking to collaborate on AI tools.</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
