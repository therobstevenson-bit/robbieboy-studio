import Link from "next/link";
import { formatNoteDate, type NoteListItem } from "@/lib/notes";
import { RelatedProjectLink } from "@/components/notes/RelatedProjectLink";
import { StatusBadge } from "@/components/ui/StatusBadge";

type NoteCardProps = {
  note: NoteListItem;
};

export function NoteCard({ note }: NoteCardProps) {
  const status = note.status ?? "published";

  return (
    <article className="group rounded-2xl border border-zinc-800/90 bg-zinc-900/30 p-5 shadow-sm shadow-black/15 transition duration-500 ease-out hover:-translate-y-0.5 hover:border-zinc-600/90 hover:bg-zinc-900/45 hover:shadow-lg hover:shadow-black/30 sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge variant="note" status={status} />
        <time
          className="font-mono text-xs text-zinc-500"
          dateTime={note.date}
          suppressHydrationWarning
        >
          {formatNoteDate(note.date, "short")}
        </time>
      </div>
      <h3 className="mt-4 text-lg font-semibold tracking-tight text-zinc-100">
        <Link
          href={`/notes/${note.slug}`}
          className="transition-colors hover:text-sky-400"
        >
          {note.title}
          <span className="ml-1 inline-block text-zinc-500 transition duration-300 group-hover:translate-x-0.5 group-hover:text-sky-400/80">
            →
          </span>
        </Link>
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-400">{note.summary}</p>
      {note.relatedProject ? (
        <RelatedProjectLink projectSlug={note.relatedProject} variant="card" />
      ) : null}
      {note.tags && note.tags.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-2">
          {note.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-zinc-700/60 bg-zinc-950/50 px-2 py-0.5 text-xs text-zinc-400"
            >
              {tag}
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
