# Kopy for Mac website

Next.js App Router website for Kopy’s account-free Mac clipboard and file shelf. It is a prelaunch preview: no signed public download or live payment is offered.

Canonical product website: [Kopy for Mac](https://kopy.live/), made by Karthik Nadar. It requires macOS 14 or later. Practical instructions cover [recovering a saved copy](https://kopy.live/guides/clipboard-history-on-mac#recover-earlier-copy), [collecting email attachments](https://kopy.live/guides/move-files-between-mac-apps#collect-files-from-folders) and [saving editable replies](https://kopy.live/guides/clipboard-history-on-mac#saved-text-snippets). These are maintained by the maker, not independent reviews.

## Run and verify

```sh
pnpm install
pnpm dev
pnpm check
```

Node 22 and pnpm 10.26.2 are used in CI. `pnpm check` runs ESLint, TypeScript, meaningful configuration/content tests and a production build. The separate `Check public site` workflow runs daily at 03:17 UTC and can also be started manually. It checks deployed HTML, Markdown, sitemap, robots, canonical paths, internal links and preview noindex directives. The default monitored origin is `https://kopy.live`; use the manual workflow input to check another origin. GitHub Actions notifications depend on the owner’s notification settings; this workflow does not prove email delivery. It does not create a Codex automation.

## Configuration

Copy `.env.example` to `.env.local` only when needed. Do not add private payment keys to this app: hosted checkout requires only a public checkout URL.

- `SITE_URL`: canonical HTTPS origin. Defaults to `https://kopy.live`; localhost HTTP is accepted for development.
- `SITE_INDEXABLE`: defaults to false. Only set `true` after reviewing the production domain and publication decision. Preview pages return `noindex` in both metadata and headers.
- `DODO_CHECKOUT_MODE`: defaults to `test`; unknown values disable checkout. `DODO_TEST_CHECKOUT_URL` accepts only an HTTPS static `/buy/pdt_...` link on `test.checkout.dodopayments.com`.
- Live mode additionally requires `DODO_LIVE_APPROVED=true`, `KOPY_RELEASE_READY=true`, a distinct `DODO_LIVE_PRODUCT_ID` and an allowed `KOPY_DOWNLOAD_URL`. Keep all live gates off pending approval and release. See [the cutover and test record](docs/LIVE-PAYMENTS-PREP-2026-12-08.md).

Never place a private API key in `NEXT_PUBLIC_*`, browser code, the repository, or an app download. Apple setup, signing, notarisation and live payments are outside this preparation phase.

## Structure and content

- `app/`: public Next.js pages and machine-readable routes.
- `components/`: shared navigation, article rendering and native-style icons.
- `lib/content.ts`: the typed public content registry. Article HTML and Markdown use this same source. `lib/home.ts` supplies homepage copy to both renderings.
- `lib/site.ts` / `lib/checkout.ts`: canonical origin and explicitly gated test/live release configuration.
- `public/images/`: the existing Kopy app icon and screenshots rendered from fixture content. No real clipboard history is included.
- `lib/demo.ts`: the file-handoff story, guided tour and drop geometry.
- `lib/shelf-demo.ts`: typed sample history, search/filtering, edits, pinning and recoverable deletion.
- `components/native-shelf.tsx`: the browser rendering of Kopy’s shelf, matched to the native app.
- `tests/`: demo handoff/reset tests, checkout/origin boundaries and content/link consistency.

Public documents: home, privacy, support, terms, changelog, guides hub and two practical guides. `.md` routes are explicit rewrites to a public-only Markdown handler. HTML stays the default. Markdown has canonical HTML links and `noindex`; it is excluded from the sitemap. The registry produces `llms.txt` and `llms-full.txt`. There is no private-page export, Google login or customer database. Website-only aggregate Vercel Analytics excludes private routes and checkout returns; the Mac app has no analytics SDK. `/purchase-complete` is a noindex, generic checkout-return page: URL parameters never establish payment or licensing state.

## Design

The homepage uses a centred product promise over a wide MacBook desktop. Kopy’s shelf follows the native SwiftUI layout, dimensions and theme tokens: its full header, search, kind filters, pinned/recent groups, file stacks, previews and menus are represented with sample history. Visitors can search, filter, pin, preview, edit snippets, delete and undo, or drag sample files between Finder, Kopy and Mail. The shelf opens on the edge and retracts on pointer exit. A finite guided tour supports pause, resume, manual steps, replay and reduced motion.

The browser preview never reads the system clipboard or local files, sends a message, uploads an attachment, or persists sample data. Open full demo provides a larger modal desktop, including a readable native-style shelf on phones. Real screenshots of the Mac app remain below the interactive scene. No third-party demo service or UI runtime was added.

The reference composition comes from Cove’s full desktop and product panels, plus Aceternity’s MacBook and container presentations. Product styling comes from Kopy’s own ShelfTheme, ShelfView and ClipCard source, rather than a generic card kit. Porcelain #fbfcfe, graphite #24282f and coral #a84632 remain the website’s palette; the desktop has original vector wallpaper and sample artwork.

Mobile navigation uses the browser's automatic popover for Escape/outside-click dismissal and closes on selection. Comparison copy has one source in lib/home.ts and appears in both HTML and Markdown. It compares Spotlight's documented Clipboard workflow, includes Apple's source, and does not invent retention limits, reviews or performance claims.

See [design research and verification](docs/DESIGN-REFRESH.md) for the reference sites, composition decision and checks.

## Release boundaries

Store screenshots show Store behaviour. The Store build uses manual Command-V; optional automatic paste belongs to the direct build. File/image cards support drag-out; text uses copy/paste. macOS Tahoe 26 and later includes Spotlight clipboard history, so the guide describes that built-in option and explains Kopy’s different edge-shelf workflow.

The purchase/licence terms and offline allowance remain proposed until final release review. Keep website facts aligned with the signed app, Dodo product settings and privacy policy. The parent launch-preparation notes track external setup and unverified release gates.
