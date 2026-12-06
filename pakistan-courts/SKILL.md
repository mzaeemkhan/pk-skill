---
name: pakistan-courts
description: "Offline Pakistan judiciary reference — court hierarchy, high courts, special courts, bar councils, jurisdiction and contacts. Use for \"which court handles\", \"Lahore High Court\". Not for law text — use pakistan-constitution."
license: MIT
metadata:
  category: government
  locale: en-PK
  phase: v1
---

# Pakistan Courts

Pakistan judiciary reference — court hierarchy, Supreme Court, high courts, special courts, bar councils.

## Commands

Run these from this skill's base directory (cd there first); script paths are relative to it.

```bash
# Court hierarchy
node scripts/courts.mjs hierarchy

# Search courts by name or jurisdiction
node scripts/courts.mjs search --query "Lahore"

# High court details
node scripts/courts.mjs court --name "Lahore High Court"

# List special courts and tribunals
node scripts/courts.mjs special

# Bar councils
node scripts/courts.mjs bars
```

## Prerequisites

- Node.js 18+

## Limitations

- **Data date:** Court structure checked 2026-12-06, including the Federal Constitutional Court created by the 27th Amendment (Nov 2025). Bench and bar details are older and not re-verified.
- Reference data only — cannot search case records
- Case search requires login at individual court websites
- Offline only
