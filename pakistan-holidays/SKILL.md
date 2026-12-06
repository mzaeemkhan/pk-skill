---
name: pakistan-holidays
description: "Offline Pakistan public holidays 2024-2027 — gazetted and Islamic, next holiday, monthly view. Use for \"next chutti\", \"is Monday a holiday\". Not for Hijri date conversion (hijri-calendar) or prayer times."
license: MIT
metadata:
  category: reference
  locale: en-PK
  phase: v1
---

# Pakistan Holidays

Pakistan public and Islamic holidays for 2024-2027.

## Commands

Run these from this skill's base directory (cd there first); script paths are relative to it.

```bash
# List all holidays for a year
node scripts/holidays.mjs list --year 2026

# Next upcoming holiday
node scripts/holidays.mjs next

# Holidays in a specific month
node scripts/holidays.mjs month --month 3 --year 2026

# Search by name
node scripts/holidays.mjs search --query "eid"
```

## Prerequisites

- Node.js 18+

## Limitations

- **Data date:** Holiday types and 2026 Eid ul-Adha dates checked against the Cabinet Division's 2026 notifications (2026-12-06). 2027 entries are tentative (`tentative: true`) until the 2027 calendar is issued. Shab-e-Meraj and Shab-e-Barat are optional holidays; 1st Muharram and Ramadan start are not public holidays.
- Islamic holiday dates are approximate — actual dates depend on moon sighting
- Covers 2024-2027 only
- Government may announce additional holidays or shift dates
- Does not include provincial holidays (e.g., Sindh Culture Day, Sikh holidays in Punjab)
