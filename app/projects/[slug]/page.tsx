import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXContent } from "@/components/mdx/MDXContent";
import { ProjectPlayer } from "@/components/projects/ProjectPlayer";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getProjectBySlug, getProjectSlugs } from "@/lib/projects";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project" };
  return {
    title: project.name,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="bg-zinc-950 text-zinc-100">
      <div className="border-b border-zinc-800/80">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <p className="text-sm text-zinc-500">
            <Link href="/projects" className="transition hover:text-sky-400">
              Projects
            </Link>
            <span className="mx-2 text-zinc-700">/</span>
            <span className="text-zinc-300">{project.name}</span>
          </p>
        </div>

        <div className="mx-auto max-w-6xl px-6 pb-10">
          <div className="group relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-900/40 shadow-lg shadow-black/30">
            <div className="relative aspect-[2/1] max-h-[min(52vh,420px)] w-full sm:aspect-[21/9]">
              <Image
                src={project.image}
                alt={project.name}
                fill
                priority
                sizes="(max-width: 1152px) 100vw, 1152px"
                unoptimized
                className="object-cover transition duration-700 ease-out group-hover:scale-[1.02]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent"
                aria-hidden
              />
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-6">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge variant="project" status={project.status} />
            <span className="font-mono text-sm text-zinc-500">
              {project.year}
            </span>
            {project.playUrl ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/35 bg-sky-500/10 px-2 py-0.5 text-xs font-medium text-sky-200/90">
                ▶ Playable here
              </span>
            ) : null}
          </div>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
            {project.name}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-zinc-400">
            {project.shortDescription}
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-zinc-700/70 bg-zinc-900/50 px-3 py-1 text-xs text-zinc-400"
              >
                {tag}
              </span>
            ))}
          </div>

          {project.playUrl ? (
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
              <a
                href={project.playUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-sky-500/50 bg-sky-500/15 px-5 py-3 text-sm font-semibold text-sky-100 transition hover:border-sky-400 hover:bg-sky-500/25"
              >
                <span aria-hidden>▶</span>
                Play in a new tab
                <span aria-hidden className="text-sky-300/70">
                  ↗
                </span>
              </a>
              <a
                href="#play"
                className="text-sm text-zinc-500 underline-offset-4 transition hover:text-zinc-300 hover:underline"
              >
                or play it inline below
              </a>
            </div>
          ) : null}
        </div>

        {project.playUrl ? (
          <section id="play" className="mx-auto max-w-5xl px-6 pt-12">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                Play it
              </h2>
              <a
                href={project.playUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 transition hover:text-sky-300"
              >
                Open in a new tab
                <span aria-hidden>↗</span>
              </a>
            </div>
            <ProjectPlayer
              src={project.playUrl}
              title={project.name}
              aspect={project.playAspect}
            />
          </section>
        ) : null}

        <div className="mx-auto max-w-3xl px-6 pb-16 sm:pb-20">
          {project.body.trim() ? (
            <div className="mt-12 border-t border-zinc-800/80 pt-10">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                Overview
              </h2>
              <div className="note-mdx mt-4">
                <MDXContent source={project.body} />
              </div>
            </div>
          ) : null}

          {project.techStack.length > 0 ? (
            <div className="mt-12">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                Stack
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg border border-zinc-800 bg-zinc-900/60 px-3 py-1.5 text-sm text-zinc-300"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {project.links.length > 0 ? (
            <div className="mt-12">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                Links
              </h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-xl border border-zinc-700 bg-zinc-900/40 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-800/50"
                  >
                    {link.label}
                    <span className="ml-1.5 text-zinc-500">↗</span>
                  </a>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </main>
  );
}
