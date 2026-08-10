// Tvar zodpovedá výstupu ETL (etl/src/types.ts), len bez poľa `year`
// (to je už zakódované v názve súboru data/rok/{year}.json).

export interface VekRow {
  activityId: 'athlete' | 'expert';
  sportName: string | null;
  vekovaSkupina: string | null;
  count: number;
}

export interface ZvazRow {
  zvaz: string | null;
  count: number;
}

export interface AmaterProfiRow {
  sportName: string | null;
  subActivityId: string | null;
  count: number;
}

export interface OdbornikRow {
  sportName: string | null;
  subActivity: string | null;
  count: number;
}

export interface YearData {
  vek: VekRow[];
  zvazy: ZvazRow[];
  amaterProfi: AmaterProfiRow[];
  odbornici: OdbornikRow[];
}

export interface TrendRow {
  year: number;
  activityId: 'athlete' | 'expert';
  sportName: string | null;
  count: number;
}

export interface TrendData {
  years: number[];
  data: TrendRow[];
}
