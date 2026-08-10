// Rovnaká paleta ako v pôvodnom Next.js dashboarde (pages/index.js) —
// zachovaná pre vizuálnu paritu.
export const COLORS = [
  '#378ADD', '#1D9E75', '#D85A30', '#D4537E', '#7F77DD',
  '#185FA5', '#888780', '#EF9F27', '#0F6E56', '#534AB7',
  '#993C1D', '#E24B4A', '#993556', '#BA7517', '#3B6D11',
  '#0C447C', '#C0519A', '#5DCAA5', '#AFA9EC', '#854F0B',
];

export function colorAt(i: number): string {
  return COLORS[i % COLORS.length];
}

export const COLOR_AMATER = '#378ADD';
export const COLOR_PROFI = '#D85A30';

export const BRAND_NAVY = '#1A2D47';
export const BRAND_BLUE = '#388FC3';
