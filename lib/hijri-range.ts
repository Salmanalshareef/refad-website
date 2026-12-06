/**
 * The oldest Hijri year any date field offers.
 *
 * The tree records ancestors, not just living members, so the range has to
 * reach back further than a lifetime — a fixed floor rather than a count of
 * years back from today, so the oldest selectable year does not quietly creep
 * forward as the years pass and strand the earliest generations.
 */
export const EARLIEST_HIJRI_YEAR = 1200;

/**
 * Every selectable year, newest first.
 *
 * Both date fields share this so the same man can be entered from either one.
 * They used to disagree — one offered 120 years and the other 100 — which
 * meant a birth year accepted on the family tree page was missing from the
 * form inside a member's own family.
 */
export function hijriYearOptions(currentHijriYear: number): number[] {
  const span = Math.max(1, currentHijriYear - EARLIEST_HIJRI_YEAR + 1);
  return Array.from({ length: span }, (_, i) => currentHijriYear - i);
}
