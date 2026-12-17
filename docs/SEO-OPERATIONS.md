# Kopy search operations

Website deployment follow-up: [17 December production verification](DEPLOYMENT-2026-12-17.md). The reviewed website content is now live; public checkout stays test-only and app release remains held.

Current cycle: [17 December review](SEO-CYCLE-2026-12-17.md), [exact handoff](SEO-HANDOFF-2026-12-17.md), and separate [SEO](seo/seo-backlog-2026-12-17.json)/[AEO](seo/aeo-backlog-2026-12-17.json) backlogs. The dated December 8 baseline below remains historical; current Google Web queries are populated, Bing sitemap has succeeded, and private direct signing/activation has completed. Public release remains held.

Updated December 8, 2026. Canonical origin: https://kopy.live. Public indexing is authorized; the app, installer and payments remain prelaunch/test-only. Use [the 22-stage run record](SEO-WORKFLOW-2026-12-08.md) as the current state, [research](SEO-RESEARCH.md) for sources, and [the selected-page brief](SEO-PAGE-BRIEF-2026-12-08.md) for the decision.

## Verified connections and boundaries

- Google property: `sc-domain:kopy.live`, verified through additive Hostinger DNS TXT. Keep the verification record. Google processed the canonical sitemap with eight submitted pages and no errors/warnings. Dec8 stored inspections confirmed the homepage/file guide indexed; Dec9 also confirmed the guides hub, with matching Google/user canonicals. These are three selected URLs across the reads, not an eight-page index census. The Dec9 AEO record preserves crawl timestamps and their limits.
- GumCLI: `/opt/homebrew/bin/gum`, version 2.3.3, existing `magnify-seo` profile, operator account with domain ownership and `webmasters.readonly`. Its consent screen retains the existing operator client's Magnify name. This is unrelated to customer authentication; Kopy has no Google login or customer accounts. The unused `seo` profile is not configured. A revoked reporting token was renewed; a real read now succeeds.
- Bing: manually verified `https://kopy.live/` through an additive CNAME. No Search Console import grant was used. Sitemap submitted successfully and processing; discovery/index inclusion remain separate. Its AI Performance report is available but currently has no query rows.
- Vercel: production `SITE_INDEXABLE=true`; Preview/Development `false`. `/buy`, `/purchase-complete`, alternate Markdown and discovery text retain noindex. No live payment URL or public unsigned installer was enabled.
- No Google Ads/Keyword Planner grant, Ahrefs subscription or paid AI collector was added. On Dec9 an OpenSEO Kopy project was created for context/research; [keyword research](SEO-KEYWORDS-2026-12-09.md) now contains dated US estimates, distinct from owned traffic. Hosted prompt research was unavailable on the existing plan, so the [AEO audit](AEO-RESEARCH-2026-12-09.md) used manual consumer-browser observations, with no paid tracker or API calls. Bing's earlier free phrase view supplied insufficient trend data for `mac file shelf`, not zero demand.
- Root `llms.txt`, `llms-full.txt`, `ai.txt`, eight public Markdown representations and the canonical HTML sitemap use the existing public-content registry. Explicit Markdown routes are intentional; an Accept header does not turn HTML into Markdown. No training-crawler policy was changed.

## Read actual Google data

Start with the installed contract and verified property. These commands do not publish, request indexing, buy keywords or modify Google:

```sh
gum --version
gum describe searchconsole.searchanalytics.query
gum --profile magnify-seo read searchconsole.sites.list --output json
gum --profile magnify-seo read searchconsole.sitemaps.list \
  --args '{"siteUrl":"sc-domain:kopy.live"}' --output json
```

If a previously working grant expires, renew only the reporting scope, using the existing client and correct owner account:

```sh
gum --profile magnify-seo auth login \
  --scope https://www.googleapis.com/auth/webmasters.readonly
```

Do not put client secrets, access/refresh tokens, raw account exports or licence keys in Git. Keep outputs under the private Kopy SEO directory with directory mode 700/file mode 600. Use the skill's collector for both comparable finalized windows, property totals, pages, queries and page/query pairs:

```sh
umask 077
python3 /Users/karthiknadar/.codex/skills/launch-app-seo/scripts/search_console_report.py \
  --profile magnify-seo --site-url sc-domain:kopy.live \
  > /Users/karthiknadar/Documents/Codex/Kopy-SEO/search-report.json
```

That stable output is overwritten deliberately; dated run folders preserve baselines. The collector defaults to a conservative finalized end date and eight Search Analytics reads. Add bounded stored inspections only when new evidence warrants them:

```sh
gum --profile magnify-seo read searchconsole.urlInspection.index.inspect \
  --args '{"body":{"inspectionUrl":"https://kopy.live/guides/move-files-between-mac-apps","siteUrl":"sc-domain:kopy.live","languageCode":"en-US"}}' \
  --output json
```

The Inspection API returns Google's **stored** state. The Search Console UI supplies live fetch/render tests and normal Request indexing. Neither a request nor a sitemap receipt guarantees inclusion. Do not repeatedly resubmit the same URL or use Google's specialist Indexing API for ordinary guides.

The saved baseline compares Nov 8–Dec 5 with Oct 11–Nov 7, Web/final, all countries/devices. All eight grouped/total responses were successfully empty. Those periods predate domain setup; no historical traffic decline or CTR problem is inferred. Search Console's current UI is still processing performance data. Query rows can be anonymous/omitted/truncated; their sums need not equal property totals.

## Keywords and one useful change

Use the current [sourced keyword map](SEO-KEYWORDS-2026-12-09.md#keyword-to-page-map), the [AEO findings](AEO-RESEARCH-2026-12-09.md) and [question registry v2](seo/questions.v2.json). The existing homepage, hub and two guides have already received the selected keyword/AEO improvements; the Dec8 shelf brief remains historical evidence. Do not create another URL for equivalent wording or replay old improvements without checking the current answer.

[query-filters.v1.json](seo/query-filters.v1.json) preserves all twenty reviewed families plus the explicit five-word variant and Kopy's brand/page expressions. Offline JSON/syntax checks passed. Apply the relevant expressions only when actual query rows exist, inspect their matches and save the page/query cohort. Kopy is an ambiguous name: manually review namesakes. Long queries are not evidence of AI origin, and overlapping cohorts are not additive unique demand.

At the next manual review, save comparable finalized periods, inspect a real page/query bottleneck, read current results and the existing answer, then choose one brief, patch, correction, distribution draft or justified observation. Keep the fifteen-question decision record with that task. Review December 15, 2026, or when useful new query/indexing data arrives; this date is not a ranking deadline or a newly enabled weekly job.

## Public checks and operational alerts

```sh
pnpm check
CHECK_SITE_URL=https://kopy.live CHECK_INDEXABLE=true \
  pnpm exec tsx scripts/check-live-site.ts
```

For a preview, pass `CHECK_INDEXABLE=false`. When fetching a local/preview build whose canonical remains the production domain, also pass `CHECK_CANONICAL_ORIGIN=https://kopy.live`. The checker covers the 24 public responses, four excluded Markdown paths, eight warmed representation/parity checks and forged checkout-return handling: 37 named checks. It verifies expected HTML/header index policy, canonical sitemap inventory, Markdown discovery/parity, known internal destinations, test checkout and private exclusions. It is not an App Store approval, full accessibility audit or Google indexing guarantee.

The existing **Check public site** GitHub workflow is active daily at 03:17 UTC / 08:47 Asia/Kolkata. GitHub may delay scheduled runs. It has read-only repository permissions, runs the bounded public checker and makes no content/account/payment changes. GitHub's runner owns retries and incident grouping; no separate retry storm or duplicate schedule was added.

- [Normal hosted run](https://github.com/karthiknadar1204/kopy-website/actions/runs/48114764729): success.
- [Intentional alert test](https://github.com/karthiknadar1204/kopy-website/actions/runs/48115056595): expected failure, clearly labelled, no live-site change. The owner confirmed receipt of its failure email.
- [Recovery run](https://github.com/karthiknadar1204/kopy-website/actions/runs/48115260086): success with `alert_test=false`.

The GitHub owner already has Actions email notifications enabled for failed workflows. Search Console's email notifications are enabled and Search generative AI is set to Include; no topic unsubscribe was found. Quiet new-property query data does not trigger an outage alert.

To test delivery later: open Actions → Check public site → Run workflow, keep the production URL and indexable=true, select the explicit intentional test once, verify the failure email, then run again with the test unchecked. Never revoke a real token or break production to test an alert. The test input defaults off and scheduled runs keep it off. To stop the existing schedule, disable this workflow in GitHub; no local LaunchAgent or Codex automation was added.

## Measurement and limits

The existing Vercel project has Web Analytics enabled. Its actual team plan is Hobby: current published terms include 50,000 events/month shared across the team, no additional-event billing; collection pauses at the free limit. No plan, trial, paid add-on or custom-event feature was enabled. Recheck the plan before changing it: Pro's metered events have a different cost contract. [Provider pricing](https://vercel.com/docs/analytics/limits-and-pricing).

`@vercel/analytics` 2.0.1 measures only allowlisted production public pages and `/buy`, with all page-URL query strings/fragments removed. It is not mounted on a direct checkout return; beforeSend also rejects return/private/unknown paths, previews and custom events. The public privacy policy documents website measurement separately from the native app, which has no analytics SDK. Respect the provider's aggregate definitions and retention; cookie-free does not mean no data processing. [Provider privacy](https://vercel.com/docs/analytics/privacy-policy).

Actual receipt: after enabling the official reporting toggle and confirming `enabledAt`, a read grouped by requestPath returned one QA page view each for `/`, `/guides` and `/guides/move-files-between-mac-apps`, in the provider-rounded 17:00–18:00 UTC window on Dec 8. These are testing events, not customers. The earlier ID-only state returned `web_analytics_not_enabled`; do not use an ID or script tag alone as connection proof.

| Evidence | Actual unit / current limit |
| --- | --- |
| Google Web | Search impressions, clicks, CTR and average position; currently no usable query rows. |
| Google generative AI | Its report can overlap Web; do not add the two as separate audiences. This property's Web UI is processing, so no separate metric is asserted. |
| Bing AI Performance | Sampled Microsoft Copilots/Partners citations and grounding queries, not all private user prompts or visits. Current query table is empty. |
| Vercel Analytics | Aggregate page views/visitors/referrers under its definitions. A `/buy` view is purchase interest, not checkout success or revenue. Hobby has no custom events/UTM reporting. |
| AI spot checks | Two English/India Google AI Overview prose observations, limited capture; no representative share or complete citation baseline. |
| Dodo test proof | Hosted checkout, email, licence activation/move/refund/revocation verified in the payment record. Test payments are not revenue. |
| Native/install/store | Signed installer and Apple outcomes await release setup. No visitor-to-install-to-purchase join is currently measured. |

No automatic publication or outreach is enabled. Native customer history, private licences and raw provider results stay outside the public SEO representations. Preserve unknown attribution; a page view, citation, confirmed payment, refund and retained user remain separate outcomes.
