import { useMemo } from 'react';
import { Bar } from 'react-chartjs-2';
import type { ZvazRow } from '../lib/types';
import { colorAt } from '../lib/colors';
import { formatK, toLocaleSk } from '../lib/format';
import ChartCard from './ChartCard';

export default function ZvazyChart({ zvazy, year }: { zvazy: ZvazRow[]; year: number }) {
  const top30 = useMemo(
    () =>
      zvazy
        .filter((r) => r.zvaz && r.zvaz !== 'NULL')
        .sort((a, b) => b.count - a.count)
        .slice(0, 30),
    [zvazy],
  );

  return (
    <ChartCard title="Top 30 zväzov podľa počtu športovcov" subtitle={`Aktívni športovci registrovaní v zväze · ${year}`}>
      <div style={{ height: top30.length * 28 + 60 }}>
        <Bar
          data={{
            labels: top30.map((r) => r.zvaz ?? ''),
            datasets: [
              {
                label: 'Športovci',
                data: top30.map((r) => r.count),
                backgroundColor: top30.map((_, i) => `${colorAt(i)}CC`),
                borderColor: top30.map((_, i) => colorAt(i)),
                borderWidth: 1,
              },
            ],
          }}
          options={{
            indexAxis: 'y' as const,
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              tooltip: { callbacks: { label: (c) => ` ${toLocaleSk(c.parsed.x as number)} športovcov` } },
            },
            scales: {
              x: { beginAtZero: true, ticks: { callback: (v) => formatK(v as number) } },
              y: { ticks: { font: { size: 11 } }, grid: { display: false } },
            },
          }}
        />
      </div>
    </ChartCard>
  );
}
