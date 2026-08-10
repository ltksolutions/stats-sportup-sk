import { useMemo } from 'react';
import { Bar } from 'react-chartjs-2';
import type { AmaterProfiRow } from '../lib/types';
import { COLOR_AMATER, COLOR_PROFI } from '../lib/colors';
import { formatK, toLocaleSk } from '../lib/format';
import ChartCard from './ChartCard';

function isAmateur(subActivityId: string | null): boolean {
  return (subActivityId ?? '').includes('amateur');
}

export default function AmaterProfiChart({ rows, year }: { rows: AmaterProfiRow[]; year: number }) {
  const { labels, amateur, profi } = useMemo(() => {
    const totals = new Map<string, number>();
    for (const r of rows) {
      if (!r.sportName) continue;
      totals.set(r.sportName, (totals.get(r.sportName) ?? 0) + r.count);
    }
    const top20 = [...totals.entries()].sort((a, b) => b[1] - a[1]).slice(0, 20).map(([s]) => s);

    const amateur = top20.map((sport) =>
      rows
        .filter((r) => r.sportName === sport && isAmateur(r.subActivityId))
        .reduce((sum, r) => sum + r.count, 0),
    );
    const profi = top20.map((sport) =>
      rows
        .filter((r) => r.sportName === sport && !isAmateur(r.subActivityId))
        .reduce((sum, r) => sum + r.count, 0),
    );

    return { labels: top20, amateur, profi };
  }, [rows]);

  return (
    <ChartCard title="Amatéri vs. profesionáli – top 20 športov" subtitle={`Rozdelenie podľa statusu športovca · ${year}`}>
      <div className="h-96">
        <Bar
          data={{
            labels,
            datasets: [
              { label: 'Amatér', data: amateur, backgroundColor: `${COLOR_AMATER}BB`, borderColor: COLOR_AMATER, borderWidth: 1, stack: 'stack' },
              { label: 'Profesionál', data: profi, backgroundColor: `${COLOR_PROFI}BB`, borderColor: COLOR_PROFI, borderWidth: 1, stack: 'stack' },
            ],
          }}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              x: { stacked: true, ticks: { font: { size: 11 }, maxRotation: 35 }, grid: { display: false } },
              y: { stacked: true, beginAtZero: true, ticks: { callback: (v) => formatK(v as number) } },
            },
            plugins: {
              legend: { position: 'top', labels: { font: { size: 12 } } },
              tooltip: { callbacks: { label: (c) => ` ${c.dataset.label}: ${toLocaleSk(c.parsed.y as number)}` } },
            },
          }}
        />
      </div>
    </ChartCard>
  );
}
