# Kopy website deployment — 17 December 2026

The owner authorized pushing both repositories and deploying the website while retaining test-only checkout and withholding the app release.

- Website content commit: `1b6178ea475161e2592092dbd2ec1e0a373c4753`, pushed to GitHub main.
- Native preparation commit: `9d1e6cd9414eb3c5c5f375fd3936538a15edfb0b`, pushed to GitHub main. Existing uncommitted `Tests/KopyAppTests/ShelfInputTests.swift` changes were preserved separately.
- Production: https://kopy.live/ . Vercel deployment `dpl_B8T1eMDSq1Edii51FcnUduHB6Ecf` reached READY; inspecting the production domain resolves to that deployment.
- Deployment URL: https://kopy-website-60nop8tch-karthiknadar1204s-projects.vercel.app . Source was uploaded from the clean website tree at the recorded content commit. The deployment input inventory excludes `.env.local` and private research.
- `DODO_CHECKOUT_MODE=test`, `KOPY_RELEASE_READY=false`, `SITE_URL=https://kopy.live`, `SITE_INDEXABLE=true` were explicitly supplied at build and runtime. Existing project values already matched. No key, payment, licence or entitlement was changed.
- Public signed downloads remain unavailable. No app signing, Store upload, release creation or public app distribution was performed.

## Verification

Fresh `pnpm check` passed lint, TypeScript, all 27 tests and the production build. GitHub Website checks run [50024437520](https://github.com/karthiknadar1204/kopy-website/actions/runs/50024437520) passed for the same content commit.

All 52 strict production HTTP checks passed against kopy.live: all ten public HTML/Markdown documents, root llms.txt and supplemental discovery files, canonicals/index controls, sitemap, eight original guide screenshots, 85 anchor destinations, private Markdown exclusions and untrusted checkout-return handling. The earlier nine local-versus-live source differences are resolved by this deployment.

Actual Chrome verification covered the updated clipboard instructions, built-in saved-reply setup, Yoink comparison row, Watch demo/Try it yourself/Reset, shelf close/reopen and test checkout. The buy button says “Open test checkout” and points to `test.checkout.dodopayments.com`. No checkout purchase was made.

Desktop viewport was 1470 pixels. At 390×844 mobile, homepage and updated guides/comparison had document width 390; the new clipboard table fit 354 pixels. Mobile Menu opened/closed. No console errors were observed in the checked homepage session. Temporary viewport overrides were reset.

The existing hosted production monitor was requested through the signed-in owner browser with indexable=true, alert_test=false, checkout_mode=test. The CLI's separate GitHub account lacked dispatch rights; no global account/credential settings were changed. Hosted run [50025296116](https://github.com/karthiknadar1204/kopy-website/actions/runs/50025296116) completed successfully for content commit `1b6178e`. The daily schedule remains unchanged.

Private deployment, response, browser and screenshot evidence: `/Users/karthiknadar/Documents/Codex/Kopy-SEO/2026-12-17/deploy-QUrrqtaL` (mode 0700). No private raw data or credentials were committed.

## Current workflow state

Stage 11 production website verification and stage 16 content delivery are live-verified. The app release, live public sales, remaining Apple Business/Store work, Store assets and external distribution remain held. Earlier dated local-only statements in the December 17 research record describe that earlier state.

Next manual review: December 24. The content/AI follow-up is December 31 (14 days after this deployment); use equivalent finalized cohorts and unchanged neutral questions. This creates no new schedule and asserts no ranking/citation effect yet.

Rollback target if a real production regression is found: previous READY production deployment `dpl_9rZ9z34XrgYW3bxJHSsvt9zYShJG`; use Vercel's normal rollback procedure and retain test-only checkout. No rollback was needed.
