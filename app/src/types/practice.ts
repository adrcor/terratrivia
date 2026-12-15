import type { Mode, Region } from "./common";

export interface CountryStats {
  cca2: string;
  reaction_time: number;
  wpm: number;
  count: number;

  // legacy copies of the country data, removed by normalizeUnit
  country?: string;
  answer?: string;
}

export interface PracticeUnit {
  region: Region;
  mode: Mode;
  count: number;
  discovered: number;
  countries: Array<string>;
  countryStats: Record<string, CountryStats>;
}

export type PracticeUnits = Partial<Record<`${Mode}:${Region}`, PracticeUnit>>;

export interface PracticeAnswer {
  cca2: string;
  answer: string;
  reaction_time: number;
  typing_time: number;
  valid: boolean;
}

export interface UnitSummary {
  validated: number;
  completed: number;
  average_score: number;
  average_reaction_time: number;
  average_wpm: number;
}
