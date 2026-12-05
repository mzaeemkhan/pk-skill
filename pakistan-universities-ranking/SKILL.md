---
name: pakistan-universities-ranking
description: "Offline Pakistani university rankings — QS World University Rankings 2027 position (18 ranked), HEC category (W4–X), city, sector for 60+ institutions. Use for \"top universities in Pakistan\", \"LUMS QS rank\". Not for HEC recognition (hec-info)."
license: MIT
metadata:
  category: reference
  locale: en-PK
  phase: v1
---

# Pakistan Universities Ranking

Pakistan university rankings — HEC categories, QS world rankings, city, sector.

## Commands

Run these from this skill's base directory (cd there first); script paths are relative to it.

```bash
# List top universities
node scripts/universities.mjs top --limit 20

# Search by name
node scripts/universities.mjs search --query "LUMS"

# Filter by HEC category
node scripts/universities.mjs category --name W4

# Filter by city
node scripts/universities.mjs city --name Lahore

# Filter by sector (public/private)
node scripts/universities.mjs sector --name public

# Get stats
node scripts/universities.mjs stats
```

## Prerequisites

- Node.js 18+

## Limitations

- QS ranks are from the **QS World University Rankings 2027** (published June 2026), taken from press reports of the release (ProPakistani, Dawn, The News) because QS's own table is not machine-readable. Top ranks are exact; lower ones are bands (e.g. 1001-1200). Ties are not marked.
- Two ranks are disputed between reports and carry `qsConfirmed: false` with a `qsNote`: Bahauddin Zakariya University and International Islamic University. Say so when quoting them.
- `qs: null` means not ranked in this edition (e.g. NED, FAST, GCU Lahore dropped out of the 2027 table).
- HEC categories were last checked in 2024 and may have changed.
- Output includes `rank` (position in this list), `qsEdition`, `qsPublished`, `qsSource` and `qsReportedBy`.
- Offline only. A GitHub reminder opens each July to refresh it after QS's June release.
