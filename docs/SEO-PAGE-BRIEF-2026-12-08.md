# File shelf guide: pre-edit decision

Task `file-shelf-guide-2026-12-08`. Owner: Kopy maintainer. Before revision: `4ab14ca`.
URL: https://kopy.live/guides/move-files-between-mac-apps

## Evidence and decision

1. **Measured change:** no measured decline. The read-only Search Console report succeeded with no rows for Nov 8–Dec 5 versus Oct 11–Nov 7, 2026. These windows predate the domain's Dec 6 setup. All three stored inspections, including this guide, say “URL is unknown to Google.” No ranking or traffic cause is inferred.
2. **Results-page change:** unknown; no earlier comparable capture. On Dec 8, Google and Bing showed product shelves, task guides, community discussions and videos for `mac temporary file shelf drag files between windows`. Google used English/US parameters with personalization off, but the operator was signed in and physically in India. Bing was signed out with US/English parameters. Neither is a representative US ranking survey.
3. **Intent:** same existing job: put files down, switch windows, then attach or move them. Keep this URL.
4. **Useful competing explanations:** [Dropover](https://dropoverapp.com/) demonstrates collecting and dragging content; [Yoink](https://eternalstorms.at/yoink/mac/) explains freeing a held drag while navigating. These are documented competitor capabilities, not a new comparative hands-on test. Our answer needs a concrete input, destination and recovery steps.
5. **Missing answer:** a Finder-to-chat example, the built-in copy/paste alternative, and what to do when the shelf, target, text or original file behaves differently from expectation.
6. **Outdated facts:** article templates show a hard-coded Nov 21 update date even for newer content. Use each document's material-change date. The current public `noindex` was deliberate; the owner now authorizes indexing public pages while checkout remains test-only.
7. **Keep/update/remove:** keep the four transfer steps, stacks, reference/storage limitations and Undo boundary. Add the example, alternatives and troubleshooting. Remove no useful content. Do not change the desktop demo or screenshots.
8. **Incoming references:** homepage, guide hub and support link here. Existing external backlinks are unknown; no paid census was purchased. No route removal or redirect is proposed.
9. **Observed query cohort:** successful empty, Web/final, all countries/devices. Totals, page, query and page-query views were saved privately. Candidate vocabulary below is qualitative, not measured volume.
10. **Reader continuation:** try the existing interactive demo or read support; the signed installer is not available. Test checkout is not a sale, download or activation. Native purchase/activation proof is recorded separately in `PAYMENT-VERIFICATION-2026-12-08.md`.
11. **Original data:** no eligible public market dataset. Do not turn private test purchases, fixtures or app tests into market statistics.
12. **Firsthand evidence:** existing Kopy transfer tests and the owner's manual tests cover Finder drops, Escape cancellation, app switching, file/image drag and saved-text copy/paste. Native proof is in the app repository's QA records. New guide instructions will be checked against those records and the current implementation; this SEO pass does not claim another full native QA run.
13. **URL decision:** improve the existing guide; no new overlapping file-shelf landing page, merge or split. The clipboard guide remains a distinct task.
14. **Acceptance:** all eight public HTML pages indexable on production; transaction pages and alternate Markdown noindex; preview defaults remain noindex. Verify content parity, canonical sitemap, private 404s, desktop/mobile, test-only checkout, live deployment and sitemap submission. Indexing and later clicks remain separate outcomes.
15. **Review:** Kopy maintainer, first operational check after deployment; next search review Dec 15, 2026, or when Google first reports indexed URLs/query rows. Compare like-for-like finalized cohorts once enough post-release data exists. No claim of ranking causation.

## Keyword map

All volumes and keyword difficulty are **unknown**. Wording is a researched candidate unless identified as an observed question; no Keyword Planner/paid estimates are connected.

| Need / candidates | Existing destination | Evidence / decision |
| --- | --- | --- |
| Mac file shelf; temporary file shelf Mac; drag and drop shelf Mac | File guide; homepage product explanation | Current Google/Bing result mix and official Dropover/Yoink pages; primary selected opportunity. |
| Move files between Mac apps/windows; collect files before attaching; drag screenshots into chat | File guide | Same task; Kopy support history includes text/file confusion. Explain accepted target types and copy/paste alternative. |
| Dropover alternative; Yoink alternative | Research backlog | Observed Google related searches; inspect actual switching criteria before creating a comparison. No new page now. |
| Clipboard history Mac; where are previous copied items; Spotlight clipboard history | Clipboard guide | [Apple's current guide](https://support.apple.com/guide/mac-help/search-your-clipboard-history-mchl40d5b86b/mac); [community question](https://www.reddit.com/r/MacOS/comments/qopvm7/how_to_view_everything_i_have_copied_and_pasted/). Give the built-in option accurately; don't promise recovery of uncaptured items. |
| Edit saved text snippets Mac; reusable snippets Mac | Clipboard guide section, later research | [Developer post and reader replies](https://www.reddit.com/r/macapps/comments/1wdav0k/os_i_added_inline_editing_to_my_macos_clipboard/) and current Google results. Promotional origin is recorded; not independent proof of market size. |
| Undo deleted clipboard history; clipboard history after restart | Clipboard guide/support | Actual Kopy questions/tests; retention is bounded to 20 manual recovery actions. Demand volume unknown. |
| Kopy Mac; kopy.live | Homepage | Branded lookup dictionary. “Kopy” alone can be a namesake or common-word spelling; review context. |

## Scope and rollback

Eight public HTML routes: `/`, `/privacy`, `/support`, `/terms`, `/changelog`, `/guides`, and the two guide URLs. Keep their matching `.md` representations, `llms.txt`, `llms-full.txt` and `ai.txt` synchronized through the existing registry. `/buy` and `/purchase-complete` remain excluded from sitemap/Markdown and noindex. `/api/`, admin, account, licence and secret paths remain outside the public registry.

Change scope: `lib/content.ts`, `components/document.tsx`, `next.config.ts`, the public check script/workflow, and SEO records. Set only the production `SITE_INDEXABLE=true`; keep preview false. Roll back the code through Git and production indexing via `SITE_INDEXABLE=false` if a real release defect warrants it. Do not remove useful public URLs in response to a no-data baseline.
