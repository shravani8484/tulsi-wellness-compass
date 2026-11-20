// Simple rules for turning model probabilities into a result.
export const THRESHOLD = 0.7;

export type Pred = { label: string; prob: number };

export function topK(probs: number[], labels: string[], k = 3): Pred[] {
  return probs
    .map((prob, i) => ({ label: labels[i] ?? `class_${i}`, prob }))
    .sort((a, b) => b.prob - a.prob)
    .slice(0, k);
}

// Below the threshold we never guess.
export function isSure(top: Pred | undefined): boolean {
  return !!top && top.prob >= THRESHOLD;
}
