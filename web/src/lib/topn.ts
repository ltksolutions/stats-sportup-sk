export function topNByTotal<T extends { sportName: string | null; count: number }>(
  rows: T[],
  n: number,
): string[] {
  const totals = new Map<string, number>();
  for (const r of rows) {
    if (!r.sportName) continue;
    totals.set(r.sportName, (totals.get(r.sportName) ?? 0) + r.count);
  }
  return [...totals.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, n)
    .map(([sport]) => sport);
}
