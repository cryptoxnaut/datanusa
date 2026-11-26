# DataNusa — Statistik Indonesia

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/cryptoxnaut/datanusa/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/cryptoxnaut/datanusa/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

**DataNusa** is a national statistics site for Indonesia: population, economy,
trade, and provinces — built with real published BPS figures, each with its
source year. Entry for the [make.fun best national statistics site bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

## What it shows

- **Beranda** — headline figures: 281.6 million people, Rp22,139 trillion GDP,
  1.57% inflation, 4.91% unemployment, US$264.70 billion exports, 8.57% poverty.
- **Penduduk** — population by island (donut chart) and the 15 largest provinces.
- **Ekonomi** — growth, inflation, and unemployment charts 2020–2024 with an
  indicator switcher and period toggle, plus GDP by sector.
- **Perdagangan** — exports vs imports grouped bars, top trade partners, top commodities.
- **Provinsi** — searchable, sortable table of the 15 largest provinces.
- **Tentang** — source publications and methodology notes.

## Tech

Static files under `app/` — no build step, no network requests, no external
fonts or libraries. Charts are drawn with the site's own canvas code
(`app/charts.js`). Data lives in `app/data.js`, routing and pages in
`app/main.js`.

Serve it locally:

```sh
python3 -m http.server 8080 --directory app
# open http://localhost:8080
```

## License

MIT — see [LICENSE](LICENSE).
