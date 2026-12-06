---
name: vehicle-tax
description: "Offline vehicle token tax calculator by province, engine CC, car/motorcycle and age. Use for \"token tax 1300cc Punjab\", \"bike tax\". Not for income tax — use pakistan-tax-calculator."
license: MIT
metadata:
  category: finance
  locale: en-PK
  phase: v1
---

# Vehicle Tax Calculator

Calculate Pakistan vehicle token tax / excise duty by engine capacity, province, and vehicle type.

## Commands

Run these from this skill's base directory (cd there first); script paths are relative to it.

```bash
# Calculate token tax
node scripts/vehicletax.mjs calculate --cc 1300 --province punjab

# Calculate with vehicle age and type
node scripts/vehicletax.mjs calculate --cc 1800 --province sindh --year 2020 --type motorcycle

# List provinces
node scripts/vehicletax.mjs provinces

# Show tax slabs for a province
node scripts/vehicletax.mjs slabs --province punjab
```

## Prerequisites

- Node.js 18+

## Limitations

- **Data date:** unverified, written before Oct 2026. A Dec 2026 check found conflicting public reports for Punjab FY2025-26 (flat CC rates vs a percentage of invoice value) and no official table; all amounts are estimates (`estimate: true` in output). Confirm with Punjab/Sindh Excise.
- Rates are approximate and based on publicly available schedules
- Actual tax may vary based on vehicle make, model, and registration date
- Does not cover commercial vehicle special rates
- Offline only — verify with provincial Excise & Taxation department
