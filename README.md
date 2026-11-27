# DealHawk — Real Black Friday Deals

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/jinglue25/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/jinglue25/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

DealHawk brings together 26 verified Black Friday deals from the supplied research snapshot checked on 27 November 2026 at 15:30 CST. Compare sale and usual prices, dollar savings, evidence, and a calculated verdict scale: NEW LOW for 50%+ off or explicit lowest-ever evidence, STRONG for 30–49%, SOLID for 15–29%, and ROUTINE below 15%. Search products, filter by category, store, or minimum discount, and sort by discount or price. Original supplied verdicts remain in the data; displayed badges follow the rules. Prices are in USD and can change. Black Friday Week runs 19–30 November, through Cyber Monday on 30 November 2026.

## Run it

Use any static server on `app/`; no build step or dependencies are needed:

```sh
cd app
python3 -m http.server 8080
```

Open http://localhost:8080. The site makes no network requests; retailer links open store search pages in new tabs.

Deterministic screenshot views:

- http://localhost:8080/?view=all&sort=discount
- http://localhost:8080/?view=headphones&sort=discount
- http://localhost:8080/?view=tvs&sort=discount

For make.fun packaging, after the supplied `vendor/makefun-frontend.ts` is copied in, run `node main.ts` with Node 22. It copies `app/` and any `screenshots/` directory beside `main.ts` to `MAKEFUN_OUTPUT_DIR` (default `/output`) and writes `dossier.json` using the starter's exact dossier caps.
