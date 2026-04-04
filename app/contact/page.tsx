import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Hero } from "@/components/sections/Hero";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach RobbieBoy Studio—collaborators, clients, and builders.",
};

export default function ContactPage() {
  return (
    <>
      <Hero
        eyebrow="Hello"
        title="Contact"
        subtitle="Tell me what you are building, what you need shipped, or how you would like to work together."
      />
      <section className="pb-16 sm:pb-24">
        <Container>
          <div className="max-w-xl space-y-8 text-sm leading-relaxed text-muted">
            <p>
              I am open to users with feedback, collaborators on sharp tools,
              and selective client work when the fit is right. No forms on v1—just
              a direct line below. Replace the placeholder with your real email
              or links when you deploy.
            </p>
            <div className="rounded-xl border border-border bg-surface/60 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                Email
              </p>
              <p className="mt-2 font-mono text-base text-foreground">
                hello@robbieboy.com
              </p>
              <p className="mt-3 text-xs text-muted/80">
                Edit in{" "}
                <code className="rounded border border-border bg-background/60 px-1 py-0.5 font-mono text-[0.75rem]">
                  app/contact/page.tsx
                </code>
                .
              </p>
            </div>
            <p>
              If you are asking about paid work, include scope, timeline, and
              what success looks like—it makes the first reply useful.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
