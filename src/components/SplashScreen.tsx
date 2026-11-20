import { useCallback, useEffect, useRef, useState } from "react";

const MIN_MS = 2800;   // keep the mark on screen long enough to be read (entrance lands at ~2.3s)
const MAX_MS = 9000;   // never trap the user, even if loading hangs
const EXIT_MS = 520;   // must match the splash-out animation length

export function SplashScreen({ ready, onEnter }: { ready: boolean; onEnter: () => void }) {
  const [minDone, setMinDone] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const started = useRef(false);
  const enterBtn = useRef<HTMLButtonElement>(null);

  const beginExit = useCallback(() => {
    if (started.current) return;
    started.current = true;
    setLeaving(true);
    window.setTimeout(onEnter, EXIT_MS);
  }, [onEnter]);

  useEffect(() => {
    const a = window.setTimeout(() => setMinDone(true), MIN_MS);
    const b = window.setTimeout(() => setMinDone(true), MAX_MS);
    return () => { window.clearTimeout(a); window.clearTimeout(b); };
  }, []);

  useEffect(() => {
    if (minDone && ready) beginExit();
  }, [minDone, ready, beginExit]);

  useEffect(() => { enterBtn.current?.focus(); }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="LeafLens"
      onClick={beginExit}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-splash px-6 text-center text-splash-foreground ${leaving ? "splash-leaving" : ""}`}
    >
      <div className="splash-halo pointer-events-none absolute h-[26rem] w-[26rem] rounded-full bg-splash-line/20 blur-3xl" />

      <svg viewBox="0 0 120 120" className="splash-mark relative h-28 w-28" aria-hidden="true">
        <circle cx="60" cy="60" r="53" fill="none" stroke="var(--color-splash-line)" strokeOpacity="0.35" strokeWidth="1.5" />
        <path
          className="splash-outline"
          d="M60 22 C83 37 91 62 60 98 C29 62 37 37 60 22 Z"
          fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" pathLength={1}
        />
        <g className="splash-vein" fill="none" stroke="var(--color-splash-line)" strokeWidth="1.6" strokeLinecap="round">
          <path d="M60 33 L60 90" />
          <path d="M60 51 C68 49 74 54 77 61" />
          <path d="M60 51 C52 49 46 54 43 61" />
          <path d="M60 68 C66 66 71 70 73 76" />
          <path d="M60 68 C54 66 49 70 47 76" />
        </g>
      </svg>

      <h1 className="splash-rise-1 relative mt-7 text-5xl tracking-tight">LeafLens</h1>
      <p className="splash-rise-2 relative mt-3 text-sm text-splash-muted">
        Tulasi leaf identifier
        <span className="mx-2 opacity-40">·</span>
        <span className="font-body">ತುಳಸಿ</span>
        <span className="mx-1 opacity-40">/</span>
        <span className="font-body">తులసి</span>
      </p>

      <div className="splash-rise-2 relative mt-8 h-px w-44 overflow-hidden bg-splash-foreground/15">
        <div className="splash-line-fill h-px w-full bg-splash-line" />
      </div>
      <p role="status" className="splash-rise-3 relative mt-4 text-xs text-splash-muted">
        {ready ? "Ready" : "Loading the identifier…"}
      </p>

      <button
        ref={enterBtn}
        onClick={beginExit}
        className="splash-rise-3 relative mt-9 rounded-full border border-splash-foreground/25 px-6 py-2.5 text-sm font-semibold text-splash-foreground transition-colors hover:bg-splash-foreground/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-splash-line"
      >
        Enter
      </button>
      <p className="splash-rise-3 relative mt-6 text-[11px] text-splash-muted">
        Plant identification and traditional uses only. Not medical advice.
      </p>
    </div>
  );
}
