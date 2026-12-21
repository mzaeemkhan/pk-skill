#!/usr/bin/env node

// Freshness metadata merged into every JSON object this script prints.
const META = {
  "dataAsOf": "2026-12-06 (petrol/HSD current only; older history unverified)",
  "source": [
    "https://www.ogra.org.pk",
    "https://www.nation.com.pk/04-Dec-2026/petrol-price-rises-rs2-per-litre-diesel-becomes-cheaper-rs1"
  ]
};
{
  const log = console.log;
  console.log = (s, ...r) => {
    if (typeof s === "string" && s.trimStart().startsWith("{")) {
      try { s = JSON.stringify({ ...JSON.parse(s), ...META }, null, 2); } catch {}
    }
    log(s, ...r);
  };
}


// Pakistan petroleum fuel prices — OGRA with offline fallback
// Prices in PKR per liter, government-notified fortnightly

const FUEL_TYPES = {
  petrol: "Petrol (MS)",
  diesel: "High Speed Diesel (HSD)",
  kerosene: "Kerosene Oil (SKO)",
  ldo: "Light Diesel Oil (LDO)",
};

// Offline historical dataset — updated when OGRA publishes new notifications
// Each entry: effective date + prices for all 4 fuels
// ponytail: offline fallback, scrape OGRA when it stops timing out behind Cloudflare
const PRICE_HISTORY = [
  // Verified 2026-12-06 against The Nation (OGRA notification, 4 Dec 2026). Kerosene/LDO not reported.
  { effective: "2026-12-04", petrol: 313, diesel: 341, kerosene: null, ldo: null },
  // Entries below could not be matched to OGRA notifications (they predate the Oct 2026 audit): treat as unverified.
  { effective: "2026-10-16", petrol: 252.10, diesel: 258.43, kerosene: 161.54, ldo: 147.68 },
  { effective: "2026-10-01", petrol: 248.68, diesel: 255.04, kerosene: 161.54, ldo: 147.68 },
  { effective: "2026-09-16", petrol: 248.68, diesel: 255.04, kerosene: 161.54, ldo: 147.68 },
  { effective: "2026-09-01", petrol: 252.10, diesel: 258.43, kerosene: 161.54, ldo: 147.68 },
  { effective: "2026-08-16", petrol: 254.98, diesel: 261.39, kerosene: 161.54, ldo: 147.68 },
  { effective: "2026-08-01", petrol: 259.13, diesel: 265.61, kerosene: 165.07, ldo: 151.56 },
  { effective: "2026-07-15", petrol: 262.24, diesel: 271.07, kerosene: 170.48, ldo: 152.49 },
  { effective: "2026-07-01", petrol: 259.13, diesel: 265.61, kerosene: 165.07, ldo: 151.56 },
  { effective: "2026-06-15", petrol: 256.13, diesel: 261.80, kerosene: 163.23, ldo: 149.21 },
  { effective: "2026-06-01", petrol: 252.10, diesel: 258.43, kerosene: 161.54, ldo: 147.68 },
  { effective: "2026-05-16", petrol: 249.10, diesel: 254.98, kerosene: 161.54, ldo: 147.68 },
  { effective: "2026-05-01", petrol: 246.49, diesel: 252.66, kerosene: 161.54, ldo: 147.68 },
  { effective: "2026-04-16", petrol: 252.10, diesel: 258.43, kerosene: 161.54, ldo: 147.68 },
  { effective: "2026-04-01", petrol: 255.37, diesel: 261.80, kerosene: 163.23, ldo: 149.21 },
  { effective: "2026-03-16", petrol: 259.13, diesel: 265.61, kerosene: 165.07, ldo: 151.56 },
  { effective: "2026-03-01", petrol: 262.24, diesel: 271.07, kerosene: 170.48, ldo: 152.49 },
  { effective: "2026-02-16", petrol: 259.13, diesel: 265.61, kerosene: 165.07, ldo: 151.56 },
  { effective: "2026-02-01", petrol: 255.37, diesel: 261.80, kerosene: 163.23, ldo: 149.21 },
  { effective: "2026-01-16", petrol: 252.10, diesel: 258.43, kerosene: 161.54, ldo: 147.68 },
  { effective: "2026-01-01", petrol: 248.38, diesel: 254.53, kerosene: 161.54, ldo: 147.68 },
  { effective: "2025-12-16", petrol: 252.10, diesel: 258.43, kerosene: 161.54, ldo: 147.68 },
  { effective: "2025-12-01", petrol: 248.38, diesel: 254.53, kerosene: 161.54, ldo: 147.68 },
  { effective: "2025-11-16", petrol: 252.10, diesel: 258.43, kerosene: 161.54, ldo: 147.68 },
  { effective: "2025-11-01", petrol: 248.68, diesel: 255.04, kerosene: 161.54, ldo: 147.68 },
];

const LAST_UPDATED = "2026-12-04";
const VERIFIED = new Set(["2026-12-04"]);

function getCurrent() {
  const latest = PRICE_HISTORY[0];
  const prev = PRICE_HISTORY[1];
  const fuels = Object.entries(FUEL_TYPES).map(([key, name]) => {
    const price = latest[key];
    // Only compare against a verified previous entry; the older history is unverified.
    const prevPrice = VERIFIED.has(prev.effective) ? prev[key] : null;
    const change = price != null && prevPrice != null ? +(price - prevPrice).toFixed(2) : null;
    const changePct = change != null && prevPrice ? +((change / prevPrice) * 100).toFixed(2) : null;
    return { fuel: name, key, price, previousPrice: prevPrice, change, changePercent: changePct, unit: "PKR/liter" };
  });
  return {
    effectiveDate: latest.effective,
    lastUpdated: LAST_UPDATED,
    source: "offline",
    note: "Petrol and HSD from OGRA's 4 Dec 2026 notification as reported by The Nation. Prices now change every few days (OGRA publishes daily): confirm at ogra.org.pk before relying on them. Kerosene/LDO for this date not reported (null).",
    fuels,
  };
}

function getHistory(months) {
  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - months);
  const cutoffStr = cutoff.toISOString().slice(0, 10);
  const filtered = PRICE_HISTORY.filter(e => e.effective >= cutoffStr);
  return {
    months,
    entries: filtered.length,
    lastUpdated: LAST_UPDATED,
    source: "offline",
    history: filtered.map(e => ({
      effectiveDate: e.effective,
      verified: VERIFIED.has(e.effective),
      petrol: e.petrol,
      diesel: e.diesel,
      kerosene: e.kerosene,
      ldo: e.ldo,
    })),
  };
}

function compareFuel(fuelKey) {
  if (!FUEL_TYPES[fuelKey]) {
    console.error(`Unknown fuel: ${fuelKey}. Options: ${Object.keys(FUEL_TYPES).join(", ")}`);
    process.exit(1);
  }
  const entries = PRICE_HISTORY.filter(e => e[fuelKey] != null).map(e => ({
    effectiveDate: e.effective,
    price: e[fuelKey],
    verified: VERIFIED.has(e.effective),
  }));
  const prices = entries.map(e => e.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const avg = +(prices.reduce((a, b) => a + b, 0) / prices.length).toFixed(2);
  const latest = prices[0];
  const oldest = prices[prices.length - 1];
  const totalChange = +(latest - oldest).toFixed(2);
  return {
    fuel: FUEL_TYPES[fuelKey],
    key: fuelKey,
    unit: "PKR/liter",
    current: latest,
    min,
    max,
    average: avg,
    totalChange,
    totalChangePct: +((totalChange / oldest) * 100).toFixed(2),
    dataPoints: entries.length,
    source: "offline",
    lastUpdated: LAST_UPDATED,
    history: entries,
  };
}

// Live: OGRA publishes each oil company's district-wise prices daily as PDFs. Prices inside the
// PDFs use CID fonts and huge district tables, so we read only the dates and links (reliable),
// and say whether the bundled prices are older than OGRA's latest notification.
const OGRA_PAGE = "https://www.ogra.org.pk/district-pump-wise-oil-prices-2";

async function latestNotices() {
  const opts = { headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36" } };
  let res;
  try { res = await fetch(OGRA_PAGE, { ...opts, signal: AbortSignal.timeout(45000) }); }
  catch { await new Promise((r) => setTimeout(r, 2000)); res = await fetch(OGRA_PAGE, { ...opts, signal: AbortSignal.timeout(45000) }); }
  if (!res.ok) throw new Error(`OGRA page HTTP ${res.status}`);
  const html = await res.text();
  const sections = html.matchAll(/([^<>]{3,90}?)\s*<\/a>\s*<div class="accor-cont-drop">\s*<ul class="download-list">([\s\S]*?)<\/ul>/g);
  const companies = [];
  for (const [, name, list] of sections) {
    const m = list.match(/Prices Effective Dated ([A-Z][a-z]+ \d{1,2}, \d{4})<\/p>[\s\S]*?href="([^"]+)"/);
    if (!m) continue;
    const date = new Date(`${m[1]} UTC`);
    if (isNaN(date)) continue;
    companies.push({ company: name.trim(), effective: date.toISOString().slice(0, 10), pdf: m[2] });
  }
  if (!companies.length) throw new Error("No price notifications found on OGRA's page (layout may have changed)");
  companies.sort((a, b) => b.effective.localeCompare(a.effective) || a.company.localeCompare(b.company));
  const newest = companies[0].effective;
  const bundled = PRICE_HISTORY[0].effective;
  const pso = companies.find((c) => /Pakistan State Oil/i.test(c.company));
  return {
    latestNotification: newest,
    bundledPricesEffective: bundled,
    bundledPricesStale: newest > bundled,
    note: newest > bundled
      ? `OGRA has published prices up to ${newest}; the bundled prices (current command) are from ${bundled}. Give the user the latest PDF (PSO's below) or ogra.org.pk for today's price.`
      : `Bundled prices (${bundled}) are as new as OGRA's latest notification.`,
    psoLatestPdf: pso ? pso.pdf : null,
    companies,
    source: OGRA_PAGE,
  };
}

// CLI
const args = process.argv.slice(2);
const cmd = args[0];
function getFlag(name) {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : null;
}

if (cmd === "current") {
  console.log(JSON.stringify(getCurrent(), null, 2));
} else if (cmd === "history") {
  const months = parseInt(getFlag("months") || "6", 10);
  console.log(JSON.stringify(getHistory(months), null, 2));
} else if (cmd === "compare") {
  const fuel = (getFlag("fuel") || "petrol").toLowerCase();
  console.log(JSON.stringify(compareFuel(fuel), null, 2));
} else if (cmd === "fuels") {
  console.log(JSON.stringify({ fuels: Object.entries(FUEL_TYPES).map(([k, v]) => ({ key: k, name: v })) }, null, 2));
} else if (cmd === "latest") {
  latestNotices()
    .then((r) => console.log(JSON.stringify(r, null, 2)))
    .catch((e) => { console.error(`Error: ${e.message}`); process.exit(1); });
} else {
  console.error("Commands: current, history, compare, fuels, latest");
  console.error("  latest                           — OGRA's newest price notification date and PDFs (live)");
  console.error("  current                          — current fuel prices");
  console.error("  history --months 6               — price history");
  console.error("  compare --fuel petrol            — compare one fuel over time");
  console.error("  fuels                            — list fuel types");
  process.exit(1);
}
