import fs from "fs";
import path from "path";
import matter from "gray-matter";

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

export type ProjectStatus = "experiment" | "active" | "paused" | "shipped";

/** External links (repo, live site, write-up, etc.) */
export type ProjectLink = {
  label: string;
  href: string;
};

/** Frontmatter for each MDX project in `/content/projects`. */
export type ProjectFrontmatter = {
  name: string;
  status: ProjectStatus;
  shortDescription: string;
  techStack: string[];
  links: ProjectLink[];
  featured: boolean;
  year: string;
  tags: string[];
  /** Path under `public`, e.g. `/images/projects/slug.svg` */
  image: string;
  /** Sort key. ISO date of the last meaningful push; falls back to `year`. */
  date: string;
  /** Path under `public` to a self-contained playable build, if any. */
  playUrl?: string;
  /** CSS `aspect-ratio` for the embedded player. Defaults to `16 / 10`. */
  playAspect?: string;
};

export type Project = ProjectFrontmatter & {
  slug: string;
};

export type ProjectDocument = Project & {
  /** MDX body for the project detail page */
  body: string;
};

function readProjectFile(slug: string): string | null {
  const filePath = path.join(PROJECTS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  return fs.readFileSync(filePath, "utf8");
}

function asStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((v): v is string => typeof v === "string")
    : [];
}

function asLinks(value: unknown): ProjectLink[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((entry) => {
    if (!entry || typeof entry !== "object") return [];
    const { label, href } = entry as Record<string, unknown>;
    if (typeof label !== "string" || typeof href !== "string") return [];
    return [{ label, href }];
  });
}

function asStatus(value: unknown): ProjectStatus {
  return value === "experiment" ||
    value === "active" ||
    value === "paused" ||
    value === "shipped"
    ? value
    : "experiment";
}

/**
 * Maps parsed gray-matter data to `ProjectFrontmatter`.
 * Only `name` is truly required — everything else has a sane default so a new
 * project can start as a few lines of frontmatter and grow from there.
 */
function toFrontmatter(
  data: Record<string, unknown>,
  slug: string,
): ProjectFrontmatter {
  const year =
    typeof data.year === "string"
      ? data.year
      : typeof data.year === "number"
        ? String(data.year)
        : String(new Date().getFullYear());

  const shortDescription =
    (typeof data.shortDescription === "string" && data.shortDescription) ||
    (typeof data.summary === "string" && data.summary) ||
    "";

  return {
    name: typeof data.name === "string" ? data.name : slug,
    status: asStatus(data.status),
    shortDescription,
    techStack: asStringArray(data.techStack),
    links: asLinks(data.links),
    featured: data.featured === true,
    year,
    tags: asStringArray(data.tags),
    image:
      typeof data.image === "string" && data.image.trim()
        ? data.image.trim()
        : `/images/projects/${slug}.svg`,
    date: typeof data.date === "string" ? data.date : `${year}-01-01`,
    playUrl:
      typeof data.playUrl === "string" && data.playUrl.trim()
        ? data.playUrl.trim()
        : undefined,
    playAspect:
      typeof data.playAspect === "string" && data.playAspect.trim()
        ? data.playAspect.trim()
        : undefined,
  };
}

/** Split a project file into frontmatter metadata and MDX body. */
export function parseProjectFile(
  raw: string,
  slug: string,
): { data: ProjectFrontmatter; body: string } {
  const { data, content } = matter(raw);
  return {
    data: toFrontmatter(data as Record<string, unknown>, slug),
    body: content,
  };
}

export function getProjectSlugs(): string[] {
  if (!fs.existsSync(PROJECTS_DIR)) return [];
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

/**
 * All projects, most recently worked on first (`date`, then name).
 */
export function getAllProjects(): Project[] {
  const projects: Project[] = [];

  for (const slug of getProjectSlugs()) {
    const raw = readProjectFile(slug);
    if (!raw) continue;
    const { data } = parseProjectFile(raw, slug);
    projects.push({ slug, ...data });
  }

  return projects.sort((a, b) => {
    const diff = new Date(b.date).getTime() - new Date(a.date).getTime();
    if (diff !== 0) return diff;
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

/** Projects with a self-contained build playable on the site. */
export function getPlayableProjects(): Project[] {
  return getAllProjects().filter((p) => p.playUrl);
}

export function getProjectBySlug(slug: string): ProjectDocument | undefined {
  const raw = readProjectFile(slug);
  if (!raw) return undefined;
  const { data, body } = parseProjectFile(raw, slug);
  return { slug, ...data, body };
}
