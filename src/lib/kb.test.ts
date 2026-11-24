import { describe, it, expect } from "vitest";
import { findPlant } from "./kb";
describe("dataset labels map to cards", () => {
  it("Ram Tulsi", () => expect(findPlant("Ram Tulsi")?.key).toBe("rama_tulsi"));
  it("Pune Ram Tulsi", () => expect(findPlant("Pune Ram Tulsi")?.key).toBe("pune_ram_tulsi"));
  it("Lemon Tulsi", () => expect(findPlant("Lemon Tulsi")?.key).toBe("lemon_tulsi"));
  it("Sabja Tulsi", () => expect(findPlant("Sabja_Tulsi")?.key).toBe("sabja_tulsi"));
  it("Krishna Tulsi", () => expect(findPlant("Krishna Tulsi")?.key).toBe("krishna_tulsi"));
  it("Basil Tulsi", () => expect(findPlant("Basil Tulsi")?.key).toBe("sweet_basil"));
});
