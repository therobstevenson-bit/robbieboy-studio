import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Hero } from "@/components/sections/Hero";

export const metadata: Metadata = {
  title: "Now",
  description: "What Rob is focused on at RobbieBoy Studio right now.",
};

export default function NowPage() {
  return (
    <>
      <Hero
        eyebrow="Current"
        title="Now"
        subtitle="A snapshot of priorities—updated when the work shifts."
      />
      <section className="pb-16 sm:pb-24">
        <Container>
          <div className="max-w-2xl space-y-10 text-sm leading-relaxed text-muted">
            <div>
              <h2 className="text-base font-semibold text-foreground">
                Building
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>Shipping the RobbieBoy Studio hub (this site).</li>
                <li>
                  Streaming and queue experiments—making invisible failure modes
                  visible in small tools.
                </li>
                <li>
                  Exploring workflow automation and niche SaaS ideas with clear
                  operator stories.
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-base font-semibold text-foreground">
                Exploring
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>WordPress modernization paths that don’t feel like 2015.</li>
                <li>AI-assisted product development with tight feedback loops.</li>
              </ul>
            </div>
            <div>
              <h2 className="text-base font-semibold text-foreground">
                Away from the keyboard
              </h2>
              <p className="mt-4">
                Long walks, good coffee, keeping side hardware projects in the
                fun column.
              </p>
            </div>
            <p className="text-xs text-muted/80">
              Inspired by the /now page idea—today’s focus, not a resume.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
