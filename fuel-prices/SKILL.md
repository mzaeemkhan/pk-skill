---
name: fuel-prices
description: "OGRA petrol, diesel, kerosene, LDO prices: a verified price table with its date, plus a live check of OGRA's newest daily notification and PDF links (latest). Use for \"petrol price\", \"diesel rate per litre\"."
license: MIT
metadata:
  category: finance
  locale: en-PK
  phase: v1
---

# Fuel Prices

Pakistan petroleum fuel prices from OGRA (Oil and Gas Regulatory Authority).

## Commands

Run these from this skill's base directory (cd there first); script paths are relative to it.

```bash
# Is there a newer OGRA price than the bundled one? (live: latest notification date + PDFs)
node scripts/fuel.mjs latest

# Current fuel prices
node scripts/fuel.mjs current

# Price history (last N months)
node scripts/fuel.mjs history --months 6

# Compare a specific fuel over time
node scripts/fuel.mjs compare --fuel petrol

# List fuel types
node scripts/fuel.mjs fuels
```

## Prerequisites

- Node.js 18+

## Limitations

- **Bundled prices:** petrol Rs 313 and HSD Rs 341 from OGRA's 4 Dec 2026 notification (reported by The Nation, verified 2026-12-06). Older history entries could not be matched to OGRA and are marked `verified: false`.
- **OGRA now publishes prices daily**, so the bundled table goes stale within days. Run `latest` first: it reads OGRA's page live and says whether a newer notification exists (`bundledPricesStale`), with each oil company's latest PDF. If it does, quote the bundled price as "as of 4 Dec" and give the user PSO's PDF or ogra.org.pk.
- `latest` gives dates and PDF links only: the PDFs use embedded-font text and district-wise tables, so prices aren't extracted from them.
- District-wise pump prices vary slightly from the national figure. No CNG or LPG prices.
