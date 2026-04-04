import { projects, type Project } from "@/data/projects";

export type { Project };

/**
 * All projects, newest year first (stable sort for listings).
 */
export function getAllProjects(): Project[] {
  return [...projects].sort((a, b) => {
    const ya = parseInt(a.year, 10);
    const yb = parseInt(b.year, 10);
    if (yb !== ya) return yb - ya;
    return a.name.localeCompare(b.name);
  });
}

/** Featured projects for home and highlights, capped by `limit`. */
export function getFeaturedProjects(limit = 3): Project[] {
  return getAllProjects()
    .filter((p) => p.featured)
    .slice(0, limit);
}

/** Projects currently marked `active` — homepage “actively building”. */
export function getActiveProjects(): Project[] {
  return getAllProjects().filter((p) => p.status === "active");
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
