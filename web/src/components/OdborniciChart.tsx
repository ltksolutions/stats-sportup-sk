import { useMemo } from 'react';
import { Bar } from 'react-chartjs-2';
import type { OdbornikRow } from '../lib/types';
import { COLORS } from '../lib/colors';
import { formatK, toLocaleSk } from '../lib/format';
import ChartCard from './ChartCard';

export default function OdborniciChart({ rows, year }: { rows: OdbornikRow[]; year: number }) {
  const top25 = useMemo(
    () =>
      rows
        .filter((r) => r.sportName && r.subActivity)
        .slice()
        .sort((a, b) => b.count - a.count)
        .slice(0, 25),
    [rows],
  );

  return (
    <ChartCard title="Športoví odborníci – top 25 kategórií" subtitle={`Počet odborníkov podľa kategórie a športu · ${year}`}>
      <div style={{ height: 800 }}>
        <Bar
          data={{
            labels: top25.map((r) => `${r.subActivity} – ${r.sportName}`),
            datasets: [
              {
                label: 'Odborníci',
                data: top25.map((r) => r.count),
                backgroundColor: COLORS.map((c) => `${c}BB`),
                borderColor: COLORS,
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
              tooltip: { callbacks: { label: (c) => ` ${toLocaleSk(c.parsed.x as number)} odborníkov` } },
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
