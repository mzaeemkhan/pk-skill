---
name: urdu-proverbs
description: "Offline Urdu muhavare and kahawatein (120+) with meanings and example sentences. Use for \"Urdu proverb\", \"meaning of muhavara\". Not for single-word meanings — use urdu-dictionary."
tools:
  - bash
---

# Urdu Proverbs

120+ Urdu muhavare (idioms) and kahawatein (proverbs) with romanized text, Urdu script, English meaning, and usage examples.

## Commands

Run these from this skill's base directory (cd there first); script paths are relative to it.

```bash
# Search by keyword
node scripts/proverbs.mjs search --query "patience"

# List all proverbs
node scripts/proverbs.mjs list

# Filter by type
node scripts/proverbs.mjs list --type muhavara

# Get a random proverb
node scripts/proverbs.mjs random

# List topic categories
node scripts/proverbs.mjs categories
```

## Prerequisites

- Node.js 18+

## Limitations

- Static reference compiled 2026-10-25. Every output carries `dataAsOf` and `source`.
- Offline curated collection
- Transliterations are approximate — Urdu phonetics don't map exactly to Roman
