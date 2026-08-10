import { useMemo, useState } from 'react';
import { Line, Bar } from 'react-chartjs-2';
import type { VekRow } from '../lib/types';
import { sortVek } from '../lib/vek';
import { colorAt } from '../lib/colors';
import { formatK, toLocaleSk } from '../lib/format';
import { topNByTotal } from '../lib/topn';
import ChartCard from './ChartCard';
import VekGroupFilter from './VekGroupFilter';
import Pill from './Pill';

export default function VekProfil({ vek, year }: { vek: VekRow[]; year: number }) {
  const athleteRows = useMemo(() => vek.filter((r) => r.activityId === 'athlete'), [vek]);
  const [chartType, setChartType] = useState<'line' | 'bar'>('line');
  const [scale, setScale] = useState<'linear' | 'logarithmic'>('linear');
  const [vekFilter, setVekFilter] = useState<Set<string>>(
    () => new Set(sortVek(athleteRows.map((r) => r.vekovaSkupina ?? ''))),
  );

  const top20 = useMemo(() => topNByTotal(athleteRows, 20), [athleteRows]);
  const labels = useMemo(() => sortVek(vekFilter), [vekFilter]);

  const datasets = top20.map((sport, i) => {
    const color = colorAt(i);
    const data = labels.map(
      (vekGroup) =>
        athleteRows.find((r) => r.sportName === sport && r.vekovaSkupina === vekGroup)?.count ?? 0,
    );
    return {
      label: sport,
      data,
      borderColor: color,
      backgroundColor: `${color}33`,
      borderWidth: 2,
      pointRadius: chartType === 'line' ? 3 : 0,
      tension: 0.35,
      fill: false,
    };
  });

  const ChartComponent = chartType === 'line' ? Line : Bar;

  return (
    <ChartCard
      title="Vekový profil top 20 športov"
      subtitle={`Počet športovcov podľa vekovej skupiny · ${year}`}
      actions={
        <div className="flex flex-wrap gap-1.5">
          <Pill size="sm" active={chartType === 'line'} onClick={() => setChartType('line')}>Čiary</Pill>
          <Pill size="sm" active={chartType === 'bar'} onClick={() => setChartType('bar')}>Stĺpce</Pill>
          <Pill size="sm" active={scale === 'linear'} onClick={() => setScale('linear')}>Lineárna</Pill>
          <Pill size="sm" active={scale === 'logarithmic'} onClick={() => setScale('logarithmic')}>Log</Pill>
        </div>
      }
    >
      <div className="mb-3">
        <VekGroupFilter selected={vekFilter} onChange={setVekFilter} />
      </div>
      <div className="h-96">
        <ChartComponent
          data={{ labels, datasets }}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
              legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 10 } } },
              tooltip: {
                itemSort: (a, b) => (b.raw as number) - (a.raw as number),
                callbacks: { label: (c) => ` ${c.dataset.label}: ${toLocaleSk(c.parsed.y as number)}` },
              },
            },
            scales: {
              y: {
                type: scale,
                min: scale === 'logarithmic' ? 1 : 0,
                beginAtZero: scale === 'linear',
                ticks: { callback: (v) => formatK(v as number) },
              },
            },
          }}
        />
      </div>
    </ChartCard>
  );
}
