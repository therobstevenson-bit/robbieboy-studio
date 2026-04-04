import Link from "next/link";
import { NoteCard } from "@/components/cards/NoteCard";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { getActiveProjects } from "@/lib/projects";
import { getRecentNotes } from "@/lib/notes";

export default function HomePage() {
  const activeProjects = getActiveProjects();
  const recentNotes = getRecentNotes(2);

  return (
    <main className="bg-zinc-950 text-zinc-100">
        <section className="mx-auto max-w-6xl px-6 pb-8 pt-20 sm:pb-12 sm:pt-28">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">
            RobbieBoy Studio
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl sm:leading-[1.1] md:text-6xl">
            I build software experiments that turn messy ideas into useful
            products.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-zinc-400 sm:text-xl sm:leading-relaxed">
            A home for productivity tools, SaaS experiments, automation
            workflows, and the systems I&apos;m building in public—with calm
            spacing and room to breathe.
          </p>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center rounded-xl bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-white"
            >
              View projects
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-900/50"
            >
              Get in touch
            </Link>
          </div>
        </section>

        <section className="border-t border-zinc-800/80 bg-zinc-950">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
            <SectionHeading
              emphasis
              title="What I&apos;m actively building"
              description="Live products and experiments in motion—shipping, learning, and tightening the loop."
              action={
                <Link
                  href="/projects"
                  className="text-sm font-medium text-sky-400 transition hover:text-sky-300"
                >
                  All projects →
                </Link>
              }
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {activeProjects.map((project, i) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  priorityImage={i < 2}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-zinc-800/80">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
            <SectionHeading
              emphasis
              title="Latest build notes"
              description="Short technical logs from the bench—newest first."
              action={
                <Link
                  href="/notes"
                  className="text-sm font-medium text-sky-400 transition hover:text-sky-300"
                >
                  All notes →
                </Link>
              }
            />
            <div className="grid gap-5 lg:grid-cols-2">
              {recentNotes.map((note) => (
                <NoteCard key={note.slug} note={note} />
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-zinc-800/80 bg-zinc-900/20">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
            <p className="max-w-2xl text-sm leading-relaxed text-zinc-500">
              Prefer the feed? Notes support the projects here—they aren&apos;t a
              separate blog. Everything stays fast, local, and easy to edit in
              the repo.
            </p>
          </div>
        </section>
    </main>
  );
}
