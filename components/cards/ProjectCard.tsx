import Link from "next/link";
import type { Project } from "@/lib/projects";
import { ProjectCoverImage } from "@/components/projects/ProjectCoverImage";
import { StatusBadge } from "@/components/ui/StatusBadge";

type ProjectCardProps = {
  project: Project;
  /** First cards on the homepage can use priority loading */
  priorityImage?: boolean;
};

export function ProjectCard({ project, priorityImage = false }: ProjectCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-900/30 shadow-sm shadow-black/20 transition duration-500 ease-out hover:-translate-y-1 hover:border-zinc-600/90 hover:bg-zinc-900/50 hover:shadow-xl hover:shadow-black/40">
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-zinc-950"
        aria-label={`View ${project.name}`}
      >
        <ProjectCoverImage
          src={project.image}
          alt={project.name}
          priority={priorityImage}
          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent opacity-80 transition duration-500 group-hover:opacity-70"
          aria-hidden
        />
      </Link>

      {/* Outside the cover Link — an anchor cannot be nested inside another. */}
      {project.playUrl ? (
        <a
          href={project.playUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-sky-500/40 bg-zinc-950/85 px-2.5 py-1 text-xs font-medium text-sky-200/90 backdrop-blur-sm transition hover:border-sky-400 hover:bg-sky-500/25 hover:text-sky-100"
          aria-label={`Play ${project.name} in a new tab`}
        >
          <span aria-hidden>▶</span>
          Play
          <span aria-hidden className="text-sky-300/70">
            ↗
          </span>
        </a>
      ) : null}

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge variant="project" status={project.status} />
          <span className="font-mono text-xs text-zinc-500">{project.year}</span>
        </div>

        <h3 className="mt-3 text-lg font-semibold tracking-tight text-zinc-100 sm:text-xl">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors hover:text-sky-400"
          >
            {project.name}
            <span className="ml-1 inline-block text-zinc-500 transition duration-300 group-hover:translate-x-0.5 group-hover:text-sky-400/80">
              →
            </span>
          </Link>
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">
          {project.shortDescription}
        </p>

        {project.techStack.length > 0 ? (
          <p className="mt-4 font-mono text-[11px] leading-relaxed text-zinc-500">
            {project.techStack.join(" · ")}
          </p>
        ) : null}

        <ul className="mt-3 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-zinc-700/60 bg-zinc-950/50 px-2 py-0.5 text-xs text-zinc-400"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
