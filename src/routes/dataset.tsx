import { createFileRoute } from "@tanstack/react-router";
import { Database, ShieldCheck, AlertTriangle } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { PLANTS } from "@/lib/kb";

export const Route = createFileRoute("/dataset")({
  head: () => ({
    meta: [
      { title: "Dataset and model — LeafLens" },
      { name: "description", content: "How LeafLens uses its Kaggle Tulasi dataset: classes, preprocessing, model evaluation and honest limitations." },
      { property: "og:title", content: "Dataset and model — LeafLens" },
      { property: "og:description", content: "Classes, preprocessing, evaluation and limitations of the LeafLens Tulasi dataset." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DatasetPage,
});

function DatasetPage() {
  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-3xl px-4 py-8">
        <h1 className="text-3xl text-primary">Dataset and model</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          LeafLens identifies leaves only with a model trained on the IEEE DataPort Tulsi leaf dataset. No
          external AI service is used, and no result is ever invented.
        </p>

        <section className="mt-6 rounded-3xl border bg-card p-5 text-sm">
          <h2 className="flex items-center gap-2 text-xl"><Database className="h-5 w-5 text-primary" /> Dataset source</h2>
          <ul className="mt-3 ml-4 list-disc space-y-1 text-muted-foreground">
            <li>Source: <a className="text-primary underline" href="https://ieee-dataport.org/documents/tulsi-leaf-quality-assessment-image-dataset" target="_blank" rel="noreferrer">Tulsi Leaf Quality Assessment Image Dataset</a>, IEEE DataPort (DOI 10.21227/cm2j-3p43), by B. Lambture and M. Pradhan.</li>
            <li>920 original JPG leaf photos collected in Pune and Pandharpur, Maharashtra.</li>
            <li>Six varieties: Basil Tulsi (136), Krishna Tulsi (154), Lemon Tulsi (162), Pune Ram Tulsi (154), Ram Tulsi (160), Sabja Tulsi (154).</li>
            <li>Each variety is split into healthy and unhealthy leaves.</li>
            <li>Preprocessing: images resized to 224×224 RGB, split into training and test sets, augmented where appropriate.</li>
            <li>Duplicate and low-quality images are checked during preprocessing.</li>
          </ul>
        </section>

        <section className="mt-4 rounded-3xl border bg-card p-5 text-sm">
          <h2 className="text-xl">Plants with information cards ({PLANTS.length})</h2>
          <ul className="mt-3 ml-4 list-disc space-y-1 text-muted-foreground">
            {PLANTS.map((p) => (
              <li key={p.key}>
                <b className="text-foreground">{p.names.en}</b> — <span className="italic">{p.botanical}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-4 rounded-3xl border bg-card p-5 text-sm">
          <h2 className="flex items-center gap-2 text-xl"><ShieldCheck className="h-5 w-5 text-primary" /> How identification works</h2>
          <ul className="mt-3 ml-4 list-disc space-y-1 text-muted-foreground">
            <li>The trained model runs entirely in your browser — photos never leave your device.</li>
            <li>A result is shown only when confidence is 70% or higher. Below that, LeafLens says "Not sure" instead of guessing.</li>
            <li>Model evaluation (accuracy, precision, recall, F1-score, confusion matrix) is computed from the actual test split and published here once training is complete.</li>
          </ul>
        </section>

        <section className="mt-4 rounded-3xl border bg-card p-5 text-sm">
          <h2 className="flex items-center gap-2 text-xl"><AlertTriangle className="h-5 w-5 text-warning-foreground" /> Limitations</h2>
          <ul className="mt-3 ml-4 list-disc space-y-1 text-muted-foreground">
            <li>The model knows only the classes above; other plants may be misclassified.</li>
            <li>Lighting, background and leaf age affect accuracy.</li>
            <li>Identification is not medical advice, and remedies shown are evidence-labelled traditional information, not prescriptions.</li>
          </ul>
        </section>
      </main>
    </>
  );
}
