import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — LeafLens" },
      { name: "description", content: "Your Tulasi identification history and saved plant collection." },
      { property: "og:title", content: "Dashboard — LeafLens" },
      { property: "og:description", content: "Your Tulasi identification history and collection." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const history = useQuery({
    queryKey: ["identifications"],
    queryFn: async () => {
      const { data, error } = await supabase.from("identifications").select("*").order("created_at", { ascending: false }).limit(50);
      if (error) throw error;
      return data;
    },
  });
  const coll = useQuery({
    queryKey: ["collections"],
    queryFn: async () => {
      const { data, error } = await supabase.from("collections").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
  return (
    <main className="mx-auto max-w-3xl space-y-6 px-5 py-8">
      <h1 className="text-3xl text-primary">Your dashboard</h1>
      <section className="rounded-3xl border bg-card p-5">
        <h2 className="text-xl">Identification history</h2>
        {history.data?.length ? (
          <ul className="mt-3 divide-y text-sm">
            {history.data.map((h) => (
              <li key={h.id} className="flex justify-between py-2">
                <span>{h.label}</span>
                <span className="text-muted-foreground">{Math.round(h.confidence * 100)}% · {new Date(h.created_at).toLocaleDateString()}</span>
              </li>
            ))}
          </ul>
        ) : <p className="mt-2 text-sm text-muted-foreground">No identifications yet. <Link to="/" className="text-primary underline">Identify a leaf</Link>.</p>}
      </section>
      <section className="rounded-3xl border bg-card p-5">
        <h2 className="text-xl">My collection</h2>
        {coll.data?.length ? (
          <ul className="mt-3 divide-y text-sm">{coll.data.map((c) => <li key={c.id} className="py-2">{c.plant_key}{c.notes && ` — ${c.notes}`}</li>)}</ul>
        ) : <p className="mt-2 text-sm text-muted-foreground">Nothing saved yet. Browse the <Link to="/library" className="text-primary underline">plant library</Link>.</p>}
      </section>
    </main>
  );
}
