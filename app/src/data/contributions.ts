/* Contribution figures are read from GitHub on every page load.
   Nothing is saved, so nothing can go stale. */

export type ContributionDay = { date: string; count: number; level: number };



/* Live read. The page asks a public GitHub contributions service for the
   current year each time it loads, so the figure always matches GitHub and
   nothing is typed by hand. If the request fails the number is left blank
   rather than shown stale. */
export const contributionYear = 2026;

/* The page opens with the figure blank and fills it from the live read above,
   so no number is ever typed into this file. */
export const contributionFallback: { total: number | null; year: number } = {
  total: null,
  year: contributionYear,
};

const CONTRIB_API = 'https://github-contributions-api.jogruber.de/v4/Gunjannnn30';

export async function fetchContributions(
  year: number,
): Promise<{ total: number; days: ContributionDay[] } | null> {
  try {
    const res = await fetch(`${CONTRIB_API}?y=${year}`, { headers: { Accept: 'application/json' } });
    if (!res.ok) return null;
    const json: any = await res.json();
    const total = Number(json?.total?.[String(year)] ?? 0);
    const days: ContributionDay[] = Array.isArray(json?.contributions)
      ? json.contributions.map((d: any) => ({
          date: String(d.date),
          count: Number(d.count) || 0,
          level: Number(d.level) || 0,
        }))
      : [];
    if (!days.length) return null;
    return { total, days };
  } catch {
    return null;
  }
}
