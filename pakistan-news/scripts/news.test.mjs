// Offline checks for `search` matching and the --days cutoff. Run: node --test
import { test } from "node:test";
import assert from "node:assert/strict";
import { wordMatcher, matchItems, parseDays } from "./news.mjs";

const item = (title, pubDate = "") => ({ title, description: "", pubDate });

test("matches whole words only, case-insensitive", () => {
  const re = wordMatcher("PTI");
  for (const t of ["PTI rejects narrative", "(PTI)", "PTI-led protest", "pti workers", "Imran's PTI."]) assert.ok(re.test(t), t);
  for (const t of ["corruption case", "encryption", "disruptions"]) assert.ok(!re.test(t), t);
});

test("phrases match across any whitespace and regex characters are literal", () => {
  assert.ok(wordMatcher("local elections").test("Punjab local  elections"));
  assert.ok(!wordMatcher("a.b").test("axb"));
  assert.ok(wordMatcher("C++").test("learn C++ today"));
});

test("rejects an empty or whitespace-only keyword", () => {
  assert.throws(() => wordMatcher("   "));
});

test("--days drops old dated items and keeps recent, undated and unparseable ones", () => {
  const now = Date.parse("2026-12-15T12:00:00Z");
  const items = [
    item("PTI old", "Mon, 16 Nov 2026 10:00:00 +0500"),
    item("PTI recent", "Mon, 14 Dec 2026 10:00:00 +0500"),
    item("PTI undated"),
    item("PTI odd date", "Mon, 14 Dec 2026 10:00:00 PKT"),
    item("corruption", "Mon, 14 Dec 2026 10:00:00 +0500"),
  ];
  assert.deepEqual(matchItems(items, "PTI", 7, now).map(i => i.title), ["PTI recent", "PTI undated", "PTI odd date"]);
  assert.equal(matchItems(items, "PTI", 0, now).length, 4);
});

test("--days must be a positive number when given", () => {
  assert.equal(parseDays(undefined), 0);
  assert.equal(parseDays("7"), 7);
  for (const bad of ["abc", "-1", "0", ""]) assert.throws(() => parseDays(bad), bad);
});
