export function Privacy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main>
        <PrivacyHero />
        <PrivacyContent />
      </main>
    </div>
  );
}

/* ===========================
   Hero Section
=========================== */

function PrivacyHero() {
  return (
    <section className="border-b border-border bg-gradient-to-b from-accent/10 via-background to-background">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.25em] text-accent">
            Legal
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-sm md:text-base text-foreground/80 max-w-2xl">
            This Privacy Policy explains how ImagineReels (&quot;we&quot;,
            &quot;us&quot;, or &quot;our&quot;) collects, uses, and protects
            your information when you use our AI‑powered video creation
            platform.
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

function PrivacyContent() {
  return (
    <section className="bg-card">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-10 text-sm md:text-[0.95rem] text-foreground/80">

        <Section
          title="1. Overview"
          body={
            <>
              <p>
                ImagineReels is an experimental AI tool that helps you turn
                text ideas into stories, scene prompts, images, and videos. We
                care about protecting your privacy and being transparent about
                how we handle your information.
              </p>
              <p className="mt-2">
                By using the Service, you agree to this Privacy Policy and our
                Terms of Service.
              </p>
            </>
          }
        />

        <Section
          title="2. Information we collect"
          body={
            <>
              <p>We may collect the following types of information:</p>
              <ul className="mt-2 list-disc pl-5 space-y-1">
                <li>
                  <span className="font-semibold text-slate-200">
                    Account information:
                  </span>{" "}
                  such as your name, email address, and login credentials.
                </li>
                <li>
                  <span className="font-semibold text-slate-200">
                    Usage data:
                  </span>{" "}
                  how you interact with the app (pages visited, features used,
                  timestamps).
                </li>
                <li>
                  <span className="font-semibold text-slate-200">
                    Content & prompts:
                  </span>{" "}
                  text prompts, story ideas, scene descriptions, and other
                  content you input to generate AI outputs.
                </li>
                <li>
                  <span className="font-semibold text-slate-200">
                    Technical data:
                  </span>{" "}
                  IP address, browser type, device info, and basic
                  diagnostics/logs.
                </li>
                <li>
                  <span className="font-semibold text-slate-200">
                    Payment data (if applicable):
                  </span>{" "}
                  handled via third‑party payment processors. We generally do
                  not store full card details.
                </li>
              </ul>
            </>
          }
        />

        <Section
          title="3. How we use your information"
          body={
            <>
              <p>
                We use the information we collect for purposes such as:
              </p>
              <ul className="mt-2 list-disc pl-5 space-y-1">
                <li>Providing and maintaining the Service</li>
                <li>Authenticating you and securing your account</li>
                <li>Generating AI‑based stories, images, and videos</li>
                <li>Improving quality, performance, and user experience</li>
                <li>Responding to support requests and feedback</li>
                <li>Monitoring usage to prevent abuse and misuse</li>
              </ul>
            </>
          }
        />

        <Section
          title="4. AI models and data processing"
          body={
            <>
              <p>
                ImagineReels uses third‑party AI models and APIs to generate
                text, images, and video outputs based on your inputs. When you
                use these features:
              </p>
              <ul className="mt-2 list-disc pl-5 space-y-1">
                <li>
                  Your prompts, scenes, and related metadata may be sent to
                  third‑party AI providers for processing.
                </li>
                <li>
                  Those providers may temporarily process or log data according
                  to their own terms and policies.
                </li>
              </ul>
              <p className="mt-2">
                We aim to send only the minimum data required to generate the
                content you request.
              </p>
            </>
          }
        />

        <Section
          title="5. Cookies and similar technologies"
          body={
            <>
              <p>
                We use cookies and similar technologies to keep you logged in,
                remember your preferences, and understand how the Service is
                used. For more details, please see our{" "}
                <a
                  href="/cookie-policy"
                  className="text-sky-300 hover:text-sky-200"
                >
                  Cookie Policy
                </a>
                .
              </p>
            </>
          }
        />

        <Section
          title="6. How we share information"
          body={
            <>
              <p>
                We do not sell your personal data. We may share information with:
              </p>
              <ul className="mt-2 list-disc pl-5 space-y-1">
                <li>
                  <span className="font-semibold text-slate-200">
                    Service providers:
                  </span>{" "}
                  hosting, analytics, payment processing, and AI model providers.
                </li>
                <li>
                  <span className="font-semibold text-slate-200">
                    Legal or regulatory authorities:
                  </span>{" "}
                  when required by law, regulation, or to protect our rights.
                </li>
                <li>
                  <span className="font-semibold text-slate-200">
                    Business transfers:
                  </span>{" "}
                  if we are involved in a merger, acquisition, or asset sale.
                </li>
              </ul>
              <p className="mt-2">
                Whenever possible, data is shared in an aggregated, anonymized,
                or pseudonymized form.
              </p>
            </>
          }
        />

        <Section
          title="7. Data retention"
          body={
            <>
              <p>
                We keep your information only as long as necessary to provide
                the Service, comply with legal obligations, resolve disputes, or
                enforce our agreements.
              </p>
              <p className="mt-2">
                You may request account deletion, which typically removes or
                anonymizes your personal data, subject to any legal retention
                requirements.
              </p>
            </>
          }
        />

        <Section
          title="8. Security"
          body={
            <>
              <p>
                We use reasonable technical and organizational measures to help
                protect your information, such as encrypted connections (HTTPS)
                and access controls.
              </p>
              <p className="mt-2">
                However, no system is perfectly secure. We cannot guarantee
                absolute security, and you are responsible for safeguarding your
                login credentials.
              </p>
            </>
          }
        />

        <Section
          title="9. Your rights and choices"
          body={
            <>
              <p>
                Depending on your location, you may have certain rights over
                your personal data, such as:
              </p>
              <ul className="mt-2 list-disc pl-5 space-y-1">
                <li>accessing the data we hold about you;</li>
                <li>requesting corrections to inaccurate information;</li>
                <li>requesting deletion of certain data;</li>
                <li>objecting to or restricting certain types of processing;</li>
                <li>exporting your data in a portable format (where applicable).</li>
              </ul>
              <p className="mt-2">
                To exercise these rights, you can contact us using the details
                below. We may need to verify your identity before fulfilling
                your request.
              </p>
            </>
          }
        />

        <Section
          title="10. Children’s privacy"
          body={
            <>
              <p>
                ImagineReels is not intended for use by children under 13 (or
                the minimum age in your jurisdiction). We do not knowingly
                collect personal data from children. If you believe a child has
                provided us with personal information, please contact us so we
                can remove it.
              </p>
            </>
          }
        />

        <Section
          title="11. International data transfers"
          body={
            <>
              <p>
                The Service may be operated from and data may be processed in
                different countries. By using ImagineReels, you understand that
                your information may be transferred across borders, subject to
                applicable laws and safeguards.
              </p>
            </>
          }
        />

        <Section
          title="12. Changes to this Privacy Policy"
          body={
            <>
              <p>
                We may update this Privacy Policy from time to time to reflect
                changes in our practices or legal requirements. When we do, we
                will update the &quot;Last updated&quot; date and may provide
                additional notice in the app.
              </p>
              <p className="mt-2">
                Your continued use of the Service after changes take effect
                means you accept the updated Policy.
              </p>
            </>
          }
        />

        <Section
          title="13. Contact us"
          body={
            <>
              <p>
                If you have questions about this Privacy Policy or how we handle
                your data, you can reach us at:
              </p>
              <ul className="mt-2 space-y-1">
                <li>
                  Email:{" "}
                  <span className="text-sky-300">
                    hello@imaginereels.com
                  </span>
                </li>
                <li>Contact page: /contact</li>
              </ul>
            </>
          }
        />

        <p className="text-[11px] text-slate-500">
          This Privacy Policy is a template for development purposes and should
          be reviewed and customized to reflect your actual data practices and
          local legal requirements.
        </p>
      </div>
    </section>
  );
}

/* Shared section component */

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
      <div className="space-y-2 text-slate-300">{body}</div>
    </section>
  );
}
