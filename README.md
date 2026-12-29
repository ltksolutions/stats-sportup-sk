# stats.sportup.sk — IS Športu štatistiky

Interaktívny dashboard štatistík Informačného systému športu Slovenska (2021–2026) pre potreby Ministerstva školstva a športu SR.

**Live URL:** https://stats.sportup.sk  
**Vercel projekt:** stats-sportup-sk (tím ltksolutions)  
**GitHub repo:** https://github.com/ltksolutions/stats-sportup-sk  

---

## Tech stack

| Vrstva | Technológia |
|--------|------------|
| Web | Astro (statický výstup) + React ostrovy, Tailwind 3, Chart.js |
| Dáta | Statické JSON súbory v `data/`, ktoré generuje `etl/` z MongoDB Atlas (DB `is_sportu`, kolekcia `osoby`) |
| Hosting | Vercel (tím ltksolutions), auto-deploy pri push na `main` |
| DNS | `stats CNAME cname.vercel-dns.com` v správe domény sportup.sk |

Web pri builde číta iba súbory z `data/`. Za behu sa k databáze nepripája a nemá žiadne API.

---

## Lokálne spustenie

```bash
cd web
npm install
npm run dev
# → http://localhost:4321
```

Nové dáta vygeneruje import, postup je v `etl/README.md`. Potrebuje `MONGODB_URI`
(šablóna je v `.env.example`).

---

## Štruktúra projektu

```
stats-sportup-sk/
├── web/     ← Astro web (stránka, grafy, štýly), toto nasadzuje Vercel
├── etl/     ← import z MongoDB do statických JSON súborov
├── data/    ← výstup importu: rok/{rok}.json, trend.json, meta.json
└── .env.example
```

Pôvodná aplikácia v Next.js 14 (priečinky `pages/`, `lib/`, `styles/` v koreni) bola po prechode
na Astro odstránená. Je dohľadateľná v histórii gitu.

---


## MongoDB — štruktúra kolekcie `osoby`

Kľúčové polia používané v dashboarde:

| Pole | Typ | Popis |
|------|-----|-------|
| `Year` | Number | Rok záznamu (2021–2026) — **indexované** |
| `ActivityID` | String | `"athlete"` alebo `"expert"` |
| `SubActivityID` | String | `"athlete_amateur"`, `"athlete_professional"`, kategória odborníka |
| `SubActivity` | String | Textový popis SubActivityID |
| `SportName` | String | Názov športu |
| `DisciplineName` | String | Odvetvie/disciplína |
| `Zvaz` | String | Názov zväzu |
| `VekovaSkupina` | String | Vekový bucket: `do 5`, `6-10`, `11-14`, `15-18`, `19-23`, `24-30`, `31-40`, `41-50`, `51-60`, `61+` |
| `DateOfBirth` | Date | Dátum narodenia |


### Dôležité: výkon MongoDB

Kolekcia `osoby` má státisíce záznamov. Každá agregácia v importe **musí** filtrovať podľa `Year` (index!), inak query vyprší (timeout 25–29 s). Nikdy nerob aggregate bez `{ Year: parseInt(year) }` v `$match`.


---

## Funkcie dashboardu

### Globálny filter roku (header)

Tlačidlá rokov **2021–2026** v pravom hornom rohu — každá zmena roku obnoví všetky 4 hlavné grafy (vek, zväzy, amatér/profi, odborníci). Sekcia vývoja 2021–2026 je od filtra roku nezávislá (načíta sa raz).

---

### 1. Vekový profil top 20 športov

- **Čo zobrazuje:** počet **atletov** podľa vekových skupín pre top 20 športov vo vybranom roku
- **Typ grafu:** prepínač Čiary / Stĺpce (stacked)
- **Škála Y:** prepínač Lineárna / Log — log je užitočný, lebo futbal má ~200k a iné športy 5–40k
- **Filter vekových skupín:** preset tlačidlá Mládež (do 18) / Dospelí (19–40) / Seniori (41+) / Všetky + individuálny výber každej skupiny kliknutím
- **Skrytie línií:** kliknutím na šport v legende pod nadpisom skryješ/zobrazíš jeho líniu

---

### 2. Porovnanie športov podľa vekovej štruktúry *(nová sekcia)*

- **Čo zobrazuje:** vlastný výber športov, vzájomné porovnanie vekového profilu v čiarovom grafe
- **Kategória:** toggle **Športovci / Odborníci** — pri zmene sa načítajú nové dáta a automaticky sa vyberú top 5 športov
- **Výber športov:** farebné pill-tlačidlá pre top 30 športov, min. 1 max. 10 súčasne; každý šport má svoju farbu aj v grafe
- **Filter vekových skupín:** rovnaký mechanizmus ako v sekcii 1, nezávislý od neho
- **Škála:** vždy lineárna (skutočné počty), vždy čiarový graf

---

### 3. Top 30 zväzov

- Horizontálny bar chart, zoradený zostupne podľa počtu registrovaných atletov vo vybranom roku

---

### 4. Amatéri vs. profesionáli

- Stacked bar chart, top 20 športov, modrá = amatéri, oranžová = profesionáli

---

### 5. Športoví odborníci — top 25 kategórií

- Horizontálny bar chart, os Y = kombinácia kategória × šport (napr. "Tréner — Futbal")

---

### 6 & 7. Vývoj top 10 športov 2021–2026

- Dva grafy vedľa seba: Športovci | Odborníci
- Čiarový graf, os X = roky, každý šport jedna línia
- Načíta sa raz pri otvorení stránky, nezávislé od filtra roku

---

## Deployment

Zmeny idú cez vetvu a PR. Po zlúčení do `main` Vercel web automaticky zostaví a nasadí.

---

## Nastavenie Vercel (ak treba znova)

1. Vercel → New Project → Import `ltksolutions/stats-sportup-sk`
2. Root Directory: `web`, Framework: Astro (`web/vercel.json`)
3. Domains → pridaj `stats.sportup.sk`
4. DNS: `stats CNAME cname.vercel-dns.com`

---


## Čo ešte chýba / možné rozšírenia

- [ ] Stránka pre konkrétny zväz (`/zvaz/[slug]`) — detail zväzu
- [ ] Stránka pre konkrétny šport (`/sport/[slug]`)
- [ ] Export dát do CSV/Excel
- [ ] Porovnanie rokov vedľa seba v jednom grafe
- [ ] Mobile-friendly layout (momentálne optimalizované pre desktop)
- [ ] Favicon / og:image pre zdieľanie

---

## Kontakt / kontext

Projekt vznikol pre analýzu dát IS Športu 2021–2026 pre Ministerstvo školstva a športu SR.  
Autor: Jan Letko · jan.letko@futbalsfz.sk · SFZ Club Development
