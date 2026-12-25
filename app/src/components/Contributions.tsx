import { useEffect, useMemo, useState } from 'react';
import { contributionFallback, type ContributionDay } from '../data/contributions';
import { proof } from '../data/site';
import { Reveal } from './Reveal';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

type Props = {
  onTotal: (total: number, year: number) => void;
};

export function Contributions({ onTotal }: Props) {
  const [year, setYear] = useState(contributionFallback.year);
  const [total, setTotal] = useState(contributionFallback.total);
  const [days, setDays] = useState<ContributionDay[]>(contributionFallback.days);
  const [status, setStatus] = useState(
    `${proof.snapshot} ${proof.liveNote}`,
  );

  useEffect(() => {
    onTotal(total, year);
  }, [onTotal, total, year]);

  useEffect(() => {
    let cancelled = false;
    const thisYear = new Date().getFullYear();
    const url = `https://github-contributions-api.jogruber.de/v4/Gunjannnn30?y=${thisYear}`;
    fetch(url, { headers: { Accept: 'application/json' } })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json() as Promise<{ total?: Record<string, number>; contributions?: ContributionDay[] }>;
      })
      .then((result) => {
        if (cancelled) return;
        const liveTotal = Number(result.total?.[String(thisYear)]);
        const list = result.contributions;
        if (!Number.isInteger(liveTotal) || !Array.isArray(list)) throw new Error('Unexpected data');
        const sum = list.reduce((acc, day) => acc + Number(day.count || 0), 0);
        if (sum !== liveTotal) throw new Error('Daily totals do not match the year total');
        setYear(thisYear);
        setTotal(liveTotal);
        setDays(list);
        setStatus('Fetched from a third-party GitHub data service on page load. It may cache results for up to one hour.');
      })
      .catch(() => {
        if (!cancelled) setStatus(`${proof.snapshot} Live refresh unavailable right now.`);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const grid = useMemo(() => {
    const first = new Date(Date.UTC(year, 0, 1)).getUTCDay();
    const cells: (ContributionDay | null)[] = Array.from({ length: first }, () => null);
    for (const day of days) cells.push(day);
    while (cells.length % 7) cells.push(null);
    return cells;
  }, [days, year]);

  const months = useMemo(() => {
    const sums = Array(12).fill(0) as number[];
    for (const day of days) {
      const month = Number(day.date.slice(5, 7)) - 1;
      if (month >= 0 && month < 12) sums[month] += Number(day.count || 0);
    }
    return sums;
  }, [days]);

  const columns = Math.ceil(grid.length / 7);
  const maxMonth = Math.max(1, ...months);

  return (
    <section id="proof" className="relative py-section">
      <div className="shell">
        <Reveal>
          <div className="grid grid-cols-12 items-end gap-x-8 gap-y-6 border-t border-line pt-6">
            <div className="col-span-12 lg:col-span-7">
              <p className="u-label">{proof.label}</p>
              <h2 className="mt-4 font-serif text-t6 text-ink">
                <em className="text-green">{total}</em> contributions in {year}
              </h2>
            </div>
            <p className="col-span-12 max-w-[36ch] text-sm text-ink-3 lg:col-span-4 lg:col-start-9">{status}</p>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-10 grid gap-10 overflow-hidden border border-line bg-[rgba(10,12,18,0.6)] p-[clamp(1rem,2.5vw,2rem)] backdrop-blur-md lg:grid-cols-[1.6fr_1fr]">
            <div className="min-w-0">
              <div className="flex items-baseline justify-between gap-4">
                <p className="u-label">Every day of {year}</p>
                <p className="font-mono text-micro uppercase tracking-[0.14em] text-ink-3">one square per day</p>
              </div>

              <div className="mt-4 overflow-x-auto pb-1">
                <div className="min-w-max">
                  <div
                    className="mb-2 grid font-mono text-[0.625rem] uppercase tracking-[0.1em] text-ink-3"
                    style={{ gridTemplateColumns: `repeat(${columns}, 0.6875rem)`, columnGap: '3px' }}
                    aria-hidden="true"
                  >
                    {MONTHS.map((label, month) => {
                      const start = new Date(Date.UTC(year, month, 1));
                      const offset = Math.floor((start.getTime() - Date.UTC(year, 0, 1)) / 86400000);
                      const column = Math.floor((offset + new Date(Date.UTC(year, 0, 1)).getUTCDay()) / 7) + 1;
                      return (
                        <span key={label} style={{ gridColumn: column, gridRow: 1 }}>
                          {label}
                        </span>
                      );
                    })}
                  </div>

                  <div className="flex gap-2">
                    <div className="flex flex-col justify-between py-[1px] font-mono text-[0.625rem] uppercase tracking-[0.1em] text-ink-3">
                      {DAY_LABELS.map((label, i) => (
                        <span key={label} style={{ visibility: i % 2 ? 'hidden' : 'visible', height: '0.6875rem', lineHeight: '0.6875rem' }}>
                          {label.slice(0, 1)}
                        </span>
                      ))}
                    </div>
                    <div
                      className="heat"
                      role="img"
                      aria-label={`Contribution calendar for ${year}: ${total} contributions, one square per day`}
                    >
                      {grid.map((day, i) =>
                        day ? (
                          <i
                            key={day.date}
                            data-l={day.level}
                            title={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${new Date(`${day.date}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })} ${year}`}
                          />
                        ) : (
                          <i key={`blank-${i}`} className="blank" />
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-4 flex items-center gap-2 font-mono text-micro uppercase tracking-[0.14em] text-ink-3" aria-hidden="true">
                Less
                {[0, 1, 2, 3, 4].map((level) => (
                  <i key={level} data-l={level} className="block h-[0.6875rem] w-[0.6875rem] rounded-[2px]" style={{ background: level === 0 ? 'rgba(243,240,233,0.055)' : `rgba(126,231,193,${[0, 0.2, 0.38, 0.6, 0.86][level]})` }} />
                ))}
                More
              </p>
            </div>

            <figure className="min-w-0">
              <div className="flex items-baseline justify-between gap-4">
                <p className="u-label">Added up by month</p>
                <p className="font-mono text-micro uppercase tracking-[0.14em] text-ink-3">same daily counts</p>
              </div>
              <ul className="mt-4 grid h-40 grid-cols-12 items-end gap-2" aria-label={`Contributions per month in ${year}: ${months.map((n, i) => `${MONTHS[i]} ${n}`).join(', ')}. Total ${total}.`}>
                {months.map((count, i) => (
                  <li key={MONTHS[i]} className="month" title={`${MONTHS[i]} ${year}: ${count}`}>
                    <span className="font-mono text-[0.625rem] tabular-nums text-ink-3">{count}</span>
                    <span className="month-track">
                      <span className="month-bar" style={{ height: `${Math.max(3, Math.round((count / maxMonth) * 100))}%` }} />
                    </span>
                    <span className="text-center font-mono text-[0.625rem] uppercase tracking-[0.06em] text-ink-3">{MONTHS[i]}</span>
                  </li>
                ))}
              </ul>
            </figure>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
