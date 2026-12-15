import type { Country, Mode } from "@/types/common";
import type { CountryStats, PracticeUnit } from "@/types/practice";

export function newCountryStats(cca2: string): CountryStats {
  return { cca2, reaction_time: 0, wpm: 0, count: 0 };
}

/**
 * Units used to store a copy of each country's name and capital, and wpm was
 * always computed from the capital, even in flags mode. Rescale flags wpm to
 * the name that was actually typed, then drop the copy so this runs only once.
 */
function migrateStats(stats: CountryStats, mode: Mode): void {
  if (stats.answer === undefined && stats.country === undefined) return;

  if (mode === "flags" && stats.country && stats.answer) {
    stats.wpm = Math.floor(
      (stats.wpm * stats.country.length) / stats.answer.length,
    );
  }
  delete stats.country;
  delete stats.answer;
}

/**
 * Align the unit with the current country list. Stats of removed countries are
 * kept, so that progress survives if the local country list is outdated.
 */
function reconcileCountries(
  unit: PracticeUnit,
  countries: Array<Country>,
): void {
  const current = new Set(countries.map((c) => c.cca2));
  const known = new Set(unit.countries);
  const added = [...current].filter((cca2) => !known.has(cca2)).sort();

  if (unit.countries.some((cca2) => !current.has(cca2))) {
    unit.discovered = unit.countries
      .slice(0, unit.discovered)
      .filter((cca2) => current.has(cca2)).length;
    unit.countries = unit.countries.filter((cca2) => current.has(cca2));
  }
  // append, to keep the already discovered countries first
  if (added.length > 0) {
    unit.countries.push(...added);
  }
  for (const cca2 of unit.countries) {
    if (!unit.countryStats[cca2]) {
      unit.countryStats[cca2] = newCountryStats(cca2);
    }
  }
}

export function normalizeUnit(
  unit: PracticeUnit,
  countries: Array<Country>,
): void {
  for (const stats of Object.values(unit.countryStats)) {
    migrateStats(stats, unit.mode);
  }
  reconcileCountries(unit, countries);
}
