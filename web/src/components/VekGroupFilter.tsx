import { VEK_ORDER, VEK_PRESETS } from '../lib/vek';
import Pill from './Pill';

export default function VekGroupFilter({
  selected,
  onChange,
}: {
  selected: Set<string>;
  onChange: (next: Set<string>) => void;
}) {
  const applyPreset = (groups: string[]) => onChange(new Set(groups));
  const toggle = (group: string) => {
    const next = new Set(selected);
    if (next.has(group)) next.delete(group);
    else next.add(group);
    onChange(next);
  };
  const allSelected = VEK_ORDER.every((v) => selected.has(v)) && selected.size === VEK_ORDER.length;

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {Object.entries(VEK_PRESETS).map(([key, preset]) => (
        <Pill key={key} size="sm" active={false} onClick={() => applyPreset(preset.groups)}>
          {preset.label}
        </Pill>
      ))}
      <Pill size="sm" active={allSelected} onClick={() => applyPreset(VEK_ORDER)}>
        Všetky
      </Pill>
      <span className="w-px h-4 bg-slate-300 mx-1" />
      {VEK_ORDER.map((v) => (
        <Pill key={v} size="sm" active={selected.has(v)} onClick={() => toggle(v)}>
          {v}
        </Pill>
      ))}
    </div>
  );
}
