import Link from "next/link";
import { Container } from "@/components/layout/Container";

export default function NotFound() {
  return (
    <div className="py-24 sm:py-32">
      <Container>
        <p className="text-sm font-medium text-muted">404</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
          Page not found
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
          That route doesn&apos;t exist—maybe it moved, or the URL was mistyped.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex text-sm font-medium text-accent hover:text-accent/90"
        >
          ← Back home
        </Link>
      </Container>
    </div>
  );
}
