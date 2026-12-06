---
name: fuel-prices
description: "Offline OGRA petrol, diesel, kerosene, LDO price table with history — may lag the latest fortnightly revision. Use for \"petrol price\", \"diesel rate per litre\"."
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

- **Data date:** current petrol (Rs 313) and HSD (Rs 341) verified 2026-12-06 from OGRA's 4 Dec 2026 notification (reported by The Nation). Older history entries could not be matched to OGRA notifications and are marked `verified: false`. Prices now change every few days; OGRA publishes them daily at ogra.org.pk.
- Prices updated fortnightly by government notification
- OGRA website may be unreachable (Cloudflare) — falls back to offline dataset
- Offline data has a lastUpdated date; prices may have changed since
- National average prices only (district-wise pump prices vary slightly)
- No CNG or LPG prices (separate OGRA notifications)
