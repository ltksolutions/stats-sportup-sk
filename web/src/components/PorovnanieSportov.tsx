import { useMemo, useState } from 'react';
import { Line } from 'react-chartjs-2';
import type { VekRow } from '../lib/types';
import { sortVek } from '../lib/vek';
import { colorAt } from '../lib/colors';
import { formatK, toLocaleSk } from '../lib/format';
import { topNByTotal } from '../lib/topn';
import VekGroupFilter from './VekGroupFilter';
import Pill from './Pill';

const MAX_SPORTS = 10;

export default function PorovnanieSportov({ vek, year }: { vek: VekRow[]; year: number }) {
  const [activity, setActivity] = useState<'athlete' | 'expert'>('athlete');
  const rows = useMemo(() => vek.filter((r) => r.activityId === activity), [vek, activity]);
  const top30 = useMemo(() => topNByTotal(rows, 30), [rows]);

  const [selected, setSelected] = useState<string[]>(() => top30.slice(0, 5));
  const [vekFilter, setVekFilter] = useState<Set<string>>(
    () => new Set(sortVek(rows.map((r) => r.vekovaSkupina ?? ''))),
  );

  function toggleActivity(next: 'athlete' | 'expert') {
    setActivity(next);
    const nextRows = vek.filter((r) => r.activityId === next);
    setSelected(topNByTotal(nextRows, 5));
  }

  function toggleSport(sport: string) {
    setSelected((prev) => {
      if (prev.includes(sport)) return prev.filter((s) => s !== sport);
      if (prev.length >= MAX_SPORTS) return prev;
      return [...prev, sport];
    });
  }

  const labels = sortVek(vekFilter);
  const datasets = selected.map((sport, i) => {
    const color = colorAt(i);
    return {
      label: sport,
      data: labels.map(
        (vekGroup) => rows.find((r) => r.sportName === sport && r.vekovaSkupina === vekGroup)?.count ?? 0,
      ),
      borderColor: color,
      backgroundColor: `${color}22`,
      borderWidth: 2.5,
      pointRadius: 4,
      pointHoverRadius: 7,
      tension: 0.35,
      fill: false,
    };
  });

  const totals = useMemo(
    () =>
      selected
        .map((sport, i) => {
          const total = labels.reduce(
            (sum, vekGroup) =>
              sum + (rows.find((r) => r.sportName === sport && r.vekovaSkupina === vekGroup)?.count ?? 0),
            0,
          );
          return { sport, total, color: colorAt(i) };
        })
        .sort((a, b) => b.total - a.total),
    [selected, labels, rows],
  );

  return (
    <section className="mb-12 bg-[#f9fafb] rounded-xl p-6">
      <div className="mb-4">
        <h2 className="text-[17px] font-semibold text-[#111]">Porovnanie športov podľa vekovej štruktúry</h2>
        <p className="text-[13px] text-[#9ca3af] mt-0.5">Výber 1–10 športov · {year}</p>
      </div>

      <div className="flex gap-1.5 mb-4 items-center">
        <span className="text-[13px] text-[#6b7280] mr-0.5">Kategória:</span>
        {(['athlete', 'expert'] as const).map((a) => (
          <Pill key={a} size="sm" active={activity === a} onClick={() => toggleActivity(a)}>
            {a === 'athlete' ? 'Športovci' : 'Odborníci'}
          </Pill>
        ))}
      </div>

      <div className="mb-4">
        <div className="text-xs text-[#9ca3af] mb-2">
          Vybrané športy ({selected.length}/10) — kliknutím pridáš alebo odoberieš:
        </div>
        <div className="flex flex-wrap gap-1.5">
          {top30.map((sport) => {
            const idx = selected.indexOf(sport);
            const isSelected = idx !== -1;
            const color = isSelected ? colorAt(idx) : '#e5e7eb';
            return (
              <button
                key={sport}
                onClick={() => toggleSport(sport)}
                className="px-2.5 py-1 rounded-full text-xs border-2"
                style={{
                  borderColor: color,
                  background: isSelected ? `${color}22` : 'white',
                  color: isSelected ? '#111' : '#6b7280',
                  fontWeight: isSelected ? 600 : 400,
                  opacity: !isSelected && selected.length >= MAX_SPORTS ? 0.4 : 1,
                }}
              >
                {sport}
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 px-3 py-2 mb-3.5">
        <VekGroupFilter selected={vekFilter} onChange={setVekFilter} />
      </div>

      <div className="h-96 bg-white rounded-lg border border-slate-200 p-4">
        <Line
          data={{ labels, datasets }}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            scales: { y: { beginAtZero: true, ticks: { callback: (v) => formatK(v as number, 1) } } },
            plugins: {
              legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 10 } } },
              tooltip: {
                itemSort: (a, b) => (b.raw as number) - (a.raw as number),
                callbacks: { label: (c) => ` ${c.dataset.label}: ${toLocaleSk(c.parsed.y as number)}` },
              },
            },
          }}
        />
      </div>

      {totals.length > 0 && (
        <div className="mt-4">
          <div className="text-xs text-[#9ca3af] mb-2">Celkový počet (vybrané vekové skupiny)</div>
          <div className="flex flex-wrap gap-2">
            {totals.map(({ sport, total, color }) => (
              <div
                key={sport}
                className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3.5 py-2"
                style={{ borderLeft: `4px solid ${color}`, minWidth: 160 }}
              >
                <div>
                  <div className="text-[11px] text-[#9ca3af] mb-0.5">{sport}</div>
                  <div className="text-[18px] font-bold text-[#111]">{toLocaleSk(total)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
