---
name: pakistan-army-ranks
description: "Offline Pakistan Army, Navy and Air Force ranks — order, insignia, NATO codes, cross-service equivalents. Use for \"is brigadier above colonel\", \"navy equivalent of major\"."
license: MIT
metadata:
  category: reference
  locale: en-PK
  phase: v1
---

# Pakistan Army Ranks

Pakistan Armed Forces rank reference — Army, Navy, Air Force with NATO equivalents.

## Commands

Run these from this skill's base directory (cd there first); script paths are relative to it.

```bash
# List all ranks for a branch
node scripts/ranks.mjs branch --name army
node scripts/ranks.mjs branch --name navy
node scripts/ranks.mjs branch --name airforce

# Get specific rank details
node scripts/ranks.mjs rank --name "brigadier"

# Search ranks
node scripts/ranks.mjs search --query "general"

# List all branches
node scripts/ranks.mjs branches

# Compare equivalent ranks across branches
node scripts/ranks.mjs compare --nato OF-5
```

## Prerequisites

- Node.js 18+

## Limitations

- Data as of 2026-12-06: includes the 2025 Field Marshal promotion and the Chief of Defence Forces post (an appointment, not a rank) created by the 27th Amendment. Every output carries `dataAsOf` and `source`.
- Static reference data
- Insignia described in text, not images
- Offline only
