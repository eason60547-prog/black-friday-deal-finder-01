# Black Friday Deal Finder 2026

A single self-contained web page that ranks 18 real Black Friday 2026 deals
by discount, so a shopper can see the biggest savings first instead of
scrolling through endless sale banners.

Built from scratch for make.fun's "Build the best real Black Friday deal
finder" bounty ($250). All code in this repository is original, written for
this entry. No code was copied from any other repository.

## What it does

- **18 real deals** reported on 27 November 2026, from Best Buy, Walmart,
  Amazon and Target: AirPods Pro 3, Nintendo Switch 2 bundle, Hisense and
  LG TVs, Galaxy S26 Ultra, Fire TV Stick 4K, iPad (A16), MacBook Neo,
  Kindle Paperwhite, Sony XM5, Beats, HP OmniBook 5, Samsung 9100 Pro SSD,
  Dyson V9 and Bose QuietComfort, among others.
- **Search box** — search by product, store or category.
- **Category filters** — Audio, TVs, Gaming, Phones, Tablets & E-Readers,
  Computers, Storage, Streaming, Home.
- **Sorting** — biggest discount first (default), biggest saving, lowest
  price, or highest price.
- **Every deal shows** the product, store, sale price, original price,
  discount %, amount saved, a direct link to the retailer's listing, and
  its verification status.
- **Honest labelling:** 6 of the 18 deals were re-checked against the
  retailer's own product page (or a same-day report of it) during the
  build and are marked **"Verified"**. The other 12 come from that day's
  public reporting and are marked **"Reported price — check before
  buying"**. The header states plainly that prices were verified on
  27 November 2026 and must be confirmed on the store page at checkout.
  No price was invented.

## How to build / run

The entry point is `main.ts` at the repository root. It uses only Node.js
built-in modules (`node:fs`, `node:path`) — no npm dependencies, no
network access, no current time, no randomness — so the output is fully
deterministic.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes a self-contained `index.html` (inline CSS and JavaScript, no
external resources) and a `deals.json` data file into the output
directory. Running it twice produces byte-identical output.

## Verification

Prices were gathered from public Black Friday coverage published on
27 November 2026 (The Shortcut, TradingView / Benzinga, FINCHANNEL,
PCWorld, 9to5Toys, MacRumors) and cross-checked where possible against
the retailers' own listings:

- Hisense 98" QD5 — Best Buy product page: $799.99, save $1,700.
- Fire TV Stick 4K — $19.99, was $59.99, lowest price ever.
- Sony WH-1000XM5 — Best Buy page: $169.99, save $228.01 from $398.
- Apple AirPods Pro 3 — Best Buy listing: $149.99, 40% off $249.99.
- Nintendo Switch 2 + Mario Kart World bundle — $499 at Walmart,
  Amazon and Best Buy, down from $549.99.
- Bose QuietComfort — Target listing: $169.99, reg $359.99.

The remaining 12 deals are labelled as reported prices, not verified
ones, because they were not re-checked live against the store page.
Black Friday prices and stock change fast; the store page at checkout
is always the final word.

## License

MIT
