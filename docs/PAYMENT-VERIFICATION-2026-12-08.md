# Dodo checkout and licence verification

Verified 8 December 2026 on https://kopy.live in Dodo **test mode**. The [native app's detailed report](https://github.com/karthiknadar1204/kopy/blob/main/docs/PAYMENTS-VERIFICATION-2026-12-08.md) is the source for provider IDs, actual native journeys, automated failure cases, evidence locations and release gates.

The deployed `/buy` link opened the configured USD 2.99, one-time Kopy product, with automatic non-expiring licence delivery and one active installation. A successful test card and a declined test card both exercised the hosted checkout and returned to `/purchase-complete`. Dodo's payment records agreed with each result; the failed payment had no licence delivery. The receipt and licence emails arrived in the test recipient's inbox.

The issued key unlocked the actual native release QA app. Restart, invalid-key rejection, independent-installation limits, product binding, deactivation/moving and fixture-history preservation passed. A full refund succeeded, delivered its email, revoked the licence automatically, and caused the native app to lock on restart/retry. The refunded key also failed a fresh activation attempt. The previous `INSUFFICIENT_WALLET_FUNDS` blocker is resolved for this test run.

## Website changes and checks

- The return page remains neutral. A URL claiming `status=succeeded` is not payment verification and grants no entitlement. Untrusted licence/payment query values are not reflected in HTML.
- Its `Referrer-Policy: no-referrer` response prevents checkout-return parameters from being forwarded in navigation referrers. It does not erase the original request from hosting logs or browser history.
- Support now explains the exact Settings → System → Manage licence path, moving to another Mac, connection-only offline grace and refunded-key behavior.
- The daily public-site checker now requires the hosted test checkout to return to the canonical domain with quantity one. It also checks the return-page referrer policy and attempts a forged success/key/payment return.
- `pnpm check` passed: lint, TypeScript, 19 tests and production build. A production local server passed the forged-return/privacy check. The post-deployment public check is recorded in the deployment verification below.

No customer auth, database, merchant secret, licence key, webhook receiver or client analytics was added. Dodo's hosted purchase records and public native licensing APIs provide this flow. No live product, real payment, public installer or indexing launch was enabled. Apple signing/notarization and Dodo merchant verification remain release gates.

## Deployment verification

Code commit `a5d27f2` deployed to production as `dpl_Q7rrbMomKYiADss114eCCVsRGoDt` and reached READY. [GitHub verification](https://github.com/karthiknadar1204/kopy-website/actions/runs/48106343377) passed. The canonical https://kopy.live public-site monitor passed all 25 checks: 24 HTML/Markdown/discovery/purchase/share routes plus the forged-return check, including the new referrer policy and checkout destination. Logs are retained in the local `kopy-payments-20261208` evidence directory. This report-only follow-up does not change the deployed application code.
