import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { MDXContent } from "@/components/mdx/MDXContent";
import { RelatedProjectLink } from "@/components/notes/RelatedProjectLink";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatNoteDate, getNoteBySlug, getNoteSlugs } from "@/lib/notes";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getNoteSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) return { title: "Note" };
  return {
    title: note.title,
    description: note.summary,
  };
}

export default async function NoteDetailPage({ params }: Props) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) notFound();

  const status = note.status ?? "published";

  return (
    <article className="pb-20 sm:pb-24">
      <header className="border-b border-border">
        <Container className="!max-w-2xl py-12 sm:py-14">
          <p className="text-sm text-muted">
            <Link href="/notes" className="hover:text-accent">
              Notes
            </Link>
            <span className="mx-2 text-border-strong">/</span>
            <span className="text-foreground/90">{note.title}</span>
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <StatusBadge variant="note" status={status} />
            <time
              className="font-mono text-sm text-muted"
              dateTime={note.date}
              suppressHydrationWarning
            >
              {formatNoteDate(note.date, "long")}
            </time>
          </div>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-foreground sm:text-[2rem] sm:leading-tight">
            {note.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-[1.0625rem]">
            {note.summary}
          </p>
          {note.tags && note.tags.length > 0 ? (
            <ul className="mt-6 flex flex-wrap gap-2">
              {note.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-border/80 bg-background/40 px-2 py-0.5 font-mono text-xs text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}
          {note.relatedProject ? (
            <div className="mt-8">
              <RelatedProjectLink
                projectSlug={note.relatedProject}
                variant="detail"
              />
            </div>
          ) : null}
        </Container>
      </header>

      <Container className="!max-w-2xl pt-12 sm:pt-14">
        <div className="note-mdx">
          <MDXContent source={note.body} />
        </div>
      </Container>
    </article>
  );
}
