export function CookiePolicy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main>
        <CookieHero />
        <CookieContent />
      </main>
    </div>
  );
}

/* ===========================
   Hero Section
=========================== */

function CookieHero() {
  return (
    <section className="border-b border-slate-800 bg-linear-to-b from-sky-500/10 via-slate-950 to-slate-950">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.25em] text-accent">
            Legal
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Cookie Policy
          </h1>
          <p className="text-sm md:text-base text-foreground/80 max-w-2xl">
            This Cookie Policy explains how ImagineReels uses cookies and
            similar technologies to enhance your experience, analyze usage, and
            improve our services.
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

function CookieContent() {
  return (
    <section className="bg-card">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-10 text-sm md:text-[0.95rem] text-foreground/80">
        <Section
          title="1. What are cookies?"
          body={
            <>
              <p>
                Cookies are small text files stored on your device when you
                visit a website. They help us remember your preferences, improve
                performance, and understand how you interact with the platform.
              </p>
            </>
          }
        />

        <Section
          title="2. How we use cookies"
          body={
            <>
              <p>
                ImagineReels uses cookies to provide and improve the Service.
                These include:
              </p>
              <ul className="list-disc mt-2 pl-5 space-y-1">
                <li>
                  <span className="font-semibold text-foreground">
                    Essential cookies:
                  </span>{" "}
                  Required for login, authentication, and secure navigation.
                </li>
                <li>
                  <span className="font-semibold text-foreground">
                    Performance cookies:
                  </span>{" "}
                  Help us understand how users interact with pages and features.
                </li>
                <li>
                  <span className="font-semibold text-foreground">
                    Preference cookies:
                  </span>{" "}
                  Remember your settings (theme, layout, preferred tools).
                </li>
                <li>
                  <span className="font-semibold text-foreground">
                    Analytics cookies:
                  </span>{" "}
                  Used to measure traffic and usage patterns.
                </li>
              </ul>
            </>
          }
        />

        <Section
          title="3. Third‑party cookies"
          body={
            <>
              <p>
                Some cookies may be placed by third‑party services integrated
                into ImagineReels. These may include:
              </p>
              <ul className="list-disc mt-2 pl-5 space-y-1">
                <li>Analytics providers (traffic tracking, usage insights)</li>
                <li>
                  Authentication or API providers used for video or AI
                  generation
                </li>
                <li>Payment processing systems (for subscription plans)</li>
              </ul>
              <p className="mt-2">
                These third parties may use their own cookies, subject to their
                respective privacy and cookie policies.
              </p>
            </>
          }
        />

        <Section
          title="4. What cookies we *don’t* use"
          body={
            <>
              <p>ImagineReels does NOT use:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>advertising or tracking cookies for selling user data</li>
                <li>behavioral advertising networks</li>
                <li>cookies that store personal or sensitive data</li>
              </ul>
            </>
          }
        />

        <Section
          title="5. Managing your cookie preferences"
          body={
            <>
              <p>You can control cookies through your browser settings:</p>
              <ul className="list-disc mt-2 pl-5 space-y-1">
                <li>block or delete cookies</li>
                <li>allow only essential cookies</li>
                <li>clear stored browsing data anytime</li>
              </ul>
              <p className="mt-2">
                Note: Disabling essential cookies may prevent login or proper
                use of the Service.
              </p>
            </>
          }
        />

        <Section
          title="6. Changes to this Cookie Policy"
          body={
            <>
              <p>
                We may update this Cookie Policy from time to time. When we do,
                we will adjust the &quot;Last updated&quot; date and may provide
                additional notice within the app.
              </p>
            </>
          }
        />

        <Section
          title="7. Contact us"
          body={
            <>
              <p>
                If you have questions about this Cookie Policy, you can reach us
                at:
              </p>
              <ul className="mt-2 space-y-1">
                <li>
                  Email:{" "}
                  <span className="text-sky-300">hello@imaginereels.com</span>
                </li>
                <li>Contact page: /contact</li>
              </ul>
            </>
          }
        />

        <p className="text-[11px] text-muted-foreground">
          This Cookie Policy is a template for product development and should be
          reviewed for compliance with your country or region&apos;s laws.
        </p>
      </div>
    </section>
  );
}

/* Shared small section component */

function Section({ title, body }: { title: string; body: React.ReactNode }) {
  return (
    <section className="space-y-2">
      <h2 className="text-sm md:text-base font-semibold text-foreground">
        {title}
      </h2>
      <div className="space-y-2 text-foreground/80">{body}</div>
    </section>
  );
}
