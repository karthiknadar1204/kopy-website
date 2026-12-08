# Search research and page briefs

The [December 9 AEO audit](AEO-RESEARCH-2026-12-09.md) adds actual Google AI Mode and ChatGPT consumer answers, exact source checks and existing-page improvements. It uses [question registry v2](seo/questions.v2.json) and keeps the earlier AI Overview observations below as a separate historical surface.

Original research 2026-11-21; qualitative recheck 2026-12-08. Audience: English-speaking Mac users moving text and files between apps. The original pass had no volume estimates. The [December 9 keyword research and page decisions](SEO-KEYWORDS-2026-12-09.md) now supplies dated US English provider estimates, result checks and the current map for the existing homepage and guides. These estimates are separate from Kopy’s still-empty owned query reports. No advertising or new paid-service purchase was made. The [Dec 8 page brief](SEO-PAGE-BRIEF-2026-12-08.md) preserves the earlier shelf decision; current access and commands are in [SEO operations](SEO-OPERATIONS.md).

## Observed results

Searches examined: “Mac clipboard history view previously copied text”, “Mac temporary file shelf drag files between windows”, and Apple's clipboard documentation. Results contain product pages, instructional guides, and forum questions. This is a qualitative web-search sample, not a measured Google rank or demand forecast.

- Apple documents clipboard history in macOS Tahoe and later: https://support.apple.com/en-us/102553 and https://support.apple.com/guide/mac-help/search-your-clipboard-history-mchl40d5b86b/mac . Do not claim all Macs retain only one clipboard item. Explain version differences and the limits of recovering content that was never captured.
- A real user question asks how to view previously copied content: https://www.reddit.com/r/MacOS/comments/qopvm7/how_to_view_everything_i_have_copied_and_pasted/ . Treat replies as user experience, not authoritative OS documentation.
- Maccy's product page emphasizes lightweight local clipboard history: https://maccy.app/ . Kopy's page should demonstrate its edge shelf, files, stacks, editable snippets and persistent Undo rather than promise superiority or speed without a comparison.
- Yoink's product page demonstrates a temporary drag-and-drop shelf: https://eternalstorms.at/yoink/mac/ . A practical file-transfer guide matches this task; Kopy must explain originals versus retained promised attachments and the difference between text paste and file dragging.

## Homepage brief

Buyer/task: a Mac user repeatedly switching windows to reuse text, screenshots and files. Intent: evaluate an edge clipboard/file shelf. Main answer: what Kopy does, what stays local, how activation works, supported macOS, and release availability. Evidence: actual fixture screenshots from the app and documented workflows. Next action now: inspect the app and test checkout. Public download and live purchasing wait for a signed distributable build. No baseline exists for this new website.

## Clipboard guide brief

Question: how to find previously copied text on a Mac. Explain Apple's current built-in option with its source, then Kopy's capture/search/pin/snippet workflow. State that Kopy cannot recover copies made before capture was enabled. Link to the product and support pages. Do not duplicate the guide for every keyword variation.

## File shelf guide brief

Question: how to move files between windows without holding a drag throughout navigation. Explain Finder drop, shelf reopening, stack grouping and drag-out with fixture files. Describe copy semantics, original-file availability and deactivation-independent local history. Link to product/support and cite the source for OS-specific instructions.

## ScrollLaunch prompt assessments

Both live prompt documents were fetched and read before implementation.

1. AI-readable site: implement a typed public-content allowlist shared by HTML and Markdown. Cover home, legal/support/changelog and guides; exclude checkout-result state, private APIs, drafts and secrets. Keep Markdown noindex and out of the HTML sitemap. Keep ordinary requests HTML. If content negotiation is omitted, record it as a scoped omission rather than claiming full prompt parity. AI discovery files are compatibility aids, not guaranteed ranking improvements. No training-crawler permission changes are authorized or required.
2. AI citation data pages: no public dataset of independently measured user outcomes, competitor benchmarks or sufficient aggregate product usage exists. Skip statistics/research pages and dataset markup. Never use test payment records, private licence data or fixture counts as market statistics. Publish useful factual product/support content instead. Reassess only when a real, publishable study exists.

## Current discovery and measurement

The owner selected kopy.live and on Dec 8 authorized public indexing while checkout remains test-only. Google domain ownership is now verified. The sitemap processed eight public pages; stored inspections later confirmed the homepage and file guide indexed. The other six URLs were not individually inspected. GumCLI 2.3.3 reads sc-domain:kopy.live through the renewed existing `magnify-seo` read-only profile; do not use the unconfigured `seo` profile. Comparable finalized baseline reports succeeded with no rows. Those windows end Dec 5, before the domain setup, so they are not evidence of an established site's traffic loss.

Bing was verified manually through CNAME, without granting access to Google Search Console. Its sitemap submission is processing. Its free Keyword Research view for `mac file shelf` (All markets/languages/devices, 3M) returned insufficient trend data and no related-keyword rows, alongside a result-URL list. That does not establish zero market demand or Google search volume. Bing AI Performance is available but its current sample has no query rows.

Two Google AI Overview prose spot checks used the frozen question registry, English/India, signed in with pws=0. Neither captured answer named Kopy. Some inline Related results sources were not fully captured, account memory settings/cache age are unknown, and expansion stopped at the smoke test. These are limited observations, not a complete repeated panel, a ChatGPT audit, a US sample or a visibility percentage. Raw excerpts and evidence-bound annotations remain private. See [the registry](seo/questions.v1.json) and [annotation rules](seo/annotation-spec.v1.md).
