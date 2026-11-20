import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { classify, loadModel } from "@/lib/model";
import { isSure, topK, type Pred } from "@/lib/predict";
import { displayName, findPlant, type Lang } from "@/lib/kb";
import { SplashScreen } from "@/components/SplashScreen";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LeafLens — Tulasi leaf identifier" },
      { name: "description", content: "Identify Tulasi varieties from a leaf photo and read safe, evidence-labelled traditional uses." },
      { property: "og:title", content: "LeafLens — Tulasi leaf identifier" },
      { property: "og:description", content: "Identify Tulasi varieties from a leaf photo with your own trained model." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const EV = { traditional: "Traditional use", limited: "Limited evidence", stronger: "Stronger evidence" };

function Index() {
  const [lang, setLang] = useState<Lang>("en");
  const [agreed, setAgreed] = useState(true);
  const [img, setImg] = useState<string | null>(null);
  const [preds, setPreds] = useState<Pred[] | null>(null);
  const [ms, setMs] = useState(0);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [modelOk, setModelOk] = useState<boolean | null>(null);
  const [splash, setSplash] = useState(true);
  const [open, setOpen] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setLang((localStorage.getItem("lang") as Lang) || "en");
    setAgreed(localStorage.getItem("agreed") === "1");
    loadModel().then(() => setModelOk(true), () => setModelOk(false));
  }, []);

  useEffect(() => {
    document.body.style.overflow = splash ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [splash]);

  const pick = (f?: File) => {
    if (!f) return;
    setPreds(null); setErr(null); setOpen(false);
    setImg(URL.createObjectURL(f));
  };

  const run = async () => {
    if (!imgRef.current) return;
    setBusy(true); setErr(null);
    try {
      const r = await classify(imgRef.current);
      setPreds(topK(r.probs, r.labels)); setMs(r.ms);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Could not analyse this photo.");
    } finally { setBusy(false); }
  };

  const top = preds?.[0];
  const sure = isSure(top);
  const plant = sure && top ? findPlant(top.label) : undefined;

  return (
    <>
      {splash && <SplashScreen ready={modelOk !== null} onEnter={() => setSplash(false)} />}
      <main className="mx-auto min-h-screen max-w-md px-5 py-8">
      <header className="flex items-center justify-between">
        <h1 className="text-3xl text-primary">LeafLens</h1>
        <select value={lang} onChange={(e) => { setLang(e.target.value as Lang); localStorage.setItem("lang", e.target.value); }}
          className="rounded-full border bg-card px-3 py-1 text-sm">
          <option value="en">English</option><option value="kn">ಕನ್ನಡ</option><option value="te">తెలుగు</option>
        </select>
      </header>
      <p className="mt-1 text-sm text-muted-foreground">Identify Tulasi from a leaf photo. Not medical advice.</p>

      {modelOk === false && (
        <div className="mt-4 rounded-xl bg-warning p-3 text-sm text-warning-foreground">
          Model not found. Add your converted model (model.json + weight files) and labels.txt to the model folder.
        </div>
      )}

      <section className="mt-6 overflow-hidden rounded-3xl border bg-card">
        {img ? <img ref={imgRef} src={img} alt="Leaf" className="aspect-square w-full object-cover" />
          : <div className="flex aspect-square items-center justify-center text-muted-foreground">No photo yet</div>}
        <div className="grid grid-cols-2 gap-2 p-3">
          <label className="cursor-pointer rounded-xl bg-secondary py-3 text-center text-sm font-semibold text-secondary-foreground">
            Camera<input type="file" accept="image/*" capture="environment" hidden onChange={(e) => pick(e.target.files?.[0])} />
          </label>
          <label className="cursor-pointer rounded-xl bg-secondary py-3 text-center text-sm font-semibold text-secondary-foreground">
            Gallery<input type="file" accept="image/*" hidden onChange={(e) => pick(e.target.files?.[0])} />
          </label>
          {img && <>
            <button onClick={() => { setImg(null); setPreds(null); }} className="rounded-xl border py-3 text-sm">Remove</button>
            <button disabled={busy || !modelOk} onClick={run} className="rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground disabled:opacity-50">
              {busy ? "Analysing…" : "Identify"}
            </button>
          </>}
        </div>
      </section>

      {err && <p className="mt-4 rounded-xl bg-destructive p-3 text-sm text-destructive-foreground">{err}</p>}

      {preds && top && (
        <section className="mt-6 rounded-3xl border bg-card p-5">
          {sure ? <>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Result</p>
            <h2 className="text-2xl">{displayName(top.label, lang)}</h2>
            <p className="text-sm text-muted-foreground">{Math.round(top.prob * 100)}% confidence · {ms} ms</p>
          </> : <h2 className="text-xl text-warning-foreground">Not sure, please verify</h2>}
          <ul className="mt-4 space-y-2">
            {preds.map((p) => (
              <li key={p.label} className="text-sm">
                <div className="flex justify-between"><span>{displayName(p.label, lang)}</span><span>{Math.round(p.prob * 100)}%</span></div>
                <div className="mt-1 h-2 rounded-full bg-muted"><div className="h-2 rounded-full bg-primary" style={{ width: `${p.prob * 100}%` }} /></div>
              </li>
            ))}
          </ul>
          {plant && <button onClick={() => setOpen(!open)} className="mt-4 w-full rounded-xl bg-accent py-3 text-sm font-semibold text-accent-foreground">
            {open ? "Hide information card" : "Open information card"}</button>}
        </section>
      )}

      {open && plant && (
        <section className="mt-4 space-y-4 rounded-3xl border bg-card p-5 text-sm">
          <div><h3 className="text-xl">{plant.names[lang]}</h3><p className="italic text-muted-foreground">{plant.botanical}</p></div>
          <p>{plant.description}</p>
          <div><b>How to recognise it</b><ul className="ml-4 list-disc">{plant.tips.map((t) => <li key={t}>{t}</li>)}</ul></div>
          <div className="rounded-xl bg-warning p-3 text-warning-foreground">
            Caution: talk to a doctor first if you are pregnant, take blood thinners, or take diabetes medicine.
          </div>
          {plant.uses.length === 0 && <p className="text-muted-foreground">No traditional medicinal uses recorded.</p>}
          {plant.uses.map((u) => (
            <div key={u.condition} className="rounded-xl border p-3">
              <div className="flex justify-between gap-2"><b>Traditionally used for: {u.condition}</b>
                <span className="shrink-0 rounded-full bg-secondary px-2 text-xs">{EV[u.evidence]}</span></div>
              <p className="mt-1">{u.preparation}</p>
              <p className="mt-1 text-muted-foreground">Cautions: {u.cautions}</p>
              <p className="mt-1 text-destructive">See a doctor if: {u.seeDoctorIf}</p>
              <p className="mt-1 text-xs text-muted-foreground">Source: {u.source}</p>
            </div>
          ))}
          <p className="text-xs text-muted-foreground">This is general information, not medical advice. It does not replace a doctor.</p>
        </section>
      )}

      {!agreed && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-foreground/60 p-5">
          <div className="max-w-sm rounded-3xl bg-card p-6">
            <h2 className="text-xl">Before you start</h2>
            <p className="mt-2 text-sm text-muted-foreground">LeafLens identifies plants and shows traditional uses. It does not diagnose or cure any disease. Always consult a doctor for health problems.</p>
            <button onClick={() => { localStorage.setItem("agreed", "1"); setAgreed(true); }} className="mt-4 w-full rounded-xl bg-primary py-3 font-semibold text-primary-foreground">I understand</button>
          </div>
        </div>
      )}
      </main>
    </>
  );
}
