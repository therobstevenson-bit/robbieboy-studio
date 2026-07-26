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
          <button
            type="button"
            onClick={() => setStarted(true)}
            className="group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-zinc-950 transition hover:bg-zinc-900/70"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/80 text-2xl text-zinc-300 transition group-hover:border-sky-500/60 group-hover:text-sky-400">
              ▶
            </span>
            <span className="font-mono text-sm tracking-wide text-zinc-400 transition group-hover:text-zinc-200">
              Play {title} in your browser
            </span>
            <span className="text-xs text-zinc-600">
              Runs entirely on your machine — nothing to install
            </span>
          </button>
        )}
      </div>

      {started ? (
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-500">
          <button
            type="button"
            onClick={focusGame}
            className="rounded-md border border-zinc-800 px-2.5 py-1 text-zinc-400 transition hover:border-zinc-600 hover:text-zinc-200"
          >
            Click here if the keyboard stops responding
          </button>
          <button
            type="button"
            onClick={enterFullscreen}
            className="rounded-md border border-zinc-800 px-2.5 py-1 text-zinc-400 transition hover:border-zinc-600 hover:text-zinc-200"
          >
            Fullscreen
          </button>
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 underline underline-offset-4 transition hover:text-zinc-300"
          >
            Open in a new tab ↗
          </a>
        </div>
      ) : null}
    </div>
  );
}
