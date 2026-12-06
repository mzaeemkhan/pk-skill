---
name: pakistan-visa
description: "Offline visa requirements for Pakistani passport holders — visa-free, on-arrival, e-visa, visa-required by country/region. Use for \"visa for Turkey\", \"visa-free countries\". Not for passports — use passport-tracking."
license: MIT
metadata:
  category: reference
  locale: en-PK
  phase: v1
---

# Pakistan Visa Requirements

Check visa requirements for Pakistani passport holders traveling abroad.

## Commands

Run these from this skill's base directory (cd there first); script paths are relative to it.

```bash
# Check visa requirement for a country
node scripts/visa.mjs search --country "Turkey"

# List visa-free countries
node scripts/visa.mjs list --type visa-free

# List visa-on-arrival countries
node scripts/visa.mjs list --type visa-on-arrival

# List e-visa countries
node scripts/visa.mjs list --type e-visa

# List visa-required countries
node scripts/visa.mjs list --type visa-required

# Summary statistics
node scripts/visa.mjs stats

# Filter by region
node scripts/visa.mjs region --name "middle-east"
```

## Prerequisites

- Node.js 18+

## Limitations

- **Data date:** 10 popular destinations (UAE, Saudi Arabia, Turkey, Malaysia, Thailand, Azerbaijan, Sri Lanka, Qatar, UK, USA) checked 2026-12-06 and carry a `checked` date; `confirmed: false` marks single-source or conflicting changes (Qatar suspension, Sri Lanka free ETA). Other countries are older, unverified data.
- Offline data — visa policies change frequently, verify with embassy before travel
- 100+ countries covered, not exhaustive
- General requirements only — specific document lists may vary
- Pakistani passport holders only
