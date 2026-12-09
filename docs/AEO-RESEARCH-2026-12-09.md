# Kopy AEO research and existing-page decisions — 9 December 2026

Owner: Karthik. Authorization: research actual AI answers/citations, improve existing website pages, test, commit and push. Budget: no new paid service, live API charge or recurring collection. Payments remain test-only. This is a bounded qualitative audit, not a census of AI conversations or a native-app QA run.

## Actual observations before edits

The [v2 question registry](seo/questions.v2.json) preserves all v1 wording and adds two capability-linked questions. Planned cells were frozen before collection. Eleven answer artifacts were retained: **eight Google AI Mode temporary-thread observations** (six questions, two priority repeats) and **three ChatGPT consumer temporary Unpersonalized spot checks**. Google is English in the operator's India context, not the US keyword market. ChatGPT has no explicit country control. Model versions and original cache ages were not exposed. The two surfaces are not pooled.

The first normal signed-in Google answer was a capture pilot outside the panel; temporary mode was selected before the retained observations. ChatGPT's UI explicitly said Unpersonalized ignores memory, plugins and custom instructions. A new temporary thread was used per question. The owner's existing draft and previous personalization preference were preserved/restored. Google temporary mode said “Welcome, stranger”; deeper personalization settings remain unverified. These controls reduce contamination without establishing perfect anonymity.

| Evidence cell / question | Observed answer and sources | Kopy outcome |
| --- | --- | --- |
| Google `shelf-category` r1/r2 | Recommends Dropover, Yoink and other shelves; product links, Apple listings, vendor-owned comparisons, Reddit/video references. | No Kopy prose mention or owned citation in either captured answer. |
| Google `file-handoff-job` r1/r2 | Suggests built-in staging/copying and shelf tools; cites Notchy/NotchStar use cases, Apple, MacMost and other sources. | No Kopy mention or owned citation. |
| Google `snippet-job` r1 | Suggests Text Replacements, Notes/Stickies, then larger snippet utilities; Apple and community/tutorial sources. | No Kopy mention or owned citation. |
| Google `clipboard-choice` r1 | Leads with capture/privacy, keyboard use, plain text and reusable content; links Maccy/Paste/Raycast. No separate related-sources panel displayed. | No Kopy mention or owned citation; direct product links retained separately. |
| Google `local-replies-job` r1 | Suggests local Notes/files, Maccy/Espanso and Mail; sources include Apple discussions and third-party tutorials. | No Kopy mention or owned citation. AI advice was not adopted without checking the underlying facts. |
| Google `kopy-accuracy` r1 | Correctly identifies Kopy for macOS14+ as prelaunch, but incorrectly says no price is announced. Cites `kopy.live/guides` using its older Nov21 title/snippet and the unrelated `kopy.app` Shopify product. | Genuine Mac-product mention and owned citation; wrong/incomplete planned-price answer. The mixed sources do not prove which source caused the price error. |
| ChatGPT `shelf-category` spot1 | Shortlists Dropover/Yoink; cites MacSuite's shelf/alternatives pages, NotchStar and Gojo comparisons. | No Kopy mention or owned citation. |
| ChatGPT `snippet-job` spot1 | Recommends Notes/TextEdit and editable files. Image-source cards appeared, but no textual citation panel or text source links. | No Kopy mention; no text citation. Image references are outside the text-citation count. |
| ChatGPT `kopy-accuracy` spot1 | Cites the current Kopy homepage in three source popovers. Correctly states planned USD2.99 once, one active Mac, no account, macOS14+, not publicly downloadable and test-only checkout. | Genuine mention and owned citation; these price/status facts are correct. Its general Undo summary does not replace the site's bounded 20-action rule. |

Neutral coverage: Google has **seven answer observations across five unique neutral questions**, none naming/citing Kopy. ChatGPT has **two neutral spot observations**, neither naming Kopy. The one branded observation per surface is excluded from unaided-discovery counts. No pooled percentage, universal rank, independent-sample assumption, AI query volume, referral increase or revenue inference is made. Repeats illustrate variation; undisclosed caching prevents a claim that they are independent fresh samples.

## Capture and identity checks

- Raw full answer text, tables, visible link occurrences in DOM order and expanded source panels are retained privately under `Kopy-SEO/2026-12-09/aeo-research`. Source buttons in ChatGPT were resolved by opening their actual target pages; delayed blank-tab metadata has a linked addendum. Inline button position, source-panel order and prose recommendation order are different units.
- Two varied answers per selected configuration checked opening/ending, table/list content and exact source access before expansion. Where no text citation panel existed, that state was retained. We do not infer a live search event solely from links. A Google UI status exposed processing of found material on one repeat; unobserved retrieval/cache metadata stays unknown.
- [Identity registry v2](seo/identities.v2.json) records `kopy.app` as a namesake, not a Mac competitor. Less familiar recommended entities remain in an explicit review queue. Domain-only labels are not prose mentions. No automated brand score was used.
- The hosted OpenSEO Prompt Research endpoint rejected access on the current plan. No retry, upgrade, tracker, paid API answer or recurring schedule was enabled. Existing keyword research was reused; actual answers came from the consumer browsers.

## Sources inspected and what they support

| Exact source | Controller / format | Finding and scoped use |
| --- | --- | --- |
| [MacSuite shelf comparison](https://www.macsuite.app/best/best-file-shelf-apps-mac) and [Dropover alternatives](https://www.macsuite.app/alternatives/dropover-alternatives) | Shelf-product publisher; the main comparison discloses that it makes Notchjar. | The main page was read; the alternatives URL was resolved from the source card. Useful selection criteria, built-ins and limits; a vendor-authored comparison, not an independent endorsement. No Kopy entry observed on the checked main page. |
| [Droppy shelf article](https://getdroppy.app/blog/mac-shelf-apps-file-management) | Vendor blog by Jordy Spruit | Explains releasing a drag before navigating; the article discloses its own product. Use as task-language evidence, not proof of Kopy performance. |
| [Notchy handoff guide](https://notchy.dev/blog/move-files-between-apps-mac/) | Vendor use-case guide by Vishva Variya | Gives a complete attachment handoff and destination checks. Kopy already supports a distinct edge-shelf workflow; add our own multi-folder example without claiming Notchy's ZIP/OCR features. |
| [NotchStar comparison](https://www.notchstar.com/best/best-mac-file-shelf-apps/) | Vendor comparison | States its method is developer-page research, not hands-on testing. Keep controller and evidence quality explicit; no copied ranking/pricing table. Its exact multi-folder use-case URL was cited but unavailable to the web reader. |
| [Gojo comparison](https://trygojo.com/blog/best-file-shelf-apps-mac/) | Vendor comparison with disclosure | Helps identify shelf-versus-storage questions; current entries are not independent reviews. |
| [Apple local Notes](https://support.apple.com/en-ae/guide/notes/not85d6f7b58/mac) and [Text Replacements](https://support.apple.com/guide/mac-help/replace-text-punctuation-documents-mac-mh35735/mac) | Primary OS documentation | Source for the local Notes account and typed-substitution alternative. First-party excerpts were read and both actual links then loaded in Chrome with the correct document titles; the web reader was inconsistent. No macOS settings were changed. |
| [Kopy Shopify product](https://www.kopy.app/) | Unrelated product website | Confirms the name collision. Do not import its subscription, features or users into our Mac product's facts. |

The cited Historr comparison and NotchStar's exact multi-folder article could not be read with the web reader, so their detailed content/editorial eligibility remains unverified. No source's appearance establishes why the engine chose it. Independent tutorial/community links are useful references, but not automatically suitable places to request a commercial listing.

## Fifteen-question pre-edit decision

This extends the [Dec9 keyword brief](SEO-KEYWORDS-2026-12-09.md#fifteen-question-pre-edit-record) for the same four URLs. All URLs, demo interactions, original app screenshots, privacy/Undo limits and release gates remain.

| Question | Evidence / decision |
| --- | --- |
| 1. Measured change/cause? | No trend established. There is one wrong Google branded price answer and one correct ChatGPT answer; underlying cause unknown. |
| 2. Result change? | Current raw AI answers saved; earlier Dec8 AI Overview spot checks use another surface and are not a matched baseline. |
| 3. Task/intent? | Same actual tasks: assess a Mac utility, collect attachments, reuse editable replies. No new category or unsupported capability. |
| 4. Better existing answers? | Cited vendor guides explain the handoff and decision criteria; Apple explains built-ins. Inspecting them justifies specific instructions, not copying a roundup. |
| 5. Missing? | Explicit multi-folder sequence, built-in manual/local reply alternatives, consistent product identity and planned price near guide readers. |
| 6. Outdated fact? | Google's cited guides snippet has the older Nov21 title; current site is newer. Our published planned price is already USD2.99, so clarify its exposure rather than invent a new offer. |
| 7. Keep/update/remove? | Keep useful content and design; update selected factual summaries and steps. Remove no URL or useful section. |
| 8. Incoming references? | Existing navigation, guide cross-links, sitemap and required formats stay stable. External reference coverage is incomplete. |
| 9. Exposure/clicks? | Owned Search Console remains successfully empty in the prior bounded read. AI answers, vendor keyword estimates and actual visits are separate. |
| 10. Next reader action? | Use a built-in option, follow our tested app steps or inspect the working demo. Public download/live payment still deferred. Customer outcomes unmeasured. |
| 11. Original data? | Small internal answer observations, not a public benchmark/dataset or market claim. No statistics page justified. |
| 12. Firsthand proof? | Reuse existing app QA and verify actual snippet/capture/privacy code labels. Today's tests target the website and demo, not fresh Store approval. |
| 13. URLs? | Keep homepage, hub and both guides. Add useful sections without creating overlapping answer pages. |
| 14. Acceptance? | Verify wording against actual product/Apple facts, shared HTML/Markdown, schema consistency, lint/types/tests/build, desktop/mobile, production checks and normal deployment. AI retests need matching metadata and must not imply instant recrawl. |
| 15. Owner/trigger? | Karthik; existing Dec15 review, earlier material source/index change or release. No new recurring collection. |

## Selected work and alternatives

1. **Clarify identity and the announced planned price** on the homepage, guide hub and guide availability paragraphs. Reuse one factual source. Keep planned USD2.99 once / one active Mac / no public signed installer / test-only checkout explicit. Align normal SoftwareApplication identity with visible maker facts; no live Offer or invented review schema.
2. **Finish the file handoff answer** in the existing shelf guide: collect harmless files from two folders, release each drag, optionally stack, switch to the receiving app and confirm its attachment previews. Explain that a screen notch and cloud file-sharing are not prerequisites/features of this edge shelf.
3. **Explain manual and local snippet alternatives** in the existing clipboard guide: Notes/TextEdit or typed Text Replacements for appropriate simpler jobs, local Notes setup, then Kopy's real write/edit/copy workflow and privacy limits. Keep automatic expansion, iPhone sync and app-exclusion lists outside Kopy's claims.

Other candidates: a new “best apps” roundup is deferred (no equal hands-on comparison/new task); a cloud-sharing page is rejected (unsupported); broad crawler-rule changes are unnecessary unless an actual access barrier is found; copying third-party price tables is rejected (stale/market-dependent facts); requesting rival-owned listings is a proposal for after release, not outreach authority. Existing distribution drafts remain unsent.

Before revision: `a55868c31271b78390e9d8311fd07081ea17a3d8`; raw baseline frozen before code. State at this decision: researched. Implementation and final live/test receipts follow.

## Local implementation and verification

- `lib/site.ts` is the shared source for product identity, maker/minimum macOS and availability. The hero now labels the planned USD2.99 price explicitly; an actual FAQ explains the Mac product. The guides hub and guide introductions reuse the factual release summary. SoftwareApplication identity/creator matches visible text; no live Offer was added.
- Existing file guide now includes the multi-folder attachment sequence and notch/account/sharing limits. Existing clipboard guide explains appropriate built-ins, local Notes and manual snippets. The full desktop demo, screenshots, URLs, privacy and bounded Undo rules are preserved.
- `pnpm check`: lint, TypeScript, **25 tests** and production build passed. The local HTTP runner passed **37 named checks**, including synchronized Markdown/discovery files, canonical/index policies, private boundaries and test-only checkout.
- Chrome checked the homepage, hub and guides at desktop/mobile widths, including the new facts/sections, identity FAQ, demo tour/search/close/reopen/reset and mobile navigation. Both Apple source links loaded correctly. No browser console errors were observed. Screenshots are private in the audit evidence directory; temporary responsive-test tabs were closed.
- All **11 planned cells** join to retained raw artifacts. Raw, exact prompt, identity-registry and annotation-spec hashes are bound to the manual labels; citation addenda have separate bindings. Unique-cell and changed-artifact checks passed. The first capture helper also retained some hidden heading metadata; only its rendered text and visible links were used, and no score depended on those headings.
- Live robots read: wildcard allows public pages and disallows `/api/`; no AI-specific retrieval block was observed. Existing production index controls are checked again after deployment. No training-crawler rule was changed.

## Qualified references and unsent preparation

The cited comparison publishers MacSuite/NotchStar/Gojo own competing products. A factual Kopy entry is a possible future editorial request, not an independent-review claim or an authorized message. Prepare the source card now: Kopy for Mac by Karthik Nadar; macOS14+; edge shelf; editable manual snippets; local encrypted history; no cloud file-sharing; announced planned USD2.99 once for one active Mac; signed installer/live sales pending. After release, verify each page's current submission/contact rules, disclose authorship and supply the working release/demo URL before seeking inclusion. Contact eligibility and editorial acceptance remain unverified; nothing was sent.

MacMost's independent tutorials and the Apple docs support useful built-in instructions. They are not automatically commercial listing prospects. The old Reddit snippet thread supplies customer-language context; no new promotional reply or assumed permission to post follows. Historr's unread comparison and unknown minor product identities stay in the evidence queue.

Local checkpoint before deployment: changes checked, awaiting normal commit/deployment and production verification. AI answer refreshes are external: no instant citation/recrawl or causal improvement is promised. The existing **December15** review (or earlier material source/index/release change) is the next comparable observation trigger; no new recurring job.

## Live delivery and honest follow-up

- Code/research commit [`60c9483`](https://github.com/karthiknadar1204/kopy-website/commit/60c9483dd87c97b6115e38eac816e140bdc5d472) deployed through Vercel `dpl_F41kXQySjq5JVv7Zhg2F4ArAwaCC`, **READY** with the exact revision. [GitHub CI](https://github.com/karthiknadar1204/kopy-website/actions/runs/48159696819) passed.
- All **37 production HTTP checks** passed on `https://kopy.live` with public indexing enabled and checkout expected in test mode. An additional four-page read verified current identity/price/handoff/snippet text and saved delivered HTML hashes. Live Chrome confirmed the maker/schema, announced planned price, guide facts and handoff section; desktop width1470 and mobile width390 had no document overflow in checked pages. The final production tab returned to normal desktop width1470; responsive test tabs were closed. Browser control was subsequently interrupted by another extension; no owner step is needed for the completed release checks.
- One **separately declared post-deployment Google branded diagnostic** used the same exact question and temporary-thread method. It switched to Shopify/other Kopy products and incorrectly claimed kopy.live lacked an active website. This is a wrong-subject answer, not a genuine mention/recommendation of our Mac product. Its source links had no owned citation. Preserve it as a failed accuracy observation, outside the original eleven-cell baseline; unknown cache age prevents a fresh matched or causal improvement claim. No repeated queries were made to obtain a favorable answer.
- Two bounded read-only GumCLI inspections then confirmed both `https://kopy.live/` and `/guides` **Submitted and indexed**, `ALLOWED`, `INDEXING_ALLOWED`, successful fetch and matching Google/user canonicals. Google's stored last-crawl timestamps were **2026-12-08 17:09:18 UTC** (home) and **18:07:05 UTC** (hub), before the content updates. This verifies stored indexing, not that the AI answer used a particular crawl or why it selected a namesake. No indexing request/resubmission or OAuth change was made.
- The announced planned price and live site facts are clearer, but **Google's correct recognition of the Mac product is still unresolved**. ChatGPT's original branded answer was correct; no universal visibility or traffic gain is asserted. Keep the existing Dec15 review or earlier material crawl/source/release trigger. Reuse unchanged prompt versions and capture settings, retain source freshness and namesake labels, and inspect the cited pages before selecting another action.

Current state: **stage22 handoff; this bounded AEO research/content cycle is delivered and live-verified**. The continuing AI-recognition outcome, signed public app release, Apple setup and Dodo live approval remain distinct dependencies. The required root `llms.txt`/public Markdown remain synchronized; their presence is not an engine-recognition claim. No outreach, paid AEO service, tracker or new recurring schedule was enabled.

[Private OpenSEO audit](https://app.openseo.so/p/2bb9c84b-3e51-4c4d-be4c-177c58965e95/reports/16c342fd-22eb-41a5-98e2-766b1acb20d2) contains the selected moves, source-host observations and collection limits. The report was saved privately, without enabling public sharing.

The later [everyday-question continuation](SEO-EVERYDAY-QUESTIONS-2026-12-09.md) preserves a separate v3 panel and four new exact-prompt ChatGPT answers. Its four initially unmeasured Google cells are now **completed** in a bounded consumer AI Mode temporary-thread retry: **0/4 genuine Kopy mentions, 0/4 owned citations and 0/4 Kopy recommendations**, including no owned URL in the expanded source panels. It also records direct links to existing task answers, current desktop/mobile/live checks, Google's two subsequent recrawl acknowledgements and an unsent reference pack. These are not matched retests or outcomes of the earlier eleven-answer baseline. The same private OpenSEO report is updated in place so this work does not create a duplicate audit.
