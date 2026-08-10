# ETL — stats.sportup.sk

Vygeneruje statické JSON súbory do `../data/` z aktuálneho zdroja dát. Web (`../web`) číta pri
builde len tieto súbory, žiadny runtime prístup k databáze (rovnaký princíp ako
[statistika.futbalsfz.sk](https://github.com/Slovensky-futbalovy-zvaz/statistika.futbalsfz.sk),
pozri `docs/adr/0001` tamojšieho repa).

## Zdroj dát

Aktuálne (dočasne): priama agregácia nad MongoDB `is_sportu.osoby` (`src/sources/mongoSource.ts`).
Zdroj sa má v budúcnosti zmeniť (rozhodnuté 2026-08-10, formát ešte neurčený). ETL je preto
postavené okolo rozhrania `DataSource` (`src/types.ts`) — nový zdroj sa pridá ako ďalšia trieda
implementujúca `fetchAggregated()` a v `src/build.ts::selectSource()` sa prehodí jedna riadka.
Zvyšok pipeline (delenie po rokoch, trend, meta) sa meniť nemusí.

## Spustenie

```bash
cd etl
npm install
cp .env.example .env   # doplň MONGODB_URI
npm run build
```

Výstup:

- `data/rok/{year}.json` — agregované počty pre daný rok (bez `year` poľa, je v názve súboru)
- `data/trend.json` — súhrn podľa (rok, activityId, šport) naprieč rokmi, pre grafy vývoja
- `data/meta.json` — kedy sa dáta vygenerovali, z akého zdroja, ktoré roky sú dostupné

## Ďalšie kroky (mimo tejto kostry)

- Automatizácia behu (manuálne / GitHub Action) — frekvenciu potvrdí Ján po určení nového zdroja.
- Rozšíriť `AggregatedRow` ak nový zdroj ponúkne iné/viac dimenzií.
