# Kopy next actions — exact manual handoff

Update: the owner authorized website deployment, completed and [live-verified](DEPLOYMENT-2026-12-17.md). Keep the remaining app/public-sales/Store/outreach holds. Deployment instructions below describe the earlier handoff and future release gates.

Research/local work is complete for this cycle. All public release, external messaging, Store submission and new recurring execution remain held. Commands below are review/verification instructions, not authorization to release.

## Public website and direct release

Dashboard: https://vercel.com/karthiknadar1204s-projects/kopy-website → Deployments and Settings → Environment Variables. Repository: `/Users/karthiknadar/Desktop/kopy-website`.

Review the local diff and current compliance/release records first. Required decision: which revision may become public, whether the signed installer may be hosted publicly, and whether sales may change from test to live. Current `vercel.json` pauses main deployment. The strict public checker expects the checked-out content, so main/source and public deployment must be coordinated; pushing an unreleased candidate independently can generate stale-content alerts.

When explicitly authorized, use the tested signed/notarized customer artifact and its verified checksum, set the final HTTPS installer URL, and apply the documented release gates from `.env.example`: `KOPY_DOWNLOAD_URL`, `KOPY_RELEASE_READY=true`, `DODO_CHECKOUT_MODE=live`, `DODO_LIVE_APPROVED=true`, and the verified live `DODO_LIVE_PRODUCT_ID`. Keep test and production secrets/products separate. Do not put keys in a command, issue or commit. No variable was changed in this cycle.

Expected result: real installer download works without bypassing Gatekeeper; unactivated app requests a licence; an existing paid production licence activates; receipt delivery and entitlement state match the chosen channel. Store builds use Apple purchase/distribution and contain no direct-checkout licence screen.

For the current local preview:

```sh
cd /Users/karthiknadar/Desktop/kopy-website
pnpm check
pnpm start --hostname 127.0.0.1 --port 3193
```

In a second terminal, after the server is ready:

```sh
CHECK_SITE_URL=http://127.0.0.1:3193 CHECK_CANONICAL_ORIGIN=https://kopy.live CHECK_INDEXABLE=false CHECK_CHECKOUT_MODE=test pnpm exec tsx scripts/check-live-site.ts
```

After an approved production deployment, run the same checker against `https://kopy.live` with `CHECK_INDEXABLE=true` and the actual authorized checkout mode. For future live-mode verification, the process importing the content source must also have matching non-secret release values: `DODO_CHECKOUT_MODE=live`, `DODO_LIVE_APPROVED=true`, `KOPY_RELEASE_READY=true`, the verified live product ID and the actual approved `KOPY_DOWNLOAD_URL`. The GitHub workflow already supplies those from its release variables. These values must match the deployment; do not point the checker at a different source/release state. Expected: all 52 named current checks pass against the same deployed revision. Verify desktop/mobile rendered copy, actual download and current HTML/Markdown manually too. Stop the local server with Control-C when finished.

## Google Search Console and GumCLI

https://search.google.com/search-console/ → select `sc-domain:kopy.live`, using the existing owner account `karthiknadar205@gmail.com` → Performance → Search results. Set the exact finalized dates and Web/country/device scope before comparisons. Add filter → Query → Custom regex → Matches regex; use `docs/seo/query-filters.v1.json`. Open each candidate's Pages view to retain its actual URL. Sort the saved zero-click metrics by impressions. Inspect the existing answer before editing.

Existing CLI/profile: `/opt/homebrew/bin/gum` 2.3.3, `magnify-seo`, `webmasters.readonly`. Historical profile/client name does not change the selected Kopy property. No customer OAuth app is needed.

```sh
gum describe searchconsole.searchanalytics.query
gum --profile magnify-seo read searchconsole.sites.list --output json
umask 077
python3 /Users/karthiknadar/.codex/skills/launch-app-seo/scripts/search_console_report.py --profile magnify-seo --site-url sc-domain:kopy.live --end-date 2026-12-14 --row-limit 1000 --max-pages 1 > /Users/karthiknadar/Documents/Codex/Kopy-SEO/review-web.json
```

The fixed end date reproduces this baseline. On the next cycle choose a newly finalized end date and a new private dated output file. The helper reads eight bounded reports for two comparable windows. Inspect `gum describe` before any optional new scope; only use generative-AI API reports after the actual provider contract/response is accepted and compared to native data. Do not infer them from long queries.

Stored selected-URL inspection:

```sh
gum --profile magnify-seo read searchconsole.urlInspection.index.inspect --args '{"body":{"inspectionUrl":"https://kopy.live/guides/save-reusable-replies-on-mac","siteUrl":"sc-domain:kopy.live","languageCode":"en-US"}}' --output json
```

Expected: stored verdict and Google/user canonical. All three task guides are already indexed. After a material approved deployment, inspect priority URLs through the UI and use Request indexing only when justified; no repeat resubmissions now.

Native AI report: https://search.google.com/search-console/performance/search-analytics/ai?resource_id=sc-domain%3Akopy.live&authuser=1 . It is available and currently empty. Export date scope/metrics when populated. Google Web, generative AI and consumer answer panels have different units and overlapping coverage.

Brave optional discovery: https://search.brave.com/submit-url → “Enter a valid url” → Submit. The actual rendered form was checked; no sign-in was shown. After a justified approved public change, enter the canonical URL for re-fetch if authorized and save the actual acceptance result. No URL was entered or submitted in this cycle. It is independent of the existing successful Google/Bing verification.

## Bing and analytics

https://www.bing.com/webmasters/ → verified `https://kopy.live/` → Sitemaps: expect Success, 10 discovered; inspect future processing/errors rather than submitting repeatedly. Search Performance and AI Performance: save exact windows and legitimate empty results. No additional verification is needed.

https://vercel.com/karthiknadar1204s-projects/kopy-website/analytics → Production → exact dates. Compare visitors, page views, pages and referrers using the provider's definitions. Current Hobby account has no custom-event/UTM feature used here. A buy-page view is not payment or native activation. Keep customer licences and copied text out of telemetry. An optional new funnel-measurement design needs an explicit privacy/data decision; no paid plan is required by this cycle.

Existing monitor: https://github.com/karthiknadar1204/kopy-website/actions/workflows/check-live-site.yml . Recent successful run: https://github.com/karthiknadar1204/kopy-website/actions/runs/49820329434 . Daily 03:17 UTC / 08:47 IST; no new job. To test alerts in a later authorized cycle, run the workflow once with explicit alert_test=true, verify email, then run normal recovery. Do not break the website/token to test delivery. No repeat alert test is needed now.

## Apple Business and Mac App Store

1. https://appstoreconnect.apple.com/ → Business. Resume the existing unfinished form with the owner present. Read the current agreement status. Required inputs are the real legal entity/person, tax residence and requested tax forms, bank-account details matching the seller, and accurate trader/contact/identity details for applicable regions. The owner enters sensitive data, confirms legal/tax answers and accepts agreements. Expected: each required status becomes active/verified or clearly shows Apple's processing dependency. No invented form values and no duplicate submissions.
2. Apps → + → New App, only when authorized. Choose macOS, primary language English (US), actual registered bundle ID `com.karthiknadar.kopy`, and a unique internal SKU chosen by the owner. Proposed display name is `Kopy: Clipboard & File Shelf`. Check real title availability; another app with a similar name is not proof of a legal conflict. Expected: an actual numeric Kopy App Store ID. Record it before generating Store campaign links or owner reports.
3. App Information/Privacy/Age Rating/Pricing and Availability → complete the actual form using reviewed product behavior and compliance evidence. Marketing URL `https://kopy.live/`; support `https://kopy.live/support`; privacy `https://kopy.live/privacy`. Store price is not automatically set by the direct $2.99 product. Use accurate privacy answers for the Store binary, its network requests and retained support/payment data; no blanket “nothing collected” based only on local clipboard storage.
4. macOS version → copy reviewed `Store/metadata/en-US` text; upload final signed-Store-build screenshots from the creative plan. Current local fixture images are drafts. Confirm name/subtitle/keyword acceptance and supported locales. Promotional text is a candidate only if the real macOS form exposes that field.
5. App Review Information → use `review_notes.txt`: no account, no licence-key login, capture starts paused, manual Command-V, file-access requirements and recovery steps. Supply real support/review contact through the owner's form. Complete applicable export-compliance declarations from actual crypto use.
6. Before any future upload, build/validate the separate sandbox Store archive using `Store/README.md` and `Scripts/check-store-bundle.sh`. Do not sign, upload, submit or release as part of this SEO cycle. When later authorized, choose manual release so approval does not automatically publish the app.

Local listing check:

```sh
cd /Users/karthiknadar/Desktop/kopy
python3 Scripts/check-store-metadata.py
```

Expected: metadata validation passes. After the Store record/build is available, the owner-facing preflight, final screenshot capture and acquisition baseline can be completed. The paid Apple membership and Developer ID setup are already done; do not purchase again.

## AI retest and distribution

Use `docs/seo/questions.v3.json` unchanged, the private category registry, the exact surfaces/settings and the saved annotation spec. Start a fresh temporary thread per cell, request Web search, save the whole completed answer and expand all source/image cards. Save a new raw capture for each round; do not overwrite December 17. Four older partial citation captures remain unknown. Add new namesakes in a versioned identity registry before the next panel; exclude prompted branded/URL controls from neutral discovery results.

Before any directory submission or editorial email, review the current distribution pack, verify duplicates, public release/access and exact free conditions. The required next input is explicit authorization for the named destination/action. Prepared drafts are not sent messages. No backlink provider, badge exchange, mass outreach or paid listing is required.

Review December 24; deeper panel December 31 or deployment +14 days if later. Record action, source, window, outcome and next justified change; no new recurring job was created.
