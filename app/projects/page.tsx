import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Experiments, tools, and products from RobbieBoy Studio—with cover art and live status.",
};

export default function ProjectsPage() {
  const allProjects = getAllProjects();

  return (
    <main className="bg-zinc-950 text-zinc-100">
      <section className="mx-auto max-w-6xl px-6 pb-6 pt-16 sm:pt-24">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">
          Work
        </p>
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Projects
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
          Experiments, tools, and products I&apos;m building and shipping—each
          with a clear story and stack.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20 sm:pb-28">
        <div className="grid gap-6 sm:grid-cols-2">
          {allProjects.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              priorityImage={i < 2}
            />
          ))}
        </div>
        <p className="mt-12 text-center text-sm text-zinc-600">
          Looking for collaboration?{" "}
          <Link href="/contact" className="text-sky-400 hover:text-sky-300">
            Say hello →
          </Link>
        </p>
      </section>
    </main>
  );
}
