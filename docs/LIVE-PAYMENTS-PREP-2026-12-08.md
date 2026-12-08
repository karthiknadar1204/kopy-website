# Live payment preparation — 8 December 2026

Public payments remain test-only. Dodo's Kopy business showed product information and bank verification under review, with identity approved, after the owner's submission on 8 December. An operator flag is not proof of provider approval. No live product, licence, charge or refund was created in this preparation.

## Architecture and implemented cutover

The existing flow stays account-free: hosted Dodo payment link → Dodo receipt/automatic licence email → native public activation/validation/deactivation. No merchant API key is needed by this website or the desktop app. There is no duplicate customer database, fake purchase-return entitlement or unnecessary webhook mirror. Dodo remains the purchase/licence source of truth.

`lib/checkout.ts` accepts explicit test/live modes. Missing mode defaults to test; unknown modes fail closed. Test URLs must be static HTTPS payment links on exactly `test.checkout.dodopayments.com`; quantity and canonical return are rebuilt, stripping supplied redirect and other parameters. Test mode never selects live checkout even when live settings exist.

Live checkout requires all of:

```dotenv
DODO_CHECKOUT_MODE=live
DODO_LIVE_APPROVED=true
KOPY_RELEASE_READY=true
DODO_LIVE_PRODUCT_ID=pdt_REPLACE_WITH_VERIFIED_LIVE_PRODUCT
KOPY_DOWNLOAD_URL=https://kopy.live/downloads/REPLACE_WITH_SIGNED_RELEASE.dmg
```

The known test product is refused in live mode. The live checkout URL is constructed on `checkout.dodopayments.com`, quantity one, returning only to the configured `/purchase-complete`. Download must be an HTTPS `.dmg`/`.zip` under the canonical site's `/downloads/`, or under `github.com/karthiknadar1204/kopy/releases/download/`, without credentials, custom port, query or fragment. These checks verify configuration, not the actual asset/signature or provider product price.

Keep the current deployed settings as test mode, approval false and release readiness false. Live product/download values stay unset until real resources exist. Never publish the fixture product/asset used by local tests.

The purchase page, return labels, homepage FAQ/price wording, footer, privacy/terms, guide release information, HTML/Markdown, `llms.txt` and `ai.txt` follow the same release state. A full rebuild/redeploy is required when switching or rolling back: the homepage and guides include pre-rendered content. Checkout/return remain noindex and return remains `no-referrer`; query parameters never grant access. No user-specific licence or payment data enters public Markdown or website analytics.

## Native counterpart

The Mac repository now supports fixed test/live public licence endpoints. Live builds require explicit approval and the verified live product ID. Test/live Keychain records and offline-validation flags are separate; the existing test record is preserved. Product/environment mismatch cannot restore access, earn offline grace or transmit the stored key to the other environment. No clipboard history is deleted by licence configuration changes.

After approval, use the native repository's release procedure with the real ID:

```sh
KOPY_LICENSE_ENVIRONMENT=live \
KOPY_DODO_LIVE_APPROVED=true \
KOPY_LICENSE_PRODUCT_ID=pdt_REPLACE_WITH_VERIFIED_LIVE_PRODUCT \
KOPY_CODESIGN_IDENTITY='Developer ID Application: REPLACE_WITH_REAL_IDENTITY' \
Scripts/build-app.sh release
```

Then complete signing/notarization, inspect the shipped bundle and test installation/activation on the actual release. This command does not notarize, upload or confirm Dodo approval. Default native builds and `Scripts/Info.plist` remain test. The Store target still excludes the whole Dodo flow and needs its separate Apple pricing/submission path.

## Tests and release evidence

- Website: `pnpm check` (lint, typecheck, 25 tests and production build). Independent child processes check release facts/representations for test, live and unapproved modes. Boundary cases cover unknown modes, absent gates, spoofed hosts, credentials, ports, altered quantities/returns, wrong products and untrusted download links.
- Real production-mode Next HTTP: `CHECK_SITE_URL=http://localhost:3187 CHECK_EXPECTED_MODE=test pnpm exec tsx scripts/check-payments-http.ts`, repeated with `live` and `unavailable` against isolated local fixture configuration. The helper refuses nonlocal origins and never follows a checkout link. Production return is tested with forged success/payment/licence parameters. Next development responses can include request URLs in development diagnostics, so no-reflection release evidence comes from `next build`/`next start`.
- Desktop/mobile layout checks use the real locally running production pages; a local live fixture is only a presentation/configuration test, not a real Dodo purchase or downloadable installer.
- Native: `swift test`, direct licensed QA bundle, strict signature verification and sandboxed Store preview/bundle inspection. Five invalid/unapproved build configurations are rejected before compilation. A local live fixture bundle proves plist wiring only. Dodo's actual live API/purchase/email/activation/refund remain untested until approval and real resources exist.
- The deployed `scripts/check-live-site.ts` must pass after pushing, including synchronized representations and explicit test checkout mode. No intentional alert failure is needed again.

## Exact remaining cutover

1. Verify Dodo's required forms are approved and inspect any review conditions.
2. Create/import and inspect the real live one-time product: USD 299 cents, automatic non-expiring licence fulfilment, one active installation, correct receipt/product names and support/policy links. Test and live IDs differ. Do not use the test-labelled product as the final customer-facing name.
3. Finalize the public refund terms, release copy and monitored support route. The prepared live terms explain request-by-email and individual review; owner review and mandatory consumer rights remain release checks.
4. Sign/notarize and publish the matching live-configured Mac installer. Fetch the actual asset, verify signature/staple, install and test it; then set the download URL.
5. Set the website live variables only after those gates, then rebuild/deploy. Align GitHub repository variables `KOPY_CHECKOUT_MODE`, `KOPY_DODO_LIVE_APPROVED`, `KOPY_RELEASE_READY`, `KOPY_DODO_LIVE_PRODUCT_ID`, `KOPY_DOWNLOAD_URL` with that release. The monitor defaults to test until explicitly changed; its manual `checkout_mode` input supports the same check.
6. With a separately authorized real test purchase, verify payment record → receipt/key email → release activation → relaunch → seat limit/move → refund/revocation. Do not infer payment from a redirect or mistake local fixture tests for provider evidence.
7. Repeat the public monitor in live mode, native release tests and the updated ASO/readiness checks. Record exact IDs, tested commits, signed asset/version and any remaining external approval.

Rollback: set checkout back to test (or an invalid/disabled mode to remove purchasing), clear approval/readiness as appropriate and redeploy. Restore monitor expectations in the same cutover. Existing live customers need a matching live-configured app; website rollback does not turn their purchased keys into test licences or authorize deleting their data.

Current review trigger: Dodo decision or signed installer availability. See `docs/SEO-WORKFLOW-2026-12-08.md` for search/alerts and the app's `Store/ASO-PREP-2026-12-08.md` for the updated ASO work. No additional recurring job or paid provider was enabled.

## Final preparation validation

`pnpm check` passed with 25 tests. Real production-mode local HTTP checks passed for test, fixture-live and unapproved checkout, and fixture-live public HTML/Markdown/llms/terms/privacy state matched. Browser review passed desktop and 390px mobile layouts without horizontal overflow. Native validation passed 114 tests (36 core, 78 app), strict test/fixture-live QA bundles and Store exclusion checks. All four regenerated 2560×1600 Store fixtures were visually inspected. Production, Preview and Development Vercel settings are explicitly pinned to `DODO_CHECKOUT_MODE=test`, `DODO_LIVE_APPROVED=false`, `KOPY_RELEASE_READY=false`. Native defaults/QA were restored to test. Logs are retained privately under `/Users/karthiknadar/Documents/Codex/Kopy-QA/live-prep-2026-12-08`.

Production verification: website code commit `1aad3fca87e22c5e77df068f3398609f49eb8191` deployed READY as `dpl_61CACbf6jYZH3zdyBP86RL7SsJEC`; all **37** public checks passed on https://kopy.live, including explicit test checkout and the neutral forged return. [Website CI](https://github.com/karthiknadar1204/kopy-website/actions/runs/48128082821) passed. The native code is pushed at `6ba16eeea00e673eabac1f86d13bcf652ed0072e`; [its hosted CI](https://github.com/karthiknadar1204/kopy/actions/runs/48127999505) was still queued at the final check. The preceding hosted run reported that GitHub could not acquire a runner and noted macOS capacity constraints. The same Xcode Store archive was therefore built successfully on this Mac without distribution signing, then ad hoc signed and passed `Scripts/check-store-bundle.sh`. This proves the project archive/build checks locally; it is not an upload-ready Apple-signed archive. No local app or website server was left running. The private verification manifest records commits, deployment, counts and CI states.
