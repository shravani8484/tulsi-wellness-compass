// Loads the model once from /model/ (TF.js format) and runs it.
import type * as TF from "@tensorflow/tfjs";

let cache: Promise<{ tf: typeof TF; model: TF.GraphModel | TF.LayersModel; labels: string[] }> | null = null;

export function loadModel() {
  if (!cache) {
    cache = (async () => {
      const tf = await import("@tensorflow/tfjs");
      await tf.ready();
      const res = await fetch("/model/labels.txt");
      if (!res.ok) throw new Error("labels.txt not found in /model");
      const labels = (await res.text()).split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
      let model: TF.GraphModel | TF.LayersModel;
      try {
        model = await tf.loadGraphModel("/model/model.json");
      } catch {
        model = await tf.loadLayersModel("/model/model.json");
      }
      return { tf, model, labels };
    })();
    cache.catch(() => (cache = null));
  }
  return cache;
}

// 224x224 RGB, float32, raw 0-255 (model rescales itself).
export async function classify(img: HTMLImageElement) {
  const { tf, model, labels } = await loadModel();
  const t0 = performance.now();
  const out = tf.tidy(() => {
    const x = tf.browser.fromPixels(img, 3).resizeBilinear([224, 224]).toFloat().expandDims(0);
    return model.predict(x) as TF.Tensor;
  });
  const probs = Array.from(await out.data());
  out.dispose();
  return { probs, labels, ms: Math.round(performance.now() - t0) };
}
