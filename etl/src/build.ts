import 'dotenv/config';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { DataSource } from './types.js';
import { MongoSource } from './sources/mongoSource.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// data/ je na úrovni repa, súrodenec etl/ a web/ — rovnaká konvencia ako
// v statistika.futbalsfz.sk.
const DATA_DIR = path.resolve(__dirname, '../../data');

/**
 * Výber zdroja dát. Zatiaľ jediná implementácia (Mongo) — keď sa určí nový
 * zdroj (2026-08-10: zatiaľ nerozhodnuté), pridá sa ďalšia trieda
 * implementujúca DataSource a tu sa prehodí táto jedna riadka.
 */
function selectSource(): DataSource {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI nie je nastavené (pozri .env.example).');
  }
  return new MongoSource(uri);
}

function byYear<T extends { year: number }>(rows: T[]): Map<number, T[]> {
  const map = new Map<number, T[]>();
  for (const row of rows) {
    const list = map.get(row.year) ?? [];
    list.push(row);
    map.set(row.year, list);
  }
  return map;
}

function stripYear<T extends { year: number }>(row: T): Omit<T, 'year'> {
  const { year, ...rest } = row;
  return rest;
}

async function main() {
  const source = selectSource();
  console.log(`[etl] zdroj: ${source.name}`);

  const [vek, zvazy, amaterProfi, odbornici, trend] = await Promise.all([
    source.fetchVek(),
    source.fetchZvazy(),
    source.fetchAmaterProfi(),
    source.fetchOdbornici(),
    source.fetchTrend(),
  ]);
  console.log(
    `[etl] vek=${vek.length} zvazy=${zvazy.length} amaterProfi=${amaterProfi.length} ` +
      `odbornici=${odbornici.length} trend=${trend.length}`,
  );

  const vekByYear = byYear(vek);
  const zvazyByYear = byYear(zvazy);
  const amaterProfiByYear = byYear(amaterProfi);
  const odborniciByYear = byYear(odbornici);

  const years = new Set<number>([
    ...vekByYear.keys(),
    ...zvazyByYear.keys(),
    ...amaterProfiByYear.keys(),
    ...odborniciByYear.keys(),
  ]);

  await mkdir(path.join(DATA_DIR, 'rok'), { recursive: true });

  for (const year of years) {
    const payload = {
      vek: (vekByYear.get(year) ?? []).map(stripYear),
      zvazy: (zvazyByYear.get(year) ?? []).map(stripYear),
      amaterProfi: (amaterProfiByYear.get(year) ?? []).map(stripYear),
      odbornici: (odborniciByYear.get(year) ?? []).map(stripYear),
    };
    await writeFile(path.join(DATA_DIR, 'rok', `${year}.json`), JSON.stringify(payload));
    console.log(`[etl] zapísané data/rok/${year}.json`);
  }

  const trendYears = [...new Set(trend.map((r) => r.year))].sort((a, b) => a - b);
  await writeFile(path.join(DATA_DIR, 'trend.json'), JSON.stringify({ years: trendYears, data: trend }));
  console.log('[etl] zapísané data/trend.json');

  const meta = {
    generatedAt: new Date().toISOString(),
    source: source.name,
    years: [...years].sort((a, b) => a - b),
  };
  await writeFile(path.join(DATA_DIR, 'meta.json'), JSON.stringify(meta, null, 2));
  console.log('[etl] zapísané data/meta.json');
}

main().catch((err) => {
  console.error('[etl] zlyhalo:', err);
  process.exitCode = 1;
});
