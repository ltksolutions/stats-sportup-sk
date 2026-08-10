export function formatK(v: number, decimals = 0): string {
  return v >= 1000 ? `${(v / 1000).toFixed(decimals)}k` : String(v);
}

export function toLocaleSk(n: number): string {
  return n.toLocaleString('sk-SK');
}
