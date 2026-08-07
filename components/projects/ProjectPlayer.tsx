"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type ProjectPlayerProps = {
  /** Path under `public`, e.g. `/play/swarm/index.html` */
  src: string;
  /** Project name, used for the iframe title and button copy */
  title: string;
  /** CSS `aspect-ratio` for the frame. Defaults to `16 / 10`. */
  aspect?: string;
};

/**
 * Embeds a self-contained game from `/public/play`. The iframe stays unloaded
 * until the visitor opts in, so the page never pays for a game nobody plays and
 * no game starts making noise on its own.
 *
 * A framed game inside a scrolling page is a compromise, so opening it in its
 * own tab is offered as an equal first choice rather than a fallback — before
 * starting, while playing, and from the section header above.
 *
 * These games are keyboard-driven, so the iframe has to be focused explicitly —
 * a click inside a cross-document frame does not always move focus on its own.
 */
export function ProjectPlayer({
  src,
  title,
  aspect = "16 / 10",
}: ProjectPlayerProps) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  const focusGame = useCallback(() => {
    frameRef.current?.contentWindow?.focus();
  }, []);

  // Focus once the frame has actually loaded, not just when it is mounted.
  useEffect(() => {
    if (!started) return;
    const frame = frameRef.current;
    if (!frame) return;
    frame.addEventListener("load", focusGame);
    return () => frame.removeEventListener("load", focusGame);
  }, [started, focusGame]);

  const enterFullscreen = useCallback(() => {
    setStarted(true);
    wrapperRef.current?.requestFullscreen?.().then(focusGame, () => {});
  }, [focusGame]);

  return (
    <div>
      <div
        ref={wrapperRef}
        className="relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-black shadow-lg shadow-black/30"
        style={{ aspectRatio: aspect }}
      >
        {started ? (
          <iframe
            ref={frameRef}
            src={src}
            title={`${title} — playable`}
            className="h-full w-full border-0 bg-black"
            allow="fullscreen; autoplay"
            onMouseEnter={focusGame}
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-zinc-950 px-6 text-center">
            <div className="flex flex-col items-center gap-4 sm:flex-row">
              <a
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-sky-500/50 bg-sky-500/15 px-5 py-3 text-sm font-semibold text-sky-100 transition hover:border-sky-400 hover:bg-sky-500/25"
              >
                <span aria-hidden>▶</span>
                Play in a new tab
                <span aria-hidden className="text-sky-300/70">
                  ↗
                </span>
              </a>
              <button
                type="button"
                onClick={() => setStarted(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/60 px-5 py-3 text-sm font-medium text-zinc-300 transition hover:border-zinc-500 hover:bg-zinc-800/70 hover:text-zinc-100"
              >
                Play here instead
              </button>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-zinc-600">
              A new tab gives {title} the whole window — recommended. Either way it
              runs entirely on your machine, with nothing to install.
            </p>
          </div>
        )}
      </div>

      {started ? (
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-sky-500/40 bg-sky-500/10 px-2.5 py-1 font-medium text-sky-200 transition hover:border-sky-400/70 hover:bg-sky-500/20"
          >
            Open in a new tab ↗
          </a>
          <button
            type="button"
            onClick={enterFullscreen}
            className="rounded-md border border-zinc-800 px-2.5 py-1 text-zinc-400 transition hover:border-zinc-600 hover:text-zinc-200"
          >
            Fullscreen
          </button>
          <button
            type="button"
            onClick={focusGame}
            className="rounded-md border border-zinc-800 px-2.5 py-1 text-zinc-500 transition hover:border-zinc-600 hover:text-zinc-200"
          >
            Click here if the keyboard stops responding
          </button>
        </div>
      ) : null}
    </div>
  );
}
