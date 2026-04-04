import Link from "next/link";
import { Container } from "@/components/layout/Container";

const nav = [
  { href: "/projects", label: "Projects" },
  { href: "/notes", label: "Notes" },
  { href: "/now", label: "Now" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/80 backdrop-blur-md">
      <Container className="flex h-14 items-center justify-between gap-4">
        <Link
          href="/"
          className="min-w-0 shrink font-semibold tracking-tight text-foreground transition-colors hover:text-accent"
        >
          RobbieBoy{" "}
          <span className="font-normal text-muted">Studio</span>
        </Link>
        <nav
          className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1 text-sm text-muted"
          aria-label="Primary"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}
