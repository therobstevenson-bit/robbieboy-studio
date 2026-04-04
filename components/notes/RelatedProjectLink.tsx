import Link from "next/link";
import { getProjectBySlug } from "@/lib/projects";

type RelatedProjectLinkProps = {
  projectSlug: string;
  variant?: "card" | "detail";
};

/**
 * Resolves `projectSlug` against local project data; renders nothing if missing.
 */
export function RelatedProjectLink({
  projectSlug,
  variant = "card",
}: RelatedProjectLinkProps) {
  const project = getProjectBySlug(projectSlug);
  if (!project) return null;

  if (variant === "detail") {
    return (
      <div className="rounded-xl border border-zinc-800/90 bg-zinc-900/40 px-4 py-3">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">
          Related project
        </p>
        <Link
          href={`/projects/${project.slug}`}
          className="mt-1 inline-block text-sm font-medium text-sky-400 transition-colors hover:text-sky-300"
        >
          {project.name}
          <span className="ml-1 text-zinc-500">→</span>
        </Link>
      </div>
    );
  }

  return (
    <p className="mt-3 text-xs text-zinc-500">
      <span className="text-zinc-600">Project · </span>
      <Link
        href={`/projects/${project.slug}`}
        className="font-medium text-zinc-300 underline-offset-4 hover:text-sky-400 hover:underline"
      >
        {project.name}
      </Link>
    </p>
  );
}
