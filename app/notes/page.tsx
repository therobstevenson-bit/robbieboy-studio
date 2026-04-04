import type { Metadata } from "next";
import { NoteCard } from "@/components/cards/NoteCard";
import { Container } from "@/components/layout/Container";
import { Hero } from "@/components/sections/Hero";
import { getAllNotes } from "@/lib/notes";

export const metadata: Metadata = {
  title: "Notes",
  description:
    "Technical build notes and logs—MDX in-repo, supporting projects.",
};

export default function NotesPage() {
  const notes = getAllNotes();

  return (
    <>
      <Hero
        eyebrow="Build notes"
        title="Notes"
        subtitle="Short, technical MDX—reverse chronological. These support projects; they are not a separate blog stream."
      />
      <section className="pb-16 sm:pb-24">
        <Container>
          <ol className="space-y-4">
            {notes.map((note) => (
              <li key={note.slug}>
                <NoteCard note={note} />
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
