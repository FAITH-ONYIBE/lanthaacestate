"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Heights (as a % of the mark's container) for the skyline silhouette,
 *  with the tallest bar carrying the brand's signature orange. */
const skylineBars = [
  { height: 44, tone: "bg-white/20" },
  { height: 68, tone: "bg-white/40" },
  { height: 100, tone: "bg-orange-500" },
  { height: 78, tone: "bg-white/40" },
  { height: 54, tone: "bg-white/20" },
];

interface PreloaderProps {
  /** Minimum time (ms) the preloader stays visible, even if the page loads
   *  instantly — avoids a jarring flash on fast connections. */
  minDurationMs?: number;
  /** Hard upper bound (ms) in case the `load` event never fires. */
  maxDurationMs?: number;
  /** Text announced to assistive tech and shown as the loading label. */
  label?: string;
}

/**
 * Full-viewport branded preloader shown while the page finishes loading.
 *
 * Rendered as the first element in the root layout's <body>, so its initial
 * (visible) state is part of the server-rendered HTML — nothing flashes
 * before it. It waits for the window `load` event (plus a minimum display
 * time for a calmer first impression), then fades out and unmounts.
 *
 * The skyline mark and progress indicator are driven by CSS animations
 * (see `globals.css`) so they run smoothly even before React hydrates, and
 * automatically respect `prefers-reduced-motion`.
 */
export function Preloader({
  minDurationMs = 1000,
  maxDurationMs = 6000,
  label = "Loading Residenza",
}: PreloaderProps) {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      setExiting(true);
      // Match the opacity transition duration below before unmounting.
      window.setTimeout(() => {
        setVisible(false);
        document.body.style.overflow = previousOverflow;
      }, 700);
    };

    const minTime = new Promise<void>((resolve) => {
      window.setTimeout(resolve, minDurationMs);
    });

    const pageReady = new Promise<void>((resolve) => {
      if (document.readyState === "complete") {
        resolve();
      } else {
        window.addEventListener("load", () => resolve(), { once: true });
      }
    });

    Promise.all([minTime, pageReady]).then(finish);

    // Safety net so the preloader can never get stuck indefinitely.
    const safety = window.setTimeout(finish, maxDurationMs);

    return () => {
      window.clearTimeout(safety);
      document.body.style.overflow = previousOverflow;
    };
  }, [minDurationMs, maxDurationMs]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy={!exiting}
      className={cn(
        "bp-grid fixed inset-0 z-[200] flex flex-col items-center justify-center gap-8 overflow-hidden bg-navy-950 transition-opacity duration-700 ease-[var(--ease-premium)]",
        exiting ? "pointer-events-none opacity-0" : "opacity-100"
      )}
    >
      {/* Ambient glow, echoing the CTA sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-orange-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-orange-500/10 blur-3xl"
      />

      {/* Skyline mark — rises in, then breathes gently while loading */}
      <div className="relative flex h-16 items-end gap-2 sm:h-20" aria-hidden="true">
        {skylineBars.map((bar, index) => (
          <span
            key={index}
            className={cn("preloader-bar w-2.5 rounded-sm sm:w-3", bar.tone)}
            style={{
              height: `${bar.height}%`,
              animationDelay: `${index * 0.08}s, ${0.9 + index * 0.08}s`,
            }}
          />
        ))}
      </div>

      {/* Wordmark + label */}
      <div className="preloader-fade text-center" style={{ animationDelay: "0.5s" }}>
        <p className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          lanthaacestate
        </p>
           </div>

      {/* Progress indicator */}
      <div
        className="preloader-fade relative h-[3px] w-40 overflow-hidden rounded-full bg-white/10 sm:w-48"
        style={{ animationDelay: "0.65s" }}
        aria-hidden="true"
      >
        <span className="preloader-progress absolute inset-0 rounded-full bg-orange-500" />
      </div>

      <span className="sr-only">{label}…</span>
    </div>
  );
}
