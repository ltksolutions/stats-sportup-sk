import { MongoClient, type Document } from 'mongodb';
import type {
  AmaterProfiRow,
  DataSource,
  OdbornikRow,
  TrendRow,
  VekRow,
  ZvazRow,
} from '../types.js';

/**
 * Dočasný zdroj dát — priama agregácia nad MongoDB is_sportu.osoby.
 * Podľa rozhodnutia z 2026-08-10 sa tento zdroj v budúcnosti nahradí iným
 * (formát ešte nebol určený); build.ts a web/ o tom nemusia vedieť, stačí
 * v build.ts vymeniť zdroj za nový, ktorý implementuje DataSource.
 */
export class MongoSource implements DataSource {
  readonly name = 'mongodb:is_sportu.osoby';

  constructor(private readonly uri: string) {}

  private async withDb<T>(fn: (db: import('mongodb').Db) => Promise<T>): Promise<T> {
    const client = new MongoClient(this.uri, { appName: 'IS-sportu-ETL' });
    try {
      await client.connect();
      return await fn(client.db('is_sportu'));
    } finally {
      await client.close();
    }
  }

  private async aggregate(
    db: import('mongodb').Db,
    pipeline: Document[],
  ): Promise<Document[]> {
    return db
      .collection('osoby')
      .aggregate(pipeline, { maxTimeMS: 120_000, allowDiskUse: true })
      .toArray();
  }

  async fetchVek(): Promise<VekRow[]> {
    return this.withDb(async (db) => {
      const docs = await this.aggregate(db, [
        { $match: { ActivityID: { $in: ['athlete', 'expert'] } } },
        {
          $group: {
            _id: { year: '$Year', activityId: '$ActivityID', sportName: '$SportName', vekovaSkupina: '$VekovaSkupina' },
            count: { $sum: 1 },
          },
        },
      ]);
      return docs.map((d) => ({
        year: d._id.year,
        activityId: d._id.activityId,
        sportName: d._id.sportName ?? null,
        vekovaSkupina: d._id.vekovaSkupina ?? null,
        count: d.count,
      }));
    });
  }

  async fetchZvazy(): Promise<ZvazRow[]> {
    return this.withDb(async (db) => {
      const docs = await this.aggregate(db, [
        { $match: { ActivityID: 'athlete' } },
        { $group: { _id: { year: '$Year', zvaz: '$Zvaz' }, count: { $sum: 1 } } },
      ]);
      return docs.map((d) => ({ year: d._id.year, zvaz: d._id.zvaz ?? null, count: d.count }));
    });
  }

  async fetchAmaterProfi(): Promise<AmaterProfiRow[]> {
    return this.withDb(async (db) => {
      const docs = await this.aggregate(db, [
        { $match: { ActivityID: 'athlete' } },
        {
          $group: {
            _id: { year: '$Year', sportName: '$SportName', subActivityId: '$SubActivityID' },
            count: { $sum: 1 },
          },
        },
      ]);
      return docs.map((d) => ({
        year: d._id.year,
        sportName: d._id.sportName ?? null,
        subActivityId: d._id.subActivityId ?? null,
        count: d.count,
      }));
    });
  }

  async fetchOdbornici(): Promise<OdbornikRow[]> {
    return this.withDb(async (db) => {
      const docs = await this.aggregate(db, [
        { $match: { ActivityID: 'expert' } },
        {
          $group: {
            _id: { year: '$Year', sportName: '$SportName', subActivity: '$SubActivity' },
            count: { $sum: 1 },
          },
        },
      ]);
      return docs.map((d) => ({
        year: d._id.year,
        sportName: d._id.sportName ?? null,
        subActivity: d._id.subActivity ?? null,
        count: d.count,
      }));
    });
  }

  async fetchTrend(): Promise<TrendRow[]> {
    return this.withDb(async (db) => {
      const docs = await this.aggregate(db, [
        { $match: { ActivityID: { $in: ['athlete', 'expert'] } } },
        {
          $group: {
            _id: { year: '$Year', activityId: '$ActivityID', sportName: '$SportName' },
            count: { $sum: 1 },
          },
        },
      ]);
      return docs.map((d) => ({
        year: d._id.year,
        activityId: d._id.activityId,
        sportName: d._id.sportName ?? null,
        count: d.count,
      }));
    });
  }
}
