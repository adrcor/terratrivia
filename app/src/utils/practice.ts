import type { Country } from "@/types/common";
import type { CountryStats, PracticeUnit } from "@/types/practice";

export function newCountryStats(cca2: string): CountryStats {
  return { cca2, reaction_time: 0, wpm: 0, count: 0 };
}

/**
 * Align the unit with the current country list. Stats of removed countries are
 * kept, so that progress survives if the local country list is outdated.
 */
export function reconcileCountries(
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
