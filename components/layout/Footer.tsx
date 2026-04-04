import Link from "next/link";

/** Update these to your real profiles before launch. */
const SOCIAL = {
  github: "https://github.com/robbieboy",
  linkedin: "https://www.linkedin.com/in/robbieboy",
} as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-zinc-800/80 bg-zinc-950">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm space-y-3">
            <p className="text-sm font-semibold tracking-tight text-zinc-100">
              RobbieBoy Studio
            </p>
            <p className="text-sm leading-relaxed text-zinc-500">
              Software experiments, products, and build notes—minimal by design.
            </p>
          </div>

          <nav
            className="flex flex-wrap gap-x-10 gap-y-4 text-sm"
            aria-label="Footer"
          >
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                Connect
              </p>
              <ul className="space-y-2.5 text-zinc-400">
                <li>
                  <a
                    href={SOCIAL.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-zinc-100"
                  >
                    GitHub
                    <span className="ml-1 text-zinc-600">↗</span>
                  </a>
                </li>
                <li>
                  <a
                    href={SOCIAL.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-zinc-100"
                  >
                    LinkedIn
                    <span className="ml-1 text-zinc-600">↗</span>
                  </a>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="transition-colors hover:text-zinc-100"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                Site
              </p>
              <ul className="space-y-2.5 text-zinc-400">
                <li>
                  <Link
                    href="/projects"
                    className="transition-colors hover:text-zinc-100"
                  >
                    Projects
                  </Link>
                </li>
                <li>
                  <Link
                    href="/notes"
                    className="transition-colors hover:text-zinc-100"
                  >
                    Notes
                  </Link>
                </li>
                <li>
                  <Link
                    href="/now"
                    className="transition-colors hover:text-zinc-100"
                  >
                    Now
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-zinc-800/80 pt-8 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Rob Stevenson. All rights reserved.</p>
          <p className="text-zinc-600">Next.js · Tailwind · MDX</p>
        </div>
      </div>
    </footer>
  );
}
