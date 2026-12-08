# Kopy keyword research and existing-page decisions — 9 December 2026

Owner: Karthik. Scope: improve existing public pages without waiting for owned query data. No new routes, advertising, paid-service purchases, tracked keyword lists, outreach or recurring jobs. Checkout stays test-only; signed public download remains pending.

## Evidence and market

Research market: United States, English, desktop. This is a starting hypothesis, not evidence that all future customers are American. OpenSEO supplied keyword discovery, metrics and Google result samples on 9 December (India time). Three discovery seeds returned 336 raw rows including duplicates and irrelevant terms. A focused metrics request returned 16 of 22 terms; missing values remain unknown. Latest monthly trend entries were October 2026. Volumes below are the provider's estimated average monthly searches, not December searches, Kopy impressions, clicks, customers or revenue. Difficulty is the provider's 0–100 estimate, not a ranking forecast. Close variants can share estimates; do not add them into a traffic forecast.

The existing GumCLI reads succeeded with no query rows. The Nov 8–Dec 5 finalized baseline precedes domain setup; the subsequent unfiltered Dec 6–8 fresh/final checks were also successfully empty. This cannot diagnose a traffic decline or identify a winning query. Indexing of the homepage and file guide was verified on Dec 8; the remaining URLs were not universally inspected. Raw keyword results, metrics, Google samples and before-version HTML are retained privately in `Kopy-SEO/2026-12-09/keyword-research` outside Git. An OpenSEO project/report holds the research separately from the existing operator GumCLI connection.

## Keyword-to-page map

| Search phrase | Est. searches/month | Difficulty | Actual task / existing destination | Decision |
| --- | ---: | ---: | --- | --- |
| clipboard manager mac | 1,300 | 38 | Evaluate a Mac utility; `/` | Primary product category in title and intro; demonstrate shelf, snippets, local storage and Undo. |
| clipboard history mac | 2,900 | 15 | Find earlier copies; `/guides/clipboard-history-on-mac` | Answer the built-in option first, then explain Kopy and version/capture limits. |
| how to see clipboard history mac | 480 | 5 | Same guide, explicit instruction | Make this the guide's main question; no duplicate URL. |
| how to find clipboard on mac | 1,000 | 2 | Same guide, version-dependent | Explain Spotlight versus a single current clipboard item; avoid promising retroactive recovery. |
| clipboard history mac shortcut | 110 | 3 | Same guide, keyboard task | Give Command-Space → Command-4, then copy and paste steps. |
| clipboard history mac sequoia | 10 | unknown | Same guide, older macOS | Distinguish macOS 14/15 from Tahoe 26+. |
| file shelf mac | 10 | unknown | Stage a drag on one Mac; `/guides/move-files-between-mac-apps` | Sharpen title/answer despite small estimated volume: actual task fit beats an irrelevant larger number. |
| mac file shelf / mac drag and drop app | unknown | unknown | Same shelf task | Supporting language; no invented volume. |
| move files on mac | 480 | 0 | Often a built-in Finder task | Explain copy versus move briefly with Apple source; do not turn the shelf guide into Mac migration advice. |
| mac text snippets | 10 | unknown | Often automatic text expansion | Add a manual write/edit/pin/copy snippet section in the clipboard guide; explicitly distinguish expansion. |
| clipboard snippets mac | unknown | unknown | Same manual snippet workflow | Supporting phrasing only. |
| dropover alternative / yoink alternative | 10 each | unknown / 42 | Compare shelf products | Defer a dedicated comparison; no untested superiority or overlapping page. |
| free clipboard manager mac | 90 | 33 | Find a free utility | Do not target a free offer: Kopy has a planned paid direct release. |
| text expander mac | 480 | 11 | Replace typed abbreviations | Exclude: Kopy does not supply automatic abbreviation expansion. |

Unreturned terms such as “mac clipboard history recovery,” “mac clipboard manager without subscription,” “save text snippets mac” and “mac clipboard manager local” have unknown metrics. No second purchase was made merely to fill nulls.

## Result and customer-language observations

- Google sample for **clipboard manager mac** led with CopyClip and Maccy product listings. Product evaluation belongs on the homepage. Related questions included finding the clipboard and viewing earlier copies.
- **how to see clipboard history mac** led with Apple's instructions and a historical user question about viewing everything copied. A useful guide must answer the OS question before pitching Kopy.
- **move files between mac apps** led with Migration Assistant; **drag and drop files between windows mac** also surfaced Windows-to-Mac transfer material. These are misleading volume targets for a same-Mac shelf.
- The narrower **mac file shelf** sample surfaced Dropover, shelf discussion and related shelf products. This supports a temporary staging/handoff task.
- **mac text snippets** surfaced Raycast/TextExpander and Snippety-style expansion. Kopy's saved snippets are manual copy/paste, so automatic expansion is not a supported promise.

These are current provider samples, not a historical result-change analysis or a measured Kopy ranking. Some result URLs were opaque Google redirects; no own-position assertion was derived from missing domain fields. The web-search connector and direct source reads were separate surfaces. No newly reproduced Bing sample or complete review census is claimed.

Primary sources checked: [Apple clipboard instructions](https://support.apple.com/guide/mac-help/search-your-clipboard-history-mchl40d5b86b/mac), [Apple keyboard shortcuts](https://support.apple.com/en-us/102650), [Maccy](https://maccy.app/), [Dropover](https://dropoverapp.com/) and [Yoink](https://eternalstorms.at/yoink/mac/). The [historical copied-items question](https://www.reddit.com/r/MacOS/comments/qopvm7/how_to_view_everything_i_have_copied_and_pasted/) supplies customer language, not current OS facts. Rival pages are task/positioning references, not hands-on comparative tests.

## Fifteen-question pre-edit record

This common record applies to the homepage, clipboard guide, shelf guide and guide hub. Page-specific decisions follow it; it extends the Dec 8 shelf brief rather than superseding its historical evidence.

| Question | Dated answer / limit |
| --- | --- |
| 1. Why did results change? | No measured change or causal diagnosis. Owned query reads are successfully empty; this is a research-led prelaunch improvement. |
| 2. Did the result page change? | Current Dec 9 US/en/desktop samples saved. Comparable earlier samples absent, so historical change is unverified. |
| 3. Same intent? | Product evaluation and clipboard how-to remain. Shelf wording is narrowed to one-Mac staging; migration and abbreviation expansion are excluded. |
| 4. Better competing answers? | Apple supplies the actual built-in shortcut; Maccy names its category clearly; Dropover/Yoink show releasing a drag before navigating. Kopy can explain these tasks without copying their unsupported features. |
| 5. Missing answer? | Homepage category clarity; explicit Spotlight keys and older-copy limits; actionable snippet editing; shelf copy/move distinction. |
| 6. Outdated fact? | No newly demonstrated product regression. Old clipboard guide was incomplete about the built-in steps. macOS-specific additions use Apple sources; native snippet button labels were checked in `ClipSnippetEditor.swift`, `ClipCard.swift` and `ShelfView.swift`. |
| 7. Keep/update/remove? | Keep desktop demo, screenshots, comparison, privacy/Undo limits and tested handoffs. Update selected titles/descriptions/answers/navigation labels. Remove no page or useful section. |
| 8. Incoming references? | Existing guide hub, homepage, support/footer links, sitemap and discovery index inspected. External backlink coverage incomplete; all URLs stay stable. |
| 9. Relevant exposure/clicks? | Existing unfiltered GumCLI page/query reads returned no rows; no CTR or rank diagnosis. Vendor estimates stay separate. |
| 10. Next reader action? | Try the built-in shortcut, inspect the Kopy demo or follow a supported snippet/file workflow. Analytics previously received QA page views only; customer activation/purchases from these changes are unmeasured. |
| 11. Original data? | No public outcome dataset or comparative benchmark. Do not manufacture statistics or citation-data pages. |
| 12. Firsthand proof? | Existing native QA/manual records support capture, snippets, persistent Undo and file transfer. Today's change is website instructions, not a fresh native-app end-to-end certification. Test the website and demo; retain app release gates. |
| 13. Keep/merge/split? | Keep all current URLs. Related keyword variants share one useful answer; no new pages or redirects justified. |
| 14. Verification? | Check lint/types/tests/build, public HTTP/parity/private boundaries, actual desktop/mobile readability, demo interactions, links and live deployment. Later compare relevant GSC page/query evidence; no guaranteed growth. |
| 15. Review owner/trigger? | Karthik; next scheduled record review remains Dec 15 or earlier useful query evidence/signed release. No new recurring job. Compare page/query rows, country/device and dates; do not attribute all change to copy edits. |

## Page decisions before implementation

| URL / revision before | Decision and smallest write scope | Preserve / next action |
| --- | --- | --- |
| `/`, `18479df` | Update category title, meta description and hero intro in shared home/content records; align Open Graph title. | Preserve headline/design/demo/screenshots/comparison and release gates. Reader inspects the demo, not a promised available download. |
| `/guides/clipboard-history-on-mac`, `18479df` | Update title/description; put Spotlight shortcut first; add older-Mac, recovery, empty history and concrete manual snippet steps. | Preserve capture consent, privacy, filtering, bounded Undo and direct/Store paste distinctions. Add related shelf link. |
| `/guides/move-files-between-mac-apps`, Dec 8 brief / `18479df` | Update title/description/intro to file shelf; clarify same Mac, copy versus move, and that staging does not move/delete originals. | Preserve tested screenshot/chat example, stacks, Escape, destination limits and troubleshooting; cite Apple. |
| `/guides`, `18479df` | Update hub title/description and link descriptions to distinguish the two tasks. | Keep both URLs and avoid an overlapping generic blog post. |

Decision: update existing answers and their real links. Evidence: vendor estimates + dated current results + primary OS facts + reused product proof; owned search evidence successfully empty. Dependencies: shared HTML/Markdown/llms content, metadata, normal Next deployment. Publisher authorized by the user's Dec 9 request to research, optimize, test, commit and push. Rollback: `18479df2e33a1bb46bf259311ce04f8128139ef6`; inspect the scoped diff rather than reverting unrelated later work. State before edits: researched. Completion receipts follow after live verification.

## Delivered and verified

- Content revision: [`f84ac5a`](https://github.com/karthiknadar1204/kopy-website/commit/f84ac5a370c7db0331be0b5038b263833a2c4acb). Vercel deployment `dpl_HFR1RBwm4tggKvrQpVYqQ58LvDbF` reached **READY** with that exact Git revision. Live `kopy.live` returned the new text and metadata on all four edited pages.
- `pnpm check` passed after the final homepage-link change: lint, TypeScript, all **25 tests**, production build. [GitHub Website checks](https://github.com/karthiknadar1204/kopy-website/actions/runs/48134748341) passed for the same revision. No snapshot-wording tests or traffic claims were added.
- The **37 named HTTP checks** passed both locally and against `https://kopy.live` with `CHECK_INDEXABLE=true CHECK_CHECKOUT_MODE=test`. They cover all public HTML/Markdown/discovery responses, canonical/index policies, sitemap, private exclusions, synchronized representations and untrusted checkout returns. Public HTML remains indexable; Markdown/discovery/transaction exclusions remain intact. Test checkout still points to Dodo's test host.
- Real Chrome checks at **1470px desktop and 390px mobile** verified no horizontal document overflow on the homepage, hub and both guides. Exercised Watch demo, Try it yourself, sample search, close/reopen shelf, Reset, mobile navigation, the new homepage-to-clipboard link and guide-to-shelf link. Original app screenshot loaded when brought into view. No browser console errors were observed in the checked session.
- Rechecked the deployed homepage link and clipboard guide in Chrome; saved desktop/mobile live screenshots plus delivered HTML/metadata in the private evidence directory. This is website/demo verification, not a fresh native-app QA round, a completed Apple submission or a live payment test.
- [Private OpenSEO keyword report](https://app.openseo.so/p/2bb9c84b-3e51-4c4d-be4c-177c58965e95/reports/65343972-5b5b-463e-9748-71c63eceb536) saved with the keyword map, exact applied copy and evidence limits. New project context does not replace the existing read-only GumCLI connection. No tracker, keyword subscription or public report sharing was enabled.

State: **live-verified** for these existing-page changes; current workflow stage 22 with stage 18's research-led update released. Next action: compare useful new Search Console page/query rows at the existing **December 15** review or earlier material evidence/release change. Unknown rankings, indexing of uninspected URLs, Bing processing and customer outcomes remain unknown; this update needs no owner action to stay published. Apple setup, signed release and Dodo live approval remain separate dependencies.
