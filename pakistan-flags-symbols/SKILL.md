---
name: pakistan-flags-symbols
description: "Offline Pakistan national symbols — flag specs, Qaumi Taranah text, state emblem, national animal/bird/flower/tree, motto. Use for \"national anthem lyrics\", \"national bird\"."
license: MIT
metadata:
  category: reference
  locale: en-PK
  phase: v1
---

# Pakistan Flags & Symbols

Pakistan national symbols — flag specifications, anthem, state emblem, national animal/bird/flower/tree/fruit, motto.

## Commands

Run these from this skill's base directory (cd there first); script paths are relative to it.

```bash
# Flag specifications
node scripts/symbols.mjs flag

# National anthem (Urdu + romanized + English)
node scripts/symbols.mjs anthem

# List all national symbols
node scripts/symbols.mjs symbols

# Get details on a specific symbol
node scripts/symbols.mjs symbol --name "markhor"

# State emblem
node scripts/symbols.mjs emblem

# National motto
node scripts/symbols.mjs motto
```

## Prerequisites

- Node.js 18+

## Limitations

- Static reference compiled 2026-10-25. Every output carries `dataAsOf` and `source`.
- Reference data only — all offline
- Anthem text is romanized transliteration (not official Urdu script rendering)
