---
name: pakistan-radio
description: "Offline directory of 60+ Pakistani FM radio stations — frequencies by city and category. Use for \"FM 101 frequency\", \"radio stations in Karachi\"."
license: MIT
metadata:
  category: reference
  locale: en-PK
  phase: v1
---

# Pakistan Radio

Pakistan FM radio stations directory. Search by city, frequency, or category.

## Commands

Run these from this skill's base directory (cd there first); script paths are relative to it.

```bash
# List all stations
node scripts/radio.mjs list

# Stations in a city
node scripts/radio.mjs city --name Lahore

# Search by name or frequency
node scripts/radio.mjs search --query "FM 101"

# Filter by category
node scripts/radio.mjs category --type music
```

## Prerequisites

- Node.js 18+

## Limitations

- **Data date:** Station list predates Oct 2026 and was not re-checked.
- Station data is a curated snapshot — new stations may not be listed
- Frequencies may vary slightly by transmission area
- Does not include AM/SW stations or internet-only streams
- Offline only
