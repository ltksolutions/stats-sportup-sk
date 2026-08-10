import Logo from './Logo';
import YearPicker from './YearPicker';

export default function Header({
  years,
  selected,
  onSelect,
}: {
  years: number[];
  selected: number;
  onSelect: (year: number) => void;
}) {
  return (
    <header className="border-b border-slate-200 pb-4 mb-8 pt-6 flex items-center justify-between flex-wrap gap-3">
      <Logo />
      <div className="flex gap-2 items-center flex-wrap">
        <span className="text-[13px] text-[#6b7280]">Rok:</span>
        <YearPicker years={years} selected={selected} onSelect={onSelect} />
      </div>
    </header>
  );
}
