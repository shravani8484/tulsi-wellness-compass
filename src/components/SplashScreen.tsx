import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import moonlight from "@/assets/leaflens-moonlight.jpg.asset.json";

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
      className={`splash-reference fixed inset-0 z-50 overflow-hidden bg-splash text-center text-splash-foreground ${leaving ? "splash-leaving" : ""}`}
    >
      <img src={moonlight.url} alt="Moonlit sky above a suspension bridge" className="splash-art pointer-events-none absolute" />
      <div className="splash-content absolute inset-x-0 flex flex-col items-center px-6">
        <h1 className="splash-title splash-rise-1">LeafLens</h1>
        <p className="splash-subtitle splash-rise-2 text-splash-muted">Tulasi leaf identifier</p>
        <Button
          ref={enterBtn}
          variant="ghost"
          onClick={beginExit}
          className="splash-explore splash-rise-3 rounded-full bg-splash-line text-splash-foreground hover:bg-splash-line/80 focus-visible:ring-splash-foreground"
        >
          EXPLORE
        </Button>
        <p role="status" className="sr-only">{ready ? "Ready" : "Loading the identifier…"}</p>
      </div>
      <div className="splash-pagination absolute inset-x-0 flex justify-center gap-2" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((dot) => <span key={dot} className={`h-1.5 w-1.5 rounded-full ${dot === 3 ? "bg-splash-foreground" : "bg-splash-muted/35"}`} />)}
      </div>
    </div>
  );
}
