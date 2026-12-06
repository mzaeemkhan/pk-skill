---
name: secp-company
description: "Offline SECP company registration reference — company types, fees, documents, offices, forms. Use for \"register a company in Pakistan\", \"private limited fees\". Live company search is unsupported."
license: MIT
metadata:
  category: government
  locale: en-PK
  phase: v1
---

# SECP Company

SECP (Securities and Exchange Commission of Pakistan) company registration reference.

## Commands

Run these from this skill's base directory (cd there first); script paths are relative to it.

```bash
# Get company types and registration info
node scripts/secp.mjs info

# Get registration fees by company type
node scripts/secp.mjs fees

# List SECP regional offices
node scripts/secp.mjs offices

# Get required documents checklist
node scripts/secp.mjs documents

# Get key SECP forms reference
node scripts/secp.mjs forms
```

## Prerequisites

- Node.js 18+

## Limitations

- **Data date:** fee table written before Oct 2026. Only the first slab (Rs 1,000 online for capital up to Rs 100,000) was confirmed in Dec 2026 (Jan 2026 reporting of the revised Seventh Schedule); SECP's site blocks scripted access, so higher slabs are estimates. Point users to SECP's incorporation fee calculator.
- Offline reference data only — SECP company search requires login at leap.secp.gov.pk (SECP eZfile)
- No live company lookup or name availability check
- Fees and requirements may change — verify at secp.gov.pk before filing
- No filing or submission capability
