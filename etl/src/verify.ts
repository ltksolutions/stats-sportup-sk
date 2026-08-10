import 'dotenv/config';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MongoClient } from 'mongodb';
import type { YearData } from '../../web/src/lib/types.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '../../data');

/**
 * Parita: pre každý rok overí, že súčet vygenerovaných agregátov v
 * data/rok/{year}.json sedí s reálnym počtom dokumentov v Mongu pre danú
 * dimenziu. Zachytí chyby v group-by kľúčoch, filtroch, null-handlingu a pod.
 */
async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI nie je nastavené.');

  const meta = JSON.parse(await readFile(path.join(DATA_DIR, 'meta.json'), 'utf-8')) as {
    years: number[];
  };

  const client = new MongoClient(uri, { appName: 'IS-sportu-ETL-verify' });
  await client.connect();
  const db = client.db('is_sportu');
  const col = db.collection('osoby');

  let allOk = true;

  for (const year of meta.years) {
    const yearData = JSON.parse(
      await readFile(path.join(DATA_DIR, 'rok', `${year}.json`), 'utf-8'),
    ) as YearData;

    const [athleteCount, expertCount] = await Promise.all([
      col.countDocuments({ Year: year, ActivityID: 'athlete' }, { maxTimeMS: 60_000 }),
      col.countDocuments({ Year: year, ActivityID: 'expert' }, { maxTimeMS: 60_000 }),
    ]);

    const sum = (rows: { count: number }[]) => rows.reduce((s, r) => s + r.count, 0);

    const checks: [string, number, number][] = [
      ['vek (athlete+expert)', sum(yearData.vek), athleteCount + expertCount],
      ['zvazy (athlete)', sum(yearData.zvazy), athleteCount],
      ['amaterProfi (athlete)', sum(yearData.amaterProfi), athleteCount],
      ['odbornici (expert)', sum(yearData.odbornici), expertCount],
    ];

    console.log(`\n[verify] rok ${year}`);
    for (const [label, got, expected] of checks) {
      const ok = got === expected;
      if (!ok) allOk = false;
      console.log(`  ${ok ? 'OK  ' : 'FAIL'} ${label}: ${got} (Mongo: ${expected})`);
    }
  }

  await client.close();

  if (!allOk) {
    console.error('\n[verify] NÁJDENÉ NEZHODY — pozri vyššie.');
    process.exitCode = 1;
  } else {
    console.log('\n[verify] Všetky roky a pohľady súhlasia s Mongom. ✔');
  }
}

main().catch((err) => {
  console.error('[verify] zlyhalo:', err);
  process.exitCode = 1;
});
