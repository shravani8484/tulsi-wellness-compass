import { Link } from "@tanstack/react-router";
import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, AlertTriangle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { AppHeader } from "@/components/AppHeader";

export const Route = createFileRoute("/remedies")({
  head: () => ({
    meta: [
      { title: "Evidence-labelled remedies — LeafLens" },
      { name: "description", content: "Traditional Tulasi remedies with honest evidence labels, research references, safety warnings and contraindications." },
      { property: "og:title", content: "Evidence-labelled remedies — LeafLens" },
      { property: "og:description", content: "Traditional Tulasi remedies with honest evidence labels and safety warnings." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: RemediesPage,
});

export const EVIDENCE_LABELS: Record<string, string> = {
  traditional_knowledge: "Traditional Knowledge",
  preliminary_evidence: "Preliminary Evidence",
  limited_human_evidence: "Limited Human Evidence",
  clinical_evidence: "Clinical Evidence",
  insufficient_evidence: "Insufficient Evidence",
};

const EVIDENCE_ORDER = Object.keys(EVIDENCE_LABELS);

type RemedyRow = {
  id: string;
  plant_key: string;
  name: string;
  traditional_usage: string;
  ingredients: string;
  preparation: string;
  claimed_benefits: string;
  evidence: string;
  research_references: string;
  limitations: string;
  safety_warnings: string;
  contraindications: string;
  plants: { names: { en?: string } } | null;
};

function RemediesPage() {
  const [q, setQ] = useState("");
  const [ev, setEv] = useState<string>("all");
  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ["auth-user"],
    queryFn: async () => (await supabase.auth.getUser()).data.user,
    staleTime: 60_000,
  });
  const { data: remedies = [], isLoading } = useQuery({
    enabled: !!user,
    queryKey: ["remedies"],
    queryFn: async () => {
      const { data, error } = await supabase.from("remedies").select("*, plants(names)").order("name");
      if (error) throw error;
      return data as unknown as RemedyRow[];
    },
  });

  const filtered = useMemo(() => {
    const n = q.trim().toLowerCase();
    return remedies.filter(
      (r) =>
        (ev === "all" || r.evidence === ev) &&
        (!n ||
          r.name.toLowerCase().includes(n) ||
          r.traditional_usage.toLowerCase().includes(n) ||
          r.claimed_benefits.toLowerCase().includes(n)),
    );
  }, [remedies, q, ev]);

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-5xl px-4 py-8">
        <h1 className="text-3xl text-primary">Herbal remedy library</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Every remedy carries an honest evidence label. Traditional use is not scientific proof —
          always consult a doctor for health problems.
        </p>
        {!userLoading && !user && (
          <p className="mt-4 rounded-xl border bg-card p-4 text-sm">
            Please <Link to="/auth" search={{ redirect: "/remedies" }} className="font-semibold text-primary underline">sign in</Link> to read the remedy library.
          </p>
        )}

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <div className="flex flex-1 items-center gap-2 rounded-xl border bg-card px-3">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search remedies…"
              className="w-full bg-transparent py-2.5 text-sm outline-none"
            />
          </div>
          <select
            value={ev}
            onChange={(e) => setEv(e.target.value)}
            className="rounded-xl border bg-card px-3 py-2.5 text-sm"
          >
            <option value="all">All evidence levels</option>
            {EVIDENCE_ORDER.map((k) => (
              <option key={k} value={k}>{EVIDENCE_LABELS[k]}</option>
            ))}
          </select>
        </div>

        {isLoading && <p className="mt-6 text-sm text-muted-foreground">Loading remedies…</p>}

        <div className="mt-6 space-y-4">
          {filtered.map((r) => (
            <article key={r.id} className="rounded-3xl border bg-card p-5 text-sm">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-xl">{r.name}</h2>
                  <p className="text-muted-foreground">
                    {r.plants?.names?.en ?? r.plant_key} · {r.traditional_usage}
                  </p>
                </div>
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                  {EVIDENCE_LABELS[r.evidence] ?? r.evidence}
                </span>
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <p><b>Ingredients:</b> {r.ingredients}</p>
                <p><b>Preparation:</b> {r.preparation}</p>
                <p><b>Claimed benefits:</b> {r.claimed_benefits}</p>
                <p><b>Research references:</b> {r.research_references}</p>
              </div>
              <p className="mt-3 text-muted-foreground"><b>Scientific limitations:</b> {r.limitations}</p>
              <div className="mt-3 rounded-xl bg-warning p-3 text-warning-foreground">
                <p className="flex items-center gap-1.5"><AlertTriangle className="h-4 w-4" /> <b>Safety:</b> {r.safety_warnings}</p>
                <p className="mt-1"><b>Do not use if:</b> {r.contraindications}</p>
              </div>
            </article>
          ))}
          {!isLoading && filtered.length === 0 && (
            <p className="text-sm text-muted-foreground">No remedies match your search.</p>
          )}
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          This is general information, not medical advice. It does not replace a doctor.
        </p>
      </main>
    </>
  );
}
