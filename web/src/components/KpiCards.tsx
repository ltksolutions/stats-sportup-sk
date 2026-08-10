import { useMemo } from 'react';
import type { YearData } from '../lib/types';
import { toLocaleSk } from '../lib/format';
import { topNByTotal } from '../lib/topn';

export default function KpiCards({ year, yearData }: { year: number; yearData: YearData }) {
  const metrics = useMemo(() => {
    const athleteRows = yearData.vek.filter((r) => r.activityId === 'athlete');
    const totalAthletes = athleteRows.reduce((s, r) => s + r.count, 0);
    const topSport = topNByTotal(athleteRows, 1)[0] ?? '–';
    const zvazyCount = yearData.zvazy.filter((r) => r.zvaz && r.zvaz !== 'NULL').length;

    return [
      { label: 'Športovci spolu', value: toLocaleSk(totalAthletes) },
      { label: 'Sledovaný rok', value: String(year) },
      { label: 'Top šport', value: topSport },
      { label: 'Počet zväzov', value: String(Math.min(30, zvazyCount)) },
    ];
  }, [year, yearData]);

  return (
    <div className="grid gap-3 mb-10" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))' }}>
      {metrics.map((m) => (
        <div key={m.label} className="bg-[#f9fafb] rounded-[10px] px-5 py-4">
          <p className="text-[12px] text-[#9ca3af] mb-1 uppercase" style={{ letterSpacing: '0.05em' }}>
            {m.label}
          </p>
          <p className="text-[22px] font-semibold text-[#111] m-0">{m.value}</p>
        </div>
      ))}
    </div>
  );
}
