#!/usr/bin/env node
// Link check: every http(s) URL in the skills' scripts and docs.
// Only definite failures (404/410, DNS failure) fail the run: many Pakistani
// sites block bots or datacenter IPs, so 401/403/429/5xx/timeouts are reported
// as "blocked"/"unreachable" but don't fail.
// Usage: node scripts/links.mjs [--skill <name>]
import { readFileSync, readdirSync, existsSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CONCURRENCY = 8;
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36";

const argv = process.argv.slice(2);
const only = argv.includes("--skill") ? argv[argv.indexOf("--skill") + 1] : null;
const plugin = JSON.parse(readFileSync(join(ROOT, ".claude-plugin/plugin.json"), "utf8"));
const skills = plugin.skills.map((s) => s.replace(/^\.\//, "")).filter((s) => !only || s === only);

const files = (skill) => {
  const dir = join(ROOT, skill);
  const out = ["SKILL.md", "instruction.md"].map((f) => join(dir, f)).filter(existsSync);
  const sdir = join(dir, "scripts");
  if (existsSync(sdir)) out.push(...readdirSync(sdir).filter((f) => f.endsWith(".mjs")).map((f) => join(sdir, f)));
  return out;
};

// URLs built at runtime (template literals, string concatenation) are skipped: only literal ones are checkable.
const URL_RE = /https?:\/\/[^\s"'`<>)\]}\\,]+/g;
// API bases (scripts append a path before calling) aren't pages and 404/400 on their own; smoke.mjs covers APIs.
const isApi = (u) => /\/\/(api|[a-z0-9-]*api)[.-]|\/api(\/|$)|\/apis\/|\/v\d+(\/|$)|\/internal\/|\/interpreter$|\/route\/|cdn\.jsdelivr/i.test(u);
const usable = (u) => !/\$\{|\{|example\.(com|org)|localhost|127\.0\.0\.1/.test(u) && !isApi(u);

const where = new Map();
for (const skill of skills) {
  for (const f of files(skill)) {
    // Skip URLs assigned to *BASE* constants: scripts extend them with a path.
    const text = readFileSync(f, "utf8").split(/\r?\n/).filter((line) => !/\b[A-Z_]*BASE[A-Z_]*\s*=/.test(line)).join("\n");
    for (const raw of text.match(URL_RE) || []) {
      const url = raw.replace(/[.;:]+$/, "");
      if (!usable(url)) continue;
      if (!where.has(url)) where.set(url, new Set());
      where.get(url).add(skill);
    }
  }
}

async function check(url) {
  const opts = { redirect: "follow", headers: { "User-Agent": UA }, signal: AbortSignal.timeout(20000) };
  try {
    let res = await fetch(url, { ...opts, method: "HEAD" });
    if ([403, 404, 405, 501].includes(res.status)) res = await fetch(url, { ...opts, method: "GET" });
    const code = res.status;
    if (code < 400) return { status: "ok", code };
    if (code === 404 || code === 410) return { status: "dead", code };
    return { status: "blocked", code };
  } catch (e) {
    const c = e.cause?.code || e.name;
    if (["ENOTFOUND", "EAI_AGAIN"].includes(c)) return { status: c === "ENOTFOUND" ? "dead" : "unreachable", code: c };
    return { status: "unreachable", code: c };
  }
}

const urls = [...where.keys()];
const results = [];
let next = 0;
await Promise.all(Array.from({ length: Math.min(CONCURRENCY, urls.length) }, async () => {
  while (next < urls.length) {
    const url = urls[next++];
    results.push({ url, skills: [...where.get(url)], ...(await check(url)) });
  }
}));
results.sort((a, b) => a.status.localeCompare(b.status) || a.url.localeCompare(b.url));

for (const r of results.filter((r) => r.status !== "ok")) {
  console.log(`${r.status.toUpperCase().padEnd(11)} ${String(r.code).padEnd(10)} ${r.url}  [${r.skills.join(", ")}]`);
}
const count = (s) => results.filter((r) => r.status === s).length;
const summary = { total: results.length, ok: count("ok"), dead: count("dead"), blocked: count("blocked"), unreachable: count("unreachable") };
console.log(`\n${summary.ok}/${summary.total} ok, ${summary.dead} dead, ${summary.blocked} blocked, ${summary.unreachable} unreachable`);
writeFileSync(join(ROOT, "links-report.json"), JSON.stringify({ ranAt: new Date().toISOString(), summary, results }, null, 2) + "\n");
process.exit(summary.dead ? 1 : 0);
