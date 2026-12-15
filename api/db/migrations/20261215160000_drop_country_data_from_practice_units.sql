-- Flags wpm was computed from the length of the capital instead of the country name: rescale it.
-- Then drop the copies of the country name & capital from the stats of each country.
UPDATE "practice_units" SET "unit" = jsonb_set("unit", '{countryStats}', (
  SELECT coalesce(jsonb_object_agg(cca2, (stats - 'country' - 'answer') ||
    CASE WHEN "mode" = 'flags' AND length(stats->>'country') > 0 AND length(stats->>'answer') > 0
      THEN jsonb_build_object('wpm', floor((stats->>'wpm')::numeric * length(stats->>'country') / length(stats->>'answer')))
      ELSE '{}'::jsonb
    END), '{}'::jsonb)
  FROM jsonb_each("unit"->'countryStats') AS e(cca2, stats)
));
