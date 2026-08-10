import type { ReactNode } from 'react';

/** Jednotný guľatý (pill) prepínač/filter — používa sa všade: rok, typ grafu,
 * škála, kategória, vekové presety aj jednotlivé vekové skupiny. */
export default function Pill({
  active,
  onClick,
  children,
  size = 'md',
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  size?: 'sm' | 'md';
}) {
  const sizing = size === 'sm' ? 'px-2.5 py-1 text-[11px]' : 'px-3.5 py-1.5 text-[13px]';
  return (
    <button
      onClick={onClick}
      className={`rounded-full border ${sizing}`}
      style={
        active
          ? { borderColor: '#388FC3', background: '#388FC3', color: 'white', fontWeight: 600 }
          : { borderColor: '#e5e7eb', background: 'white', color: '#374151', fontWeight: 400 }
      }
    >
      {children}
    </button>
  );
}
