import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, GitCompareArrows } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { AppHeader } from "@/components/AppHeader";

export const Route = createFileRoute("/library")({
  head: () => ({
    meta: [
      { title: "Tulasi library — LeafLens" },
      { name: "description", content: "Browse Tulasi varieties with botanical details, recognition tips, care guidance and side-by-side comparison." },
      { property: "og:title", content: "Tulasi library — LeafLens" },
      { property: "og:description", content: "Browse and compare Tulasi varieties with verified botanical details." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LibraryPage,
});

type PlantRow = {
  key: string;
  botanical: string;
  description: string;
  names: { en?: string; kn?: string; te?: string };
  tips: string[];
  care: string;
};

function LibraryPage() {
  const [q, setQ] = useState("");
  const [compare, setCompare] = useState<string[]>([]);
  const { data: plants = [], isLoading } = useQuery({
    queryKey: ["plants"],
    queryFn: async () => {
      const { data, error } = await supabase.from("plants").select("*").order("key");
      if (error) throw error;
      return data as unknown as PlantRow[];
    },
  });

  const filtered = useMemo(() => {
    const n = q.trim().toLowerCase();
    if (!n) return plants;
    return plants.filter(
      (p) =>
        p.key.toLowerCase().includes(n) ||
        p.botanical.toLowerCase().includes(n) ||
        (p.names.en ?? "").toLowerCase().includes(n) ||
        p.description.toLowerCase().includes(n),
    );
  }, [plants, q]);

  const toggleCompare = (key: string) =>
    setCompare((c) => (c.includes(key) ? c.filter((k) => k !== key) : c.length < 2 ? [...c, key] : [c[1]!, key]));

  const comparePlants = compare.map((k) => plants.find((p) => p.key === k)).filter(Boolean) as PlantRow[];

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-5xl px-4 py-8">
        <h1 className="text-3xl text-primary">Tulasi library</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Verified botanical records for the varieties LeafLens knows. Select two to compare.
        </p>

        <div className="mt-5 flex items-center gap-2 rounded-xl border bg-card px-3">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name, botanical name or trait…"
            className="w-full bg-transparent py-2.5 text-sm outline-none"
          />
        </div>

        {isLoading && <p className="mt-6 text-sm text-muted-foreground">Loading plants…</p>}

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <article key={p.key} className="flex flex-col rounded-3xl border bg-card p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-xl">{p.names.en ?? p.key}</h2>
                  <p className="text-sm italic text-muted-foreground">{p.botanical}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {p.names.kn} · {p.names.te}
                  </p>
                </div>
                <button
                  onClick={() => toggleCompare(p.key)}
                  title="Compare"
                  className={`rounded-full border p-2 ${compare.includes(p.key) ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
                >
                  <GitCompareArrows className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-sm">{p.description}</p>
              <div className="mt-3 text-sm">
                <b>How to recognise it</b>
                <ul className="ml-4 list-disc text-muted-foreground">
                  {p.tips.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <p className="mt-3 rounded-xl bg-secondary p-3 text-sm text-secondary-foreground">
                <b>Care:</b> {p.care}
              </p>
            </article>
          ))}
        </div>

        {comparePlants.length === 2 && (
          <section className="mt-8 rounded-3xl border bg-card p-5">
            <h2 className="text-2xl">Side-by-side comparison</h2>
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
              {comparePlants.map((p) => (
                <div key={p.key} className="rounded-2xl bg-secondary p-4">
                  <h3 className="text-lg">{p.names.en ?? p.key}</h3>
                  <p className="italic text-muted-foreground">{p.botanical}</p>
                  <p className="mt-2">{p.description}</p>
                  <ul className="ml-4 mt-2 list-disc text-muted-foreground">
                    {p.tips.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <p className="mt-2"><b>Care:</b> {p.care}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}
