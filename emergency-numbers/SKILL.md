---
name: emergency-numbers
description: "Offline Pakistan emergency and helpline numbers — police 15, Rescue 1122, Edhi 115, fire, utilities, city-specific. Use for \"ambulance number\", \"emergency helpline\"."
license: MIT
metadata:
  category: reference
  locale: en-PK
  phase: v1
---

# Emergency Numbers

Pakistan emergency and helpline numbers — national and city-specific.

## Commands

Run these from this skill's base directory (cd there first); script paths are relative to it.

```bash
# List all emergency numbers
node scripts/emergency.mjs list

# Search by service
node scripts/emergency.mjs search --query "ambulance"

# City-specific numbers
node scripts/emergency.mjs city --name Karachi

# Filter by category
node scripts/emergency.mjs category --type medical
```

## Prerequisites

- Node.js 18+

## Limitations

- **Data date:** Only the NCCIA cybercrime number (1799) was re-verified on 2026-12-06; other numbers date from before Oct 2026. Balochistan Rescue (1199) is marked unverified.
- Numbers are reference data — some may change without notice
- City-specific numbers limited to major cities
- Does not include private hospital emergency numbers
- No live status of service availability
