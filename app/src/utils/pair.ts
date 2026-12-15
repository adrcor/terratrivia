import type { Country, Mode, Pair } from "@/types/common";

export function newPair(c: Country, m: Mode): Pair {
  if (m === "capitals") {
    return {
      prompt: c.name,
      expected: c.capital,
    };
  }
  return {
    prompt: c.flag,
    expected: c.name,
  };
}
