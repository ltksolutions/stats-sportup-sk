import 'chart.js/auto';
import { useState } from 'react';
import type { TrendData, YearData } from '../lib/types';
import Header from './Header';
import WarningBanner from './WarningBanner';
import KpiCards from './KpiCards';
import VekProfil from './VekProfil';
import PorovnanieSportov from './PorovnanieSportov';
import ZvazyChart from './ZvazyChart';
import AmaterProfiChart from './AmaterProfiChart';
import OdborniciChart from './OdborniciChart';
import VyvojRokov from './VyvojRokov';
import Footer from './Footer';

export interface DashboardProps {
  years: number[];
  dataByYear: Record<number, YearData>;
  trend: TrendData;
}

export default function Dashboard({ years, dataByYear, trend }: DashboardProps) {
  const [selectedYear, setSelectedYear] = useState<number>(years[years.length - 1]);
  const yearData = dataByYear[selectedYear];

  return (
    <div className="font-sans max-w-[1100px] mx-auto px-6 pb-16">
      <Header years={years} selected={selectedYear} onSelect={setSelectedYear} />
      <WarningBanner />

      {yearData ? (
        <>
          <KpiCards year={selectedYear} yearData={yearData} />
          <VekProfil vek={yearData.vek} year={selectedYear} />
          <PorovnanieSportov vek={yearData.vek} year={selectedYear} />
          <ZvazyChart zvazy={yearData.zvazy} year={selectedYear} />
          <AmaterProfiChart rows={yearData.amaterProfi} year={selectedYear} />
          <OdborniciChart rows={yearData.odbornici} year={selectedYear} />
        </>
      ) : (
        <p className="text-slate-500">Pre rok {selectedYear} nie sú dostupné dáta.</p>
      )}

      <VyvojRokov trend={trend} />
      <Footer />
    </div>
  );
}
