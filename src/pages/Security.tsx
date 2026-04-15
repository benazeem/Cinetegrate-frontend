export function Security() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main>
        <SecurityHero />
        <SecurityContent />
      </main>
    </div>
  );
}

/* ===========================
   Hero Section
=========================== */

function SecurityHero() {
  return (
    <section className="border-b border-slate-800 bg-linear-to-b from-sky-500/10 via-slate-950 to-slate-950">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.25em] text-accent">
            Security
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Security at ImagineReels
          </h1>
          <p className="text-sm md:text-base text-foreground/80 max-w-2xl">
            We take the security of your projects, prompts, and generated media
            seriously. This page explains the key measures we use to protect
            your data and the platform.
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

function SecurityContent() {
  return (
    <section className="bg-card">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-10 text-sm md:text-[0.95rem] text-foreground/80">

        <Section
          title="1. Overview"
          body={
            <>
              <p>
                ImagineReels is an AI‑powered tool for generating stories,
                scenes, images, and videos. Because you work with creative
                ideas, client projects, and potentially sensitive prompts, we
                aim to keep your data secure with modern best practices.
              </p>
              <p className="mt-2">
                This page is a transparent summary of our current security
                posture and is designed for builders, not lawyers.
              </p>
            </>
          }
        />

        <Section
          title="2. Account & authentication"
          body={
            <>
              <ul className="list-disc mt-2 pl-5 space-y-1">
                <li>
                  Access to ImagineReels is protected using{" "}
                  <span className="font-semibold text-foreground">
                    email + password authentication
                  </span>{" "}
                  (and can be extended later to OAuth / SSO).
                </li>
                <li>
                  Passwords are stored using{" "}
                  <span className="font-semibold text-slate-100">
                    industry‑standard hashing algorithms
                  </span>{" "}
                  (never plain text).
                </li>
                <li>
                  Authentication tokens (e.g. JWT) are scoped and time‑limited.
                </li>
                <li>
                  We recommend that you do not share your account with others
                  and that you use a unique password.
                </li>
              </ul>
            </>
          }
        />

        <Section
          title="3. Transport security"
          body={
            <>
              <p>
                All communication between your browser and ImagineReels is
                protected via{" "}
                <span className="font-semibold text-slate-100">
                  HTTPS (TLS)
                </span>
                , which helps prevent eavesdropping and tampering in transit.
              </p>
              <p className="mt-2">
                You should always verify that the URL is correct and that your
                browser shows a secure connection before entering credentials or
                API keys.
              </p>
            </>
          }
        />

        <Section
          title="4. Data storage & project content"
          body={
            <>
              <p>
                ImagineReels may store the following types of data in order to
                provide the Service:
              </p>
              <ul className="mt-2 list-disc pl-5 space-y-1">
                <li>Account details (e.g. name, email)</li>
                <li>Project metadata (titles, timestamps, basic settings)</li>
                <li>Story text, scene breakdowns, and prompts you create</li>
                <li>References to generated images and video assets</li>
              </ul>
              <p className="mt-2">
                We do not intentionally inspect your creative work unless:
              </p>
              <ul className="mt-2 list-disc pl-5 space-y-1">
                <li>you explicitly share it for support/debugging, or</li>
                <li>it’s required to investigate abuse, security issues, or legal requests.</li>
              </ul>
            </>
          }
        />

        <Section
          title="5. API keys & integrations"
          body={
            <>
              <p>
                If you choose to connect third‑party APIs (e.g. AI providers,
                video services) via API keys, those keys should be stored and
                handled securely.
              </p>
              <ul className="mt-2 list-disc pl-5 space-y-1">
                <li>
                  API keys are never meant to be exposed in client‑side code or
                  logs.
                </li>
                <li>
                  Keys are stored in server‑side configuration or encrypted
                  storage where possible.
                </li>
                <li>
                  You can revoke keys at any time in the dashboard of the
                  provider (and update them in your ImagineReels settings).
                </li>
              </ul>
              <p className="mt-2">
                Always treat your AI and cloud provider keys as sensitive
                secrets.
              </p>
            </>
          }
        />

        <Section
          title="6. Infrastructure & backups"
          body={
            <>
              <p>
                ImagineReels is hosted on modern cloud infrastructure (e.g.
                managed platforms or VPS providers). While implementation
                details may change, we aim to:
              </p>
              <ul className="mt-2 list-disc pl-5 space-y-1">
                <li>apply security updates regularly to servers and runtimes;</li>
                <li>restrict direct access to production databases;</li>
                <li>use environment variables for secrets and configuration;</li>
                <li>
                  maintain periodic backups of essential data to protect against
                  accidental loss.
                </li>
              </ul>
            </>
          }
        />

        <Section
          title="7. Logging & monitoring"
          body={
            <>
              <p>
                We may log application events and basic metadata to monitor
                performance and detect issues. Typical logs include:
              </p>
              <ul className="mt-2 list-disc pl-5 space-y-1">
                <li>request timestamps and response codes</li>
                <li>error traces (without full sensitive payloads)</li>
                <li>high‑level usage metrics (e.g. number of videos generated)</li>
              </ul>
              <p className="mt-2">
                Logs are used for debugging, improving reliability, and
                investigating abuse—not for selling user data.
              </p>
            </>
          }
        />

        <Section
          title="8. Responsible use & content"
          body={
            <>
              <p>
                Security is not only technical—it also includes how the tool is
                used. To keep the platform safe for everyone, users must not:
              </p>
              <ul className="mt-2 list-disc pl-5 space-y-1">
                <li>attempt to probe, scan, or attack the platform;</li>
                <li>use ImagineReels to generate harmful, illegal, or abusive content;</li>
                <li>share their account with untrusted parties.</li>
              </ul>
              <p className="mt-2">
                For more details on acceptable use, see our{" "}
                <a href="/terms" className="text-accent hover:text-accent/80">
                  Terms of Service
                </a>
                .
              </p>
            </>
          }
        />

        <Section
          title="9. Reporting vulnerabilities"
          body={
            <>
              <p>
                If you believe you’ve found a security vulnerability or
                misconfiguration in ImagineReels, we’d really appreciate hearing
                about it.
              </p>
              <p className="mt-2">
                Please contact us with details so we can investigate:
              </p>
              <ul className="mt-2 space-y-1">
                <li>
                  Email:{" "}
                  <span className="text-accent">
                    security@imaginereels.com
                  </span>
                </li>
                <li>Or use the form on our /contact page.</li>
              </ul>
              <p className="mt-2 text-muted-foreground">
                Please avoid publicly disclosing security issues until we’ve had
                a chance to review and fix them.
              </p>
            </>
          }
        />

        <Section
          title="10. Disclaimer"
          body={
            <>
              <p>
                While we work to protect ImagineReels and your data using
                reasonable security measures, no system is perfectly secure.
              </p>
              <p className="mt-2">
                This page is meant as a high‑level overview of our current
                security approach and may evolve as the product grows. It does
                not replace formal audits, certifications, or legal terms.
              </p>
            </>
          }
        />
      </div>
    </section>
  );
}

/* Shared mini-section component */

function Section({
  title,
  body,
}: {
  title: string;
  body: React.ReactNode;
}) {
  return (
    <section className="space-y-2">
      <h2 className="text-sm md:text-base font-semibold text-slate-100">
        {title}
      </h2>
      <div className="space-y-2 text-foreground/80">{body}</div>
    </section>
  );
}
