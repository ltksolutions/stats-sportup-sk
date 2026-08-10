import Pill from './Pill';

export default function YearPicker({
  years,
  selected,
  onSelect,
}: {
  years: number[];
  selected: number;
  onSelect: (year: number) => void;
}) {
  return (
    <div className="flex gap-1.5">
      {years.map((y) => (
        <Pill key={y} active={y === selected} onClick={() => onSelect(y)}>
          {y}
        </Pill>
      ))}
    </div>
  );
}
