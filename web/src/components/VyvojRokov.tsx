import { useMemo } from 'react';
import { Line } from 'react-chartjs-2';
import type { TrendData } from '../lib/types';
import { colorAt } from '../lib/colors';
import { formatK, toLocaleSk } from '../lib/format';
import ChartCard from './ChartCard';

function buildSeries(trend: TrendData, activity: 'athlete' | 'expert') {
  const rows = trend.data.filter((r) => r.activityId === activity);
  const totals = new Map<string, number>();
  for (const r of rows) {
    if (!r.sportName) continue;
    totals.set(r.sportName, (totals.get(r.sportName) ?? 0) + r.count);
  }
  const top10 = [...totals.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10).map(([s]) => s);

  return top10.map((sport, i) => ({
    label: sport,
    data: trend.years.map(
      (year) => rows.find((r) => r.sportName === sport && r.year === year)?.count ?? 0,
    ),
    borderColor: colorAt(i),
    backgroundColor: `${colorAt(i)}22`,
    borderWidth: 2,
    pointRadius: 4,
    pointHoverRadius: 6,
    tension: 0.3,
    fill: false,
  }));
}

export default function VyvojRokov({ trend }: { trend: TrendData }) {
  const athleteDatasets = useMemo(() => buildSeries(trend, 'athlete'), [trend]);
  const expertDatasets = useMemo(() => buildSeries(trend, 'expert'), [trend]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index' as const, intersect: false },
    scales: { y: { beginAtZero: true, ticks: { callback: (v: number) => formatK(v) } } },
    plugins: {
      legend: { position: 'bottom' as const, labels: { boxWidth: 12, font: { size: 11 } } },
      tooltip: {
        itemSort: (a: any, b: any) => (b.raw as number) - (a.raw as number),
        callbacks: { label: (c: any) => ` ${c.dataset.label}: ${toLocaleSk(c.parsed.y as number)}` },
      },
    },
  };

  return (
    <ChartCard title="Vývoj top 10 športov 2021–2026" subtitle="Počet registrovaných osôb po rokoch">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <p className="text-[13px] font-semibold text-[#374151] mb-2">Športovci</p>
          <div className="h-80">
            <Line data={{ labels: trend.years, datasets: athleteDatasets }} options={chartOptions} />
          </div>
        </div>
        <div>
          <p className="text-[13px] font-semibold text-[#374151] mb-2">Športoví odborníci</p>
          <div className="h-80">
            <Line data={{ labels: trend.years, datasets: expertDatasets }} options={chartOptions} />
          </div>
        </div>
      </div>
    </ChartCard>
  );
}
