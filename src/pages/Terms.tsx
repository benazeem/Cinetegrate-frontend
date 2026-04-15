// src/pages/Terms.tsx
import React from "react";

export function Terms() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* header is global; we just offset main */}
      <main>
        <TermsHero />
        <TermsContent />
      </main>
    </div>
  );
}

/* ===========================
   Hero
=========================== */

function TermsHero() {
  return (
    <section className="border-b border-slate-800 bg-linear-to-b from-sky-500/10 via-slate-950 to-slate-950">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.25em] text-accent">
            Legal
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Terms of Service
          </h1>
          <p className="text-sm md:text-base text-foreground/80 max-w-2xl">
            These Terms of Service (&quot;Terms&quot;) govern your access to and
            use of ImagineReels (&quot;we&quot;, &quot;us&quot;, or
            &quot;our&quot;). By creating an account or using the product, you
            agree to these Terms.
          </p>
          <p className="text-xs text-muted-foreground">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ===========================
   Content
=========================== */

function TermsContent() {
  return (
    <section className="bg-card">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-10 text-sm md:text-[0.95rem] text-foreground/80">
        <Section
          title="1. Who we are"
          body={
            <>
              <p>
                ImagineReels is an experimental AI‑powered tool that helps you
                turn text ideas into stories, scene prompts, images, and
                rendered videos (the &quot;Service&quot;). The Service is
                operated by your‑company‑name‑here (&quot;ImagineReels&quot;,
                &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;).
              </p>
            </>
          }
        />

        <Section
          title="2. Accepting these Terms"
          body={
            <>
              <p>By accessing or using the Service, you confirm that you:</p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>
                  are at least 18 years old or of legal age in your region;
                </li>
                <li>have the authority to enter into these Terms; and</li>
                <li>
                  agree to be legally bound by these Terms and our other
                  policies referenced here (such as our Privacy Policy).
                </li>
              </ul>
              <p className="mt-2">
                If you do not agree, you must not access or use the Service.
              </p>
            </>
          }
        />

        <Section
          title="3. Accounts and security"
          body={
            <>
              <p>
                To use certain features, you may need to create an account. You
                are responsible for:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>
                  providing accurate and up‑to‑date information when
                  registering;
                </li>
                <li>
                  keeping your login credentials secure and not sharing them
                  with others;
                </li>
                <li>
                  all activity that occurs under your account, whether or not
                  you authorized it.
                </li>
              </ul>
              <p className="mt-2">
                You must notify us immediately if you suspect any unauthorized
                access to your account.
              </p>
            </>
          }
        />

        <Section
          title="4. Use of the Service"
          body={
            <>
              <p>
                You agree to use ImagineReels only for lawful purposes and not
                to:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>violate any applicable law or regulation;</li>
                <li>
                  generate or distribute content that is harmful, abusive,
                  hateful, discriminatory, or illegal;
                </li>
                <li>
                  attempt to reverse engineer, decompile, or otherwise access
                  our underlying systems or models;
                </li>
                <li>
                  interfere with or disrupt the Service or its infrastructure;
                </li>
                <li>
                  use the Service to build a competing product without our prior
                  written consent.
                </li>
              </ul>
            </>
          }
        />

        <Section
          title="5. AI‑generated content"
          body={
            <>
              <p>
                The Service uses third‑party AI models and APIs to generate
                stories, prompts, images, and videos (collectively,
                &quot;AI‑Generated Content&quot;). By using these features, you
                understand and agree that:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>
                  AI‑Generated Content may be inaccurate, unexpected, or not
                  suitable for all purposes;
                </li>
                <li>
                  you are responsible for reviewing, editing, and deciding how
                  to use any AI‑Generated Content;
                </li>
                <li>
                  you must not rely on AI‑Generated Content for legal, medical,
                  financial, or other professional advice.
                </li>
              </ul>
              <p className="mt-2">
                Subject to these Terms and any third‑party model provider
                policies, you generally own the rights to the AI‑Generated
                Content you create with your prompts. However, you grant
                ImagineReels a limited license to store, process, and display
                such content for the purpose of providing the Service.
              </p>
            </>
          }
        />

        <Section
          title="6. Your content and license to us"
          body={
            <>
              <p>
                You may upload or provide text, prompts, images, audio, or other
                materials to the Service (&quot;User Content&quot;). You retain
                all rights to your User Content, but you grant ImagineReels a
                worldwide, non‑exclusive, royalty‑free license to host, process,
                store, and display your User Content solely for operating and
                improving the Service.
              </p>
              <p className="mt-2">
                You are solely responsible for your User Content and you confirm
                that you have all necessary rights and permissions to upload it.
              </p>
            </>
          }
        />

        <Section
          title="7. Third‑party services and APIs"
          body={
            <>
              <p>
                ImagineReels may integrate with third‑party APIs and services,
                such as language models, image generation models, or hosting
                providers. Your use of these features may be subject to
                additional terms and policies from those third parties.
              </p>
              <p className="mt-2">
                We do not control and are not responsible for third‑party
                services, their availability, or their outputs.
              </p>
            </>
          }
        />

        <Section
          title="8. Payment and subscriptions"
          body={
            <>
              <p>
                If we offer paid plans, subscription tiers, or usage‑based
                billing, additional terms may apply. By purchasing a paid plan,
                you agree to:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>provide valid payment information;</li>
                <li>pay all applicable fees and taxes;</li>
                <li>
                  comply with any plan limits (projects, minutes of video,
                  requests, etc.).
                </li>
              </ul>
              <p className="mt-2">
                Unless stated otherwise, subscription fees are non‑refundable.
              </p>
            </>
          }
        />

        <Section
          title="9. Intellectual property"
          body={
            <>
              <p>
                The Service, including our software, UI, branding, designs,
                logos, and underlying technology, is owned or licensed by
                ImagineReels and is protected by intellectual property laws.
              </p>
              <p className="mt-2">
                You are granted a limited, non‑exclusive, non‑transferable
                license to access and use the Service for your own projects in
                accordance with these Terms. You may not copy, modify,
                distribute, or create derivative works of the Service without
                our prior written permission.
              </p>
            </>
          }
        />

        <Section
          title="10. Termination"
          body={
            <>
              <p>
                We may suspend or terminate your access to the Service at any
                time, with or without notice, if we believe you:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>violated these Terms;</li>
                <li>
                  used the Service in a way that risks harm to us, other users,
                  or third parties;
                </li>
                <li>attempted to misuse or attack the Service.</li>
              </ul>
              <p className="mt-2">
                You may stop using the Service at any time. If you wish to fully
                delete your account and associated content, you can contact us
                using the details below.
              </p>
            </>
          }
        />

        <Section
          title="11. Disclaimers"
          body={
            <>
              <p className="mb-2">
                The Service is provided on an{" "}
                <span className="font-semibold">“as‑is”</span> and{" "}
                <span className="font-semibold">“as‑available”</span> basis. To
                the maximum extent permitted by law:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>
                  we do not make any warranties, express or implied, about the
                  Service, including accuracy, reliability, or fitness for a
                  particular purpose;
                </li>
                <li>
                  we do not guarantee that the Service will be uninterrupted,
                  secure, or error‑free;
                </li>
                <li>
                  you use the Service and any AI‑Generated Content at your own
                  risk.
                </li>
              </ul>
            </>
          }
        />

        <Section
          title="12. Limitation of liability"
          body={
            <>
              <p>
                To the maximum extent permitted by law, ImagineReels and its
                owners, developers, and collaborators will not be liable for any
                indirect, incidental, special, consequential, or punitive
                damages, or any loss of profits or data, arising out of or in
                connection with your use of the Service.
              </p>
              <p className="mt-2">
                Where our liability cannot be excluded, it is limited to the
                amount you paid to us for access to the Service in the twelve
                (12) months before the event giving rise to the claim.
              </p>
            </>
          }
        />

        <Section
          title="13. Changes to the Service and Terms"
          body={
            <>
              <p>
                We may update the Service and these Terms from time to time. If
                we make material changes, we will take reasonable steps to
                notify you, such as updating the &quot;Last updated&quot; date,
                posting a notice in the app, or sending an email.
              </p>
              <p className="mt-2">
                By continuing to use the Service after changes take effect, you
                agree to the updated Terms.
              </p>
            </>
          }
        />

        <Section
          title="14. Governing law"
          body={
            <>
              <p>
                These Terms are governed by the laws of your‑jurisdiction
                (update this section with the country/state where your business
                is based), without regard to its conflict of law principles.
              </p>
              <p className="mt-2">
                Any disputes will be resolved in the courts located in that
                jurisdiction, unless applicable law requires otherwise.
              </p>
            </>
          }
        />

        <Section
          title="15. Contact us"
          body={
            <>
              <p>
                If you have questions about these Terms or the Service, you can
                reach us at:
              </p>
              <ul className="mt-2 space-y-1">
                <li>
                  Email:{" "}
                  <span className="text-accent">hello@imaginereels.com</span>
                </li>
                <li>Contact page: /contact</li>
              </ul>
            </>
          }
        />

        <p className="text-[11px] text-muted-foreground">
          This Terms of Service page is a general template and does not replace
          professional legal advice. Please adapt it to your business, your
          jurisdiction, and the services you actually provide.
        </p>
      </div>
    </section>
  );
}

/* Small helper component */

interface SectionProps {
  title: string;
  body: React.ReactNode;
}

function Section({ title, body }: SectionProps) {
  return (
    <section className="space-y-2">
      <h2 className="text-sm md:text-base font-semibold text-foreground">
        {title}
      </h2>
      <div className="space-y-2">{body}</div>
    </section>
  );
}
