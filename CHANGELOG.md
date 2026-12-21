# Changelog

All notable changes to this project are documented here.
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versioning: [Semantic Versioning](https://semver.org/).

## [2.1.2] - 2026-12-21

### Added
- fuel-prices: `latest` reads OGRA's district/pump-wise price page live and returns the newest notification date per oil company with its PDF, and `bundledPricesStale` when OGRA has published prices newer than the bundled table (OGRA now publishes daily). Prices are not extracted from the PDFs (embedded-font text, district-wise tables).
- Release workflow: pushing a `vX.Y.Z` tag publishes a GitHub Release with that version's CHANGELOG section.
- README: Updating section (Claude Code auto-update or `claude plugin update pk-skill@pk-skill`; other agents rerun the install command).

### Fixed
- psx-announcements: one retry on dropped connections (failed twice in daily CI with "fetch failed").

## [2.1.1] - 2026-12-15

### Fixed
- pakistan-news: `search` matched substrings, so `PTI` also matched "corruption", "encryption" and "disruptions" (4 of 7 results were false). It now matches whole words, case-insensitive; multi-word phrases still work.

### Added
- pakistan-news: `search --days N` drops items older than N days (The News feed was serving items a year old); items with a missing or unparseable date are kept, and a value that is not a positive number is an error. `search` now reports feeds that failed to load in `errors`, as `headlines` already did, and every error names its outlet (`Dawn: fetch failed`).
- pakistan-news: `search` rejects an empty keyword.
- `pakistan-news/scripts/news.test.mjs`: offline tests for whole-word matching and `--days`, run by `node --test` on every push and pull request.

## [2.1.0] - 2026-12-06

### Added
- `scripts/links.mjs` and a weekly **Link check** workflow: every literal URL in the skills' scripts and docs is checked; 404/410 and DNS failures open a "Dead links" issue, bot blocks and timeouts are reported only.
- Smoke test fails any skill output containing a CNIC- or mobile-number-shaped value (`piiExpected: true` exempts cnic-calculator).
- `dataAsOf` and `source` on the output of every offline dataset skill.
- `.gitattributes`: LF line endings everywhere.

### Fixed (freshness audit of 27 offline skills)
- fuel-prices: petrol Rs 252 / HSD Rs 258 was not traceable to OGRA; now Rs 313 / Rs 341 (OGRA, 4 Dec 2026). Old history marked unverified. OGRA now revises prices every few days, so this table goes stale fast.
- passport-tracking: fees from DGIP's current chart (36 pages, 5 years: Rs 9,000 normal / 15,000 urgent; 10-year and 72-page rates added). Dead online-passport link replaced.
- zakat-calculator, nikah-calculator: gold Rs 401,936/tola and silver Rs 5,108/tola (5 Dec 2026), replacing Rs 230,000-245,000 and Rs 2,800-3,000.
- pakistan-visa: Thailand now e-visa; Turkey e-visa conditions; Qatar and Sri Lanka changes marked unconfirmed.
- hajj-umrah-guide: government scheme Rs 1,200,000 for 2027.
- secp-company: dead efiling link replaced with leap.secp.gov.pk. vehicle-tax, pta-imei-check, secp fees marked estimates (no reachable official figures).
- pakistan-constitution: 27th Amendment (13 Nov 2025: Federal Constitutional Court, Chief of Defence Forces) added; 26th Amendment summary corrected.
- pakistan-history: events through 2025 (Feb 2024 election, May 2025 conflict, 26th/27th Amendments).
- pakistan-army-ranks: Field Marshal conferred twice (Ayub Khan 1959, Asim Munir 2025); Chief of Defence Forces noted as an appointment.
- pakistan-courts: Federal Constitutional Court added at the top of the hierarchy.
- pakistan-holidays: 2026 corrected against the Cabinet Division circular (Eid ul-Adha 26-28 May, Youm-e-Takbeer added, Shab-e-Meraj optional); all 2027 dates marked tentative.
- emergency-numbers: cyber crime is NCCIA 1799 (was FIA 9911).
- postal-codes: Quetta GPO 87300 (was 87000).
- load-shedding: FESCO/PESCO/HAZECO websites moved to .com.pk; MEPCO's schedule page is gone, so it points to PITC's feeder page; feeder lookup retries when PITC serves a page without its request token.

## [2.0.8] - 2026-12-06

### Changed
- pakistan-universities-ranking: QS ranks updated from the 2024-25 cycle to the QS World University Rankings 2027 (June 2026). 18 Pakistani universities ranked; QAU (381) and NUST (384) lead. NED, FAST, GCU Lahore, Mehran UET and Habib dropped out; University of Lahore, Riphah, UMT and Islamia University of Bahawalpur came in. Ranks now as QS prints them (exact or band, e.g. "1001-1200"), with `rank`, `qsEdition`, `qsPublished`, sources, and `qsConfirmed: false` for two ranks the press reports disagree on.
- data-refresh workflow: July reminder to refresh QS ranks after the June release.

## [2.0.7] - 2026-11-25

### Fixed
- zameen-search, olx-search: the "blocked since Nov 2026" note promised in 2.0.4 never reached SKILL.md Limitations (CRLF line endings made the insert a no-op). Added.

## [2.0.6] - 2026-11-25

### Added
- load-shedding: `feeder --code <6 digits>` gives live status for one WAPDA feeder from PITC's load-management portal (ccms.pitc.com.pk): power now, loss category, scheduled cuts today/tomorrow, unplanned outage minutes by hour today/yesterday. One retry on dropped connections. Bill reference numbers are rejected because PITC's lookup by reference returns the account holder's name, CNIC and phone; the consumer-info table is never parsed.

### Fixed
- load-shedding: schedule links for MEPCO (moved), FESCO, IESCO, GEPCO, PESCO, HAZECO and K-Electric were dead or unreachable. WAPDA DISCOs without a working page now point to PITC's feeder page; K-Electric points to its homepage.

## [2.0.5] - 2026-11-25

### Changed
- utility-bills: no longer fetches bills. The K-Electric path read the CAPTCHA text off a KE staging server and submitted it, which defeats a check meant to keep scripts out; PITC (all 11 DISCOs) has since added a CAPTCHA too. `check` now validates the number's format and returns the official bill page and steps, with no network requests. Description, docs and smoke entry updated.

## [2.0.4] - 2026-11-25

### Changed
- zameen-search, olx-search: both sites (same owner) now put Cloudflare bot protection in front of every page and reject scripted requests (HTTP 401/503). The scripts exit with a clear message and the browser search URL; descriptions and Limitations say so; smoke entries marked `"ci": false` so daily CI stays useful.

## [2.0.3] - 2026-11-08

### Fixed
- pakistan-railways: `search` also catches the placeholder in arrival times (same arrival for 3+ trains, or an arrival on a train with no published departure, e.g. Karachi to Lahore showed 08:20 for two trains). These come back as `null` with a note.

## [2.0.2] - 2026-11-07

Fixes from an agent-experience audit (7 agents, 14 real requests: 14/14 routed to the right skill, 13/14 on the first pick).

### Fixed
- pakistan-railways: `search` took times from the route endpoint, which lists placeholders (06:30 for every train). It now reads each train's stop schedule and adds `duration`; a departure shared by 3+ trains at the queried station (currently every Lahore Jn. departure, 08:20) is returned as `null` with a note. `count` is now computed after the TEST-train filter.
- electricity-calculator: rates were FY2024-25 (Rs 7.74/unit for 1-100). Now the NEPRA FY2025-26 base tariff (Rs 22.44 / 28.91 / 33.10; protected 10.54 / 13.01), 301+ slabs marked `estimate`, GST 18% on every bill (was 17% above Rs 25,000 only), new `--protected` flag, tariff `asOf` and source in output. A 300-unit bill now estimates about Rs 11,450 (was Rs 4,710).
- mutual-funds: offer/repurchase prices come from the monthly report, so `nav` returns them under `reportPrices` with their own `asOf`.
- earthquake-alerts: zero results say so explicitly. ndma-alerts: an empty `alert` list points to `--name advisory`.

### Changed
- Every SKILL.md: "Run these from this skill's base directory" under Commands (all 7 audit agents had to work this out).

### Added
- `data-refresh.yml` workflow: opens a reminder issue on 1 Jan/Apr/May/Jul/Oct for datasets that go stale (tax slabs, Qurbani prices, SIM/ISP/fuel prices, holidays).

## [2.0.1] - 2026-10-30

### Fixed
- mosque-finder: Overpass mirror chain with Nominatim fallback (overpass-api.de at capacity); output adds `source`.
- Smoke CI: Nominatim-backed skills share `"group": "nominatim"` and run serially (1 req/s policy). `--ci` flag skips sources that block non-Pakistani datacenter IPs (`"ci": false` in smoke.json: exam-results, govt-jobs, pakistan-railways, sbp-rates, open-market-forex, prize-bonds).

### Changed
- prize-bonds: savings.gov.pk firewall now blocks automated lookups; check/latest/schedule exit with a clear message and the official results link.

## [2.0.0] - 2026-10-25

### Added
- pcb-cricket: player stats and PSL points table
- Urdu README (`README.ur.md`)

### Changed
- Rewrote skill descriptions across all skills so agents can tell overlapping skills apart (e.g. prayer-times vs hijri-calendar, currency-rates vs open-market-forex vs sbp-rates).

## [1.6.0] - 2026-10-25

### Added
- psx-announcements, airport-flights, ndma-alerts
- Smoke tests: `smoke.json` + `scripts/smoke.mjs` (one read-only check per skill)
- GitHub Actions `smoke.yml`: offline checks on push/PR, full run daily at 08:00 PKT; opens/closes a "Smoke test failures" issue

### Fixed
- mosque-finder: send User-Agent (Overpass returns 406 without one)

### Removed
- drap-drugs placeholder — no reachable DRAP source

## [1.5.0] - 2026-10-25

### Added
- earthquake-alerts, mutual-funds, sbp-rates, open-market-forex, hijri-calendar, pakistan-inflation, govt-jobs
- cnic-calculator: `age --dob` (merged from stray cnic-age-calculator)

### Changed
- pakistan-tax-calculator: default FY2026-27 slabs; FY2025-26 and FY2024-25 selectable; `source`/`asOf` in output
- hadith-search: switched to keyless fawazahmed0/hadith-api; hardcoded API key removed
- pakistan-sim-packages, pakistan-isps, qurbani-calculator: refreshed prices; unverified entries marked `estimate: true`

### Fixed
- qurbani-calculator: 1/3 distribution described as recommended (mustahab), not required, per Hanafi fiqh
- pakistan-tax-calculator: table labelled 2024-25 actually held FY2023-24 rates

## [1.4.0] - 2026-10-24

### Added
- pakistan-constitution, pakistan-army-ranks, pakistan-universities-ranking, pakistan-provinces, pakistan-flags-symbols, pakistan-tax-calculator, pakistan-sim-packages, pakistan-history

## [1.3.0] - 2026-10-24

### Added
- hadith-search, pakistan-recipes, urdu-proverbs, hajj-umrah-guide, qurbani-calculator, pakistan-phone-codes, pakistan-visa, pakistan-isps

## [1.2.0] - 2026-10-24

### Added
- cnic-calculator, vehicle-tax, electricity-calculator, pakistan-radio, pakistan-banks, urdu-dictionary, pakistan-census, pakistan-courts

## [1.1.0] - 2026-10-24

### Added
- zakat-calculator, pakistan-holidays, emergency-numbers, postal-codes, nikah-calculator, blood-banks, fuel-prices, pta-imei-check, load-shedding, secp-company, passport-tracking, pakistan-maps

## [1.0.0] - 2026-10-23

### Added
- Initial 24 skills: pakistan-railways, bookme-search, pakistan-flights, utility-bills, pakistan-weather, prayer-times, currency-rates, prize-bonds, pakistan-post, ppra-tenders, zameen-search, psx-stocks, gold-prices, pcb-cricket, daraz-search, pakwheels-search, olx-search, pakistan-news, quran-search, mosque-finder, urdu-tools, hec-info, exam-results, hospital-finder
- drap-drugs placeholder (not functional)
- `.claude-plugin/plugin.json` manifest for `npx skills add` installation

[2.1.2]: https://github.com/mzaeemkhan/pk-skill/compare/v2.1.1...v2.1.2
[2.1.1]: https://github.com/mzaeemkhan/pk-skill/compare/v2.1.0...v2.1.1
[2.1.0]: https://github.com/mzaeemkhan/pk-skill/compare/v2.0.8...v2.1.0
[2.0.8]: https://github.com/mzaeemkhan/pk-skill/compare/v2.0.7...v2.0.8
[2.0.7]: https://github.com/mzaeemkhan/pk-skill/compare/v2.0.6...v2.0.7
[2.0.6]: https://github.com/mzaeemkhan/pk-skill/compare/v2.0.5...v2.0.6
[2.0.5]: https://github.com/mzaeemkhan/pk-skill/compare/v2.0.4...v2.0.5
[2.0.4]: https://github.com/mzaeemkhan/pk-skill/compare/v2.0.3...v2.0.4
[2.0.3]: https://github.com/mzaeemkhan/pk-skill/compare/v2.0.2...v2.0.3
[2.0.2]: https://github.com/mzaeemkhan/pk-skill/compare/v2.0.1...v2.0.2
[2.0.1]: https://github.com/mzaeemkhan/pk-skill/compare/v2.0.0...v2.0.1
[2.0.0]: https://github.com/mzaeemkhan/pk-skill/compare/v1.6.0...v2.0.0
[1.6.0]: https://github.com/mzaeemkhan/pk-skill/compare/1b13bdb...9dec3a4
[1.5.0]: https://github.com/mzaeemkhan/pk-skill/compare/7e8dc8e...1b13bdb
[1.4.0]: https://github.com/mzaeemkhan/pk-skill/compare/2bc7524...7e8dc8e
[1.3.0]: https://github.com/mzaeemkhan/pk-skill/compare/6a30349...2bc7524
[1.2.0]: https://github.com/mzaeemkhan/pk-skill/compare/8736c0f...6a30349
[1.1.0]: https://github.com/mzaeemkhan/pk-skill/compare/2015cf7...8736c0f
[1.0.0]: https://github.com/mzaeemkhan/pk-skill/commit/2015cf7
