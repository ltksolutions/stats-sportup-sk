export const VEK_ORDER = [
  'do 5', '6-10', '11-14', '15-18', '19-23', '24-30', '31-40', '41-50', '51-60', '61+',
];

export const VEK_PRESETS: Record<string, { label: string; groups: string[] }> = {
  mladez: { label: 'Mládež (do 18)', groups: ['do 5', '6-10', '11-14', '15-18'] },
  dospeli: { label: 'Dospelí (19-40)', groups: ['19-23', '24-30', '31-40'] },
  seniori: { label: 'Seniori (41+)', groups: ['41-50', '51-60', '61+'] },
};

export function sortVek(groups: Iterable<string>): string[] {
  const set = new Set(groups);
  return VEK_ORDER.filter((v) => set.has(v));
}
