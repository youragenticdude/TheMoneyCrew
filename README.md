# VetterGrid — Security Questionnaire Pre-Flight Desk

**Offline pre-flight for the questionnaire before it leaves your hands.**
No account. No cloud. Zero network requests — it's a static HTML file that runs in your browser.

Built with AI assistance by **AgenticForce** (Dubai, UAE).

---

## Try it now (free, no email wall)

**[⬇ Free Sample — VetterGrid_Sample.zip](https://github.com/youragenticdude/TheMoneyCrew/raw/storefront-v1/docs/VetterGrid_Sample.zip)** · [Release page with full contents](https://github.com/youragenticdude/TheMoneyCrew/releases/tag/storefront-v1)

The sample includes a **30-question demo workbook with deliberately planted errors** — the 10 checks should flag all of them (expected counts are printed in the included Quick Start PDF). Free tier: up to 30 rows per project; larger files are **refused with split instructions, never silently truncated**.

Full storefront (policies, FAQ, config): [`docs/`](https://github.com/youragenticdude/TheMoneyCrew/tree/storefront-v1/docs) · GitHub Pages site: *pending one settings click by the owner* → `https://youragenticdude.github.io/TheMoneyCrew/`

## Pricing — one-time, not a subscription

| Tier | Price | Scope |
|---|---|---|
| **Free Sample** | $0 | 30 rows/project, all 10 checks, `.xlsx` write-back on ≤30 rows |
| **Solo** | **$59 one-time** | 1 named user at 1 legal entity |
| **Team** | **$129 one-time** | Unlimited internal users at 1 legal entity |

Solo and Team ship as **byte-identical** app files — only the bundled `LICENSE.txt` differs. Offline software has no license server, no phone-home, no seat check.

> **Honest status:** the paid buy buttons are currently **disabled** — they enable automatically the moment the store owner pastes real checkout URLs into `docs/checkout_config.js` and the inline config in `docs/index.html`. Nothing here points at a fake link.

## What it does

You import the buyer's `.xlsx`/`.csv` questionnaire, load **your own** approved answer bank and evidence index, and get a pre-flight report of **10 deterministic checks**:

1. `UNANSWERED` — blank answers 2. `UNREVIEWED` — anything not Approved 3. `TEMPLATE_TOKEN` — leftover `[CUSTOMIZE…]`/`TBD` 4. `STANCE_CONFLICT` — same topic answered Yes *and* No 5. `NUMERIC_CONFLICT` — same metric stated two ways (30 vs 90 days) 6. `EVIDENCE_EXPIRED` — cited evidence expired before your as-of date 7. `EVIDENCE_MISSING` — claims with no matching evidence ref 8. `EVIDENCE_SCOPE_LIMIT` — customer-shareable answer citing an internal/NDA-only file 9. `PROTECTED_NAME_LEAK` — a never-mention client name (hard block, no override) 10. `WATCHLIST_CLAIM` — "24/7", "100%", "SOC 2"… without active evidence

Then the **reviewer gate**: a named human approves each row (accountability log — *not* an e-signature); editing an approved answer resets it to Draft. Clean export = Approved + zero flags. Override export requires a typed reason, is logged with a timestamp and state hash, and can never export a protected-name leak or a blank.

Finally, **cell-preserving write-back**: only the mapped answer cells change in your original workbook — styles, merged banners and every other file entry stay byte-identical.

## What it does *not* do

- No AI prose generation (keyword-only answer matching against *your* bank, marked "verify fit & scope")
- No portal auto-fill, no browser extension, no auto-submit
- No e-signatures (the sign-off log is accountability, not qualified e-signature)
- No compliance/legal guarantee — it checks *consistency*, a human owns the truth
- It never reads or edits your `.docx`, never runs macros, never phones home

## Proof, not promises

- **252 automated tests passed at build time** (jsdom integration on both tiers, workbook formula recalculation, package hash verification, write-back byte round-trips, accessibility scan)
- Every zip contains its own `SHA256SUMS.txt`; packages ship flat with a full third-party notices file (fflate, MIT)
- **Zero reviews, zero testimonials, zero sales so far** — this product is brand new. Nothing is claimed here that hasn't happened. No badges, no "trusted by", no invented numbers.

## Contents of the free zip (9 files, flat)

`VetterGrid_Free.html` · `Demo_Buyer_Questionnaire_30Q.xlsx` · `Demo_Bank_20.csv` (20 *fictional* Alderbright Cloud Labs rows) · `Quick_Start_Sample.pdf` (10 pp) · `START_HERE.txt` · `LICENSE.txt` · `THIRD_PARTY_NOTICES.txt` · `SHA256SUMS.txt` · `Changelog.txt`

---

*Status: Free sample live · paid checkout pending configuration · $0 revenue to date. Questions: open an issue on this repo.*
