#!/usr/bin/env node
import { realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";

const SOURCES = {
  dawn:    { name: "Dawn",              url: "https://www.dawn.com/feed" },
  geo:     { name: "Geo News",          url: "https://www.geo.tv/rss/1/0" },
  tribune: { name: "Express Tribune",   url: "https://tribune.com.pk/feed/home" },
  thenews: { name: "The News International", url: "https://www.thenews.com.pk/rss/1/1" },
  brecorder: { name: "Business Recorder", url: "https://www.brecorder.com/feeds/latest-news" },
};

function stripHtml(s) {
  return s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ").trim();
}

function parseRss(xml) {
  const items = [];
  const itemRe = /<item[^>]*>([\s\S]*?)<\/item>/gi;
  let m;
  while ((m = itemRe.exec(xml)) !== null) {
    const block = m[1];
    const tag = (t) => {
      const r = block.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)<\\/${t}>`, "i"));
      return r ? stripHtml(r[1]) : "";
    };
    items.push({
      title: tag("title"),
      link: tag("link") || tag("guid"),
      pubDate: tag("pubDate"),
      description: tag("description").substring(0, 200),
    });
  }
  return items;
}

async function fetchSource(key) {
  const src = SOURCES[key];
  if (!src) throw new Error(`Unknown source: ${key}. Available: ${Object.keys(SOURCES).join(", ")}`);
  const res = await fetch(src.url, {
    headers: { "User-Agent": "Mozilla/5.0" },
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const xml = await res.text();
  return parseRss(xml).map(item => ({ ...item, source: src.name, sourceKey: key }));
}

async function fetchAll() {
  const keys = Object.keys(SOURCES);
  const results = await Promise.allSettled(keys.map(k => fetchSource(k)));
  const items = [], errors = [];
  results.forEach((r, i) => {
    if (r.status === "fulfilled") items.push(...r.value);
    else errors.push(`${SOURCES[keys[i]].name}: ${r.reason?.message ?? r.reason}`);
  });
  return { items, errors };
}

async function headlines(limit = 20) {
  const { items: all, errors } = await fetchAll();
  // ponytail: naive date sort, upgrade to proper date parsing if needed
  all.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));
  console.log(JSON.stringify({ headlines: all.slice(0, limit), errors }, null, 2));
}

async function source(key, limit = 20) {
  const items = await fetchSource(key);
  console.log(JSON.stringify({ source: SOURCES[key].name, items: items.slice(0, limit) }, null, 2));
}

export function wordMatcher(keyword) {
  if (!keyword.trim()) throw new Error("--keyword must not be empty");
  const escaped = keyword.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+");
  return new RegExp(`(?<![\\p{L}\\p{N}])${escaped}(?![\\p{L}\\p{N}])`, "iu");
}

// --days is optional; when given it must be a positive number.
export function parseDays(raw) {
  if (raw === undefined) return 0;
  const days = Number(raw);
  if (raw.trim() === "" || !(days > 0)) throw new Error("--days must be a positive number");
  return days;
}

export function matchItems(items, keyword, days = 0, now = Date.now()) {
  const re = wordMatcher(keyword);
  const cutoff = days > 0 ? now - days * 86400000 : 0;
  // Items with a missing or unparseable date are kept; some feeds (The News) serve year-old items, so --days drops them.
  return items.filter(item => {
    if (!re.test(item.title) && !re.test(item.description)) return false;
    const time = Date.parse(item.pubDate);
    return !cutoff || Number.isNaN(time) || time >= cutoff;
  });
}

async function search(keyword, limit = 20, days = 0) {
  const { items, errors } = await fetchAll();
  const all = matchItems(items, keyword, days);
  all.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));
  console.log(JSON.stringify({ keyword, days: days || null, matches: all.length, results: all.slice(0, limit), errors }, null, 2));
}

function showSources() {
  console.log(JSON.stringify({
    sources: Object.entries(SOURCES).map(([k, v]) => ({ key: k, name: v.name, feed: v.url })),
  }, null, 2));
}

const args = process.argv.slice(2);
const cmd = args[0];
// Compare real paths: installed skills are often reached through a symlink.
const isCli = !!process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));

function getFlag(name, def) {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
}

if (!isCli) {
  // Imported (by news.test.mjs): export only, run no command.
} else if (cmd === "headlines") {
  headlines(parseInt(getFlag("limit", "20"))).catch(e => { console.error(e.message); process.exit(1); });
} else if (cmd === "source") {
  const key = getFlag("name", args[1]);
  if (!key) { console.error("Usage: news.mjs source --name dawn"); process.exit(1); }
  source(key, parseInt(getFlag("limit", "20"))).catch(e => { console.error(e.message); process.exit(1); });
} else if (cmd === "search") {
  const kw = getFlag("keyword", args[1]);
  if (!kw) { console.error("Usage: news.mjs search --keyword politics"); process.exit(1); }
  let days;
  try { days = parseDays(getFlag("days", args.includes("--days") ? "" : undefined)); }
  catch (e) { console.error(e.message); process.exit(1); }
  search(kw, parseInt(getFlag("limit", "20")), days).catch(e => { console.error(e.message); process.exit(1); });
} else if (cmd === "sources") {
  showSources();
} else {
  console.error("Commands: headlines, source, search, sources");
  process.exit(1);
}
