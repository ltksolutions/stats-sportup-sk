/**
 * Dátový kontrakt medzi zdrojom dát (DataSource) a generátorom statických
 * JSON súborov (build.ts). Tvar kopíruje pôvodných 5 pohľadov dashboardu
 * (predtým 7 API routes v pages/api) — každá metóda vracia len toľko
 * dimenzií, koľko daný pohľad reálne potrebuje, aby výsledné JSON súbory
 * ostali malé. Nová implementácia DataSource (iný zdroj než Mongo) musí
 * vedieť vyprodukovať rovnaký tvar.
 */

export interface VekRow {
  year: number;
  activityId: 'athlete' | 'expert';
  sportName: string | null;
  vekovaSkupina: string | null;
  count: number;
}

export interface ZvazRow {
  year: number;
  zvaz: string | null;
  count: number;
}

export interface AmaterProfiRow {
  year: number;
  sportName: string | null;
  subActivityId: string | null;
  count: number;
}

export interface OdbornikRow {
  year: number;
  sportName: string | null;
  subActivity: string | null;
  count: number;
}

export interface TrendRow {
  year: number;
  activityId: 'athlete' | 'expert';
  sportName: string | null;
  count: number;
}

export interface DataSource {
  /** Názov zdroja, zapíše sa do data/meta.json pre dohľadateľnosť. */
  readonly name: string;

  /** Vek. skupina × šport × aktivita (athlete aj expert) — pohľady vek-sporty + vek-porovnanie. */
  fetchVek(): Promise<VekRow[]>;

  /** Počty športovcov (athlete) po zväzoch — pohľad zvazy. */
  fetchZvazy(): Promise<ZvazRow[]>;

  /** Amatéri vs. profesionáli po športoch (athlete) — pohľad amater-profi. */
  fetchAmaterProfi(): Promise<AmaterProfiRow[]>;

  /** Kategórie športových odborníkov po športoch (expert) — pohľad odbornici. */
  fetchOdbornici(): Promise<OdbornikRow[]>;

  /** Vývoj počtov po športoch naprieč rokmi — pohľady roky-sport + trend-roky. */
  fetchTrend(): Promise<TrendRow[]>;
}
