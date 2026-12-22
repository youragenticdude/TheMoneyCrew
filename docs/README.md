# VetterGrid Storefront — setup & publication runbook

**Status:** `Prepared for publication` — files are built and honest; nothing is live. No checkout URL, support email or public `https://` site exists yet. The human owner completes the steps below.

## Files

| File | Purpose |
|---|---|
| `index.html` | Single-page storefront: hero, workflow/interface art, 10-check table, 3-tier pricing, honest “no testimonials” block, FAQ, file list, demo-flow CTA |
| `checkout_config.js` | **THE ONE checkout config file** — `soloCheckoutUrl`, `teamCheckoutUrl`, `freeDownloadUrl`, `supportEmail`. Mirrors the inline config block in `index.html` (keep both in sync) |
| `terms.html` / `privacy.html` / `refund.html` | Policy pages linked from every page footer; ≥30-char descriptions ready for Polar fields |
| `assets/*.png` | Original brand artwork: hero card, workflow diagram, interface illustration (labeled illustration, not screenshot), logos |
| `VetterGrid_Sample.zip` | Free Sample zip for the **direct relative download link** — works with zero checkout |
| `README.md` | This runbook |

All placeholders are literal `#replace-with-…` strings. Buy buttons are disabled (with an explanatory alert) until real URLs are pasted — we never ship dead or fake-looking checkout links.

## Owner checklist (only humans can do these)

1. **Create Polar account** (organization owner) → Starter plan ($0/month).
2. **Create 2 products** (one-time fixed USD):
   - `VetterGrid Solo` — **$59** — attach `product/packages/VetterGrid_Solo_v1.0.0.zip` as a **File Downloads** benefit (max 10 GB/file; SHA-256 signed URL — ours is ~250 KB, no `.exe`, low malware-scan false-positive risk).
   - `VetterGrid Team` — **$129** — attach `product/packages/VetterGrid_Team_v1.0.0.zip` the same way.
   - Optional: a **Checkout Link** covering both products so one URL lets buyers switch tier (Polar `S007`).
   - Optional: a $0 Polar product for the Free zip — **or skip it**; the storefront already links the zip directly.
3. **Product description** (≥30 chars, ready to paste):
   > VetterGrid is an offline security questionnaire pre-flight desk: a single HTML file that runs 10 deterministic consistency checks on your answers, requires a named reviewer to approve every row, and writes approved answers back into the buyer's own .xlsx with layout and styles preserved. No AI, no account, no license server — your files never leave your laptop.
4. **Stripe Identity** verification (passport / national ID / driver's licence + selfie, ~5 min per Polar docs).
5. **Stripe Connect Express** payout account (UAE explicitly supported: USD balance, ~$10 min, manual withdraw; payout fees 0.25% + $0.25 + 0–1.25% cross-border + $2 active-payout fee when none in prior 30 d; 7-day default settlement hold for new orgs — `Verified` in `research/CHANNEL_AND_MOR_ANALYSIS.md`).
6. **Verified support email** (code verification; ideally same domain as the site).
7. **Publish this folder to a public `https://` URL** returning 200 in <5 s, no login/gate. GitHub Pages is explicitly acceptable per Polar docs. (We cannot publish — no accounts may be created by the build.)
8. Paste into `checkout_config.js` **and** the inline block in `index.html`:
   - `soloCheckoutUrl`, `teamCheckoutUrl` (real `https://polar.sh/…` links)
   - `supportEmail`
9. Enter the live site URL in Polar → describe what you sell (text above) → **Submit for review** (automated review typically 1–2 min once checklist items are complete).
10. If the site sits behind Cloudflare bot protection, whitelist `Polar/1.0 (+https://polar.sh)` user-agent.

## Fee & payout reminders (`Verified` rates, `Estimated` arithmetic — see research doc)

- Polar Starter: **5% + $0.50** per transaction, calculated on the **tax-inclusive** total; **+1.5%** on non-US-issued cards; **$15** dispute fee regardless of outcome; fees **not** returned on refunds.
- Worked example (US card, no tax): $59 → fee $3.45 → you keep **$55.55**. EU 20% VAT-inclusive $59: fee ≈ $4.34 on the gross, VAT remitted by Polar → you keep ≈ **$44.83** (fee-on-VAT drag is real — model includes it).
- Quarterly withdrawals beat monthly on fixed fees (save up to ~$16/yr in active-payout + fixed fees).
- **UAE note:** Stripe Managed Payments excludes UAE — Polar + Stripe Connect Express is the verified path. Confirm local tax/duty obligations with your adviser (not legal/tax advice).

## Honest-status rules baked into the pages

- No testimonials, star ratings, sales badges, “trusted by” logos, countdown timers or fake live URLs — $0 revenue, $0 ad spend, no customers yet (stated plainly on the page).
- All illustration data fictional (Alderbright Cloud Labs, Northstar Clinic Group, Meridian Peak Retail).
- Competitor prices cited as `Researched` point-in-time figures with source-register provenance.
- Never claim `Published`/`Operational` until Polar review passes **and** the public URL is live.
