import { describe, expect, it } from "vitest";
import { isSure, topK } from "./predict";

describe("confidence threshold", () => {
  it("0.69 is not sure", () => expect(isSure({ label: "a", prob: 0.69 })).toBe(false));
  it("0.70 is sure", () => expect(isSure({ label: "a", prob: 0.7 })).toBe(true));
  it("topK sorts and keeps 3", () => {
    const r = topK([0.1, 0.6, 0.2, 0.1], ["a", "b", "c", "d"]);
    expect(r.map((p) => p.label)).toEqual(["b", "c", "a"]);
  });
});
