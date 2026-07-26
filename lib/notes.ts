import fs from "fs";
import path from "path";
import matter from "gray-matter";

const NOTES_DIR = path.join(process.cwd(), "content", "notes");

/** Frontmatter for each MDX note in `/content/notes`. */
export type NoteFrontmatter = {
  title: string;
  date: string;
  summary: string;
  tags?: string[];
  /** Slug of a project in `content/projects` */
  relatedProject?: string;
  status?: "draft" | "published" | "archived";
};

export type NoteListItem = NoteFrontmatter & {
  slug: string;
};

export type NoteDocument = NoteListItem & {
  body: string;
};

function readNoteFile(slug: string): string | null {
  const filePath = path.join(NOTES_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  return fs.readFileSync(filePath, "utf8");
}

/**
 * Maps parsed gray-matter data to `NoteFrontmatter`.
 * Accepts legacy `description` as an alias for `summary`.
 */
function toFrontmatter(data: Record<string, unknown>): NoteFrontmatter {
  const title = typeof data.title === "string" ? data.title : "";
  const date = typeof data.date === "string" ? data.date : "";
  const summaryRaw =
    (typeof data.summary === "string" && data.summary) ||
    (typeof data.description === "string" && data.description) ||
    "";
  const tags = Array.isArray(data.tags)
    ? data.tags.filter((t): t is string => typeof t === "string")
    : undefined;
  const relatedProject =
    typeof data.relatedProject === "string" && data.relatedProject.trim()
      ? data.relatedProject.trim()
      : undefined;
  const status =
    data.status === "draft" ||
    data.status === "published" ||
    data.status === "archived"
      ? data.status
      : undefined;

  return {
    title,
    date,
    summary: summaryRaw,
    tags,
    relatedProject,
    status,
  };
}

/** ISO date string â†’ display (short: Mon DD, YYYY; long: Month DD, YYYY). */
export function formatNoteDate(
  iso: string,
  style: "short" | "long" = "short",
): string {
  try {
    const d = new Date(iso);
    return new Intl.DateTimeFormat("en", {
      year: "numeric",
      month: style === "long" ? "long" : "short",
      day: "numeric",
    }).format(d);
  } catch {
    return iso;
  }
}

/**
 * Split a note file into frontmatter metadata and MDX body.
 */
export function parseNoteFile(raw: string): {
  data: NoteFrontmatter;
  body: string;
} {
  const { data, content } = matter(raw);
  return {
    data: toFrontmatter(data as Record<string, unknown>),
    body: content,
  };
}

export function getNoteSlugs(): string[] {
  if (!fs.existsSync(NOTES_DIR)) return [];
  return fs
    .readdirSync(NOTES_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getAllNotes(): NoteListItem[] {
  const slugs = getNoteSlugs();
  const notes: NoteListItem[] = [];

  for (const slug of slugs) {
    const raw = readNoteFile(slug);
    if (!raw) continue;
    const { data } = parseNoteFile(raw);
    notes.push({
      slug,
      ...data,
    });
  }

  return notes.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

export function getNoteBySlug(slug: string): NoteDocument | null {
  const raw = readNoteFile(slug);
  if (!raw) return null;
  const { data, body } = parseNoteFile(raw);
  return {
    slug,
    ...data,
    body,
  };
}

export function getRecentNotes(limit = 3): NoteListItem[] {
  return getAllNotes().slice(0, limit);
}
