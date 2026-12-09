# Kopy app-selection and citation investigation — December 9, 2026

Kopy is retrievable by Google, but the sampled open-ended AI answers still choose other sources. Indexing, a source citation and a product recommendation are separate outcomes. This record extends the everyday-question investigation without changing its question wording or counting branded retrieval as discovery.

## What changed in the diagnosis

- Stored Search Console inspections now report **Submitted and indexed** for the homepage, guide hub, clipboard guide, replies guide and file guide. All five have successful fetches, allowed indexing and matching canonicals. The clipboard guide’s earlier exclusion is resolved. The stored crawl dates precede the latest native-proof release; this does not prove that Google has fetched those new screenshots.
- Final Search Analytics for December 1–6 returned no query rows. The separate incomplete December 1–9 aggregate returned zero impressions and clicks. Neither response establishes a ranking of zero or a broken keyword search: Search Console reports this property’s observed exposure.
- Ordinary and selected crawler-user-agent HTTP fetches returned public HTML successfully. Robots allows public pages and excludes `/api/`. A simulated user agent is not proof of an actual crawler visit from a verified provider IP. No training permissions or firewall protection were changed.
- We added a distinct app-selection panel, frozen before collection: two category questions, one combined-workflow job and one Dropover comparison. Before the intervention, Google consumer AI Mode and ChatGPT consumer each returned four complete answers with no Kopy mention, owned citation or recommendation. Unaided questions are **0/3 per surface**; the rival-named comparison is **0/1 per surface**, outside unaided discovery. The earlier four everyday jobs remain a separate series.

## What the cited pages do

We followed the actual answer citations, rather than guessing competitors’ URLs. These examples are source formats observed in this small panel, not evidence of a universal ranking formula:

| Actual cited source | Relevant difference from Kopy’s existing task guides |
| --- | --- |
| [NotchDesk’s clipboard comparison](https://notchdesk.com/blog/best-clipboard-managers-for-mac) | Direct selection answer, criteria, named alternatives, checked date, sources and maker disclosure. Its December 7 article was cited, but the sampled answer recommended other products; source citation did not mean endorsement of the publisher’s app. |
| [MacSuite’s file-shelf comparison](https://www.macsuite.app/best/best-file-shelf-apps-mac) | Explains built-in options first, distinguishes how shelves open and handle files, and states that it makes one of the listed apps. This is vendor-authored, not an independent review. |
| [Apps.Deals’ Dropover alternatives](https://blog.apps.deals/dropover-alternatives-mac) | Starts with who should choose each alternative and compares the file-transfer workflow. |
| [Historr’s official alternative page](https://historr.com/dropover-alternative) | Clearly explains the combined history/shelf job and provides a current download. It is the competing maker’s claim, not a hands-on verification by us. |

Kopy already has useful how-to pages and real native proof. The missing intent was **choosing a type of app and comparing available options**. Kopy’s lack of a public signed installer is also a material buyer-fit limit: someone asking what to try today can reasonably receive a released alternative.

## Reference repository review

Reviewed all 16 text files at [self-driving-seo d6e0cb4](https://github.com/karthiknadar1204/self-driving-seo/tree/d6e0cb4580a8b6cca5810a7416a24442ace42813), including its full skill, references, two automation templates, helpers and fixtures. Ran its 11 unit tests successfully after source inspection; did not install or schedule its automations.

The useful method is to connect category/comparison, task, external-source and existing-ranking work to observed results, change one justified page, then watch comparable evidence. The reported eightfold non-brand click increase is the owner’s four-week case claim, not independently supplied production evidence or an instant-citation method.

The helper does not implement the external/AI track in its weekly scoreboard. A missing row-level count can silently become zero, and the watcher accepts a present canonical without checking its destination. These were reproduced locally. We retained Kopy’s stricter existing HTTP/canonical checks and explicit missing-data handling instead of substituting those helpers.

## Research and pitfalls

- [Google’s AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) says ordinary search eligibility, useful original content and supporting evidence matter. Eligibility is not a serving guarantee. We retained normal HTML, synchronized Markdown and `llms.txt`; none is presented as a citation switch.
- [OpenAI’s crawler documentation](https://developers.openai.com/api/docs/bots) separates search discovery from training. The site’s public pages are allowed; actual verified OAI crawler acquisition remains unknown. No paid provider or new credential was needed.
- [Semrush’s speed experiment](https://www.semrush.com/blog/how-fast-do-ai-search-platforms-cite-new-content/) published 81 articles on an established high-authority blog. Rapid inclusion in that selected experiment is not evidence that a newly indexed product will behave the same way. Its ChatGPT count/percentage wording is inconsistent, so we do not reuse the headline percentage.
- [AI Visibility Census’s new-domain experiment](https://aivisibilitycensus.com/new-article-ai-citations-first-14-days/) distinguishes questions containing a planted marker from broader questions. Its broad-question checks remained negative. We did not put a marker or Kopy hint into our discovery questions.
- [Ahrefs’ self-promotional comparison experiment](https://ahrefs.com/blog/self-promotional-content-ai-seo-experiment/) found uneven behavior between engines; a cited comparison could recommend a rival. It supports testing source inclusion separately from product recommendation, not claiming every “best apps” article works.
- [Ahrefs’ schema experiment](https://ahrefs.com/blog/schema-ai-citations/) provides no basis for treating extra schema as a citation cure. No FAQ/review/rating markup or invented benchmark was added.

## Page brief and delivered change

The pre-edit decision was to add one selection guide and keep the existing recovery, snippets and file-transfer how-tos intact.

- **URL:** `/guides/clipboard-manager-vs-file-shelf-mac`.
- **Intent:** choose history, snippets, a file shelf or a combined utility; assess real purchase/install fit.
- **Basis:** actual category and comparison answers cite selection pages; current official Apple, Maccy, Raycast, Dropover, Unclutter and Historr pages checked before drafting.
- **New value:** a task-first decision table, seven-option comparison, combined-tool explanation, maker disclosure, dated official source links, native snippet/file screenshots and a practical disposable-content evaluation routine.
- **Limits:** competitors were researched through their documentation, not benchmarked by us. Kopy remains prelaunch, has no sync or text-expansion engine, and distinguishes text paste from file dragging. Checkout stays test-only. Release-sensitive wording follows the existing live-sales gate.
- **Incoming paths:** homepage task links and the guide hub. The shared registry supplies the sitemap, public Markdown and discovery files without a second content copy. No near-duplicate keyword pages or existing URL changes.
- **Acceptance:** readable desktop/mobile layouts; correct images and links; canonical/index controls; HTML/Markdown parity; private exclusions; full test suite; production deployment and live HTTP verification. Indexing/citations are subsequent observations, not acceptance proxies.

## Measurement and remaining work

The private evidence archive is `Kopy-SEO/2026-12-09/deep-citation-investigation-01` under the local Codex documents directory. It retains the immutable panel/manifest, actual answers and ordered links, expanded ChatGPT citation URLs, source snapshot, Search Console responses, helper checks and responsive evidence. Collection uses temporary Google AI Mode and ChatGPT Free temporary Unpersonalized sessions in English from India. Actual model versions and cache ages are undisclosed; links alone do not prove ChatGPT invoked search.

One matched post-release round was declared before collection and completed, rather than repeating negative answers until one turned positive. Any branded retrieval diagnostic remains outside the unaided denominator. An immediate follow-up cannot establish the effect of the change.

The new-guide crawl/index dependency is resolved by the receipt below. A signed public app release and credible third-party use or review remain material product/distribution work. Reviewer materials are already prepared; no outreach was sent, paid placement purchased or recurring job enabled in this investigation.

## Delivery and discovery receipts

The comparison guide was released in `fe6091a`. The 27 tests, TypeScript, lint, production build and GitHub CI passed. All 52 production HTTP checks passed, including ten public documents and their Markdown representations, sitemap inventory, eight screenshot assets, internal answer links, canonical/index policy and test-only checkout. Desktop 1470px and phone 390px showed no horizontal overflow; the native proof images loaded and remained readable.

Google’s stored inspection initially reported the new URL as unknown, as expected for a just-published page. One normal Search Console request completed its live eligibility check and returned **Indexing requested / added to a priority crawl queue**. This is not an indexed result or a citation. No unchanged guide was repeatedly resubmitted.

Selected the workflow’s optional [IndexNow recipe](https://www.indexnow.org/documentation) after checking [Bing’s current free protocol](https://www.bing.com/indexnow). This Next.js site has no existing CMS/CDN notification integration. The root UTF-8 ownership file was deployed in `1284dfa` and returned HTTP 200 with the exact expected plain-text content. One batch notified the changed homepage, guide hub and new comparison guide. The endpoint returned **202: received, key validation pending**. This is not an index/citation result; no repeated submission was made. This host-bound proof is not a Bing account password. Keep it served while submissions use it. No recurring notifier, new paid provider or Google Indexing API is configured. The actual request and response are retained privately.

A later bounded GumCLI inspection now reports the comparison guide **Submitted and indexed / PASS**, successful mobile fetch, indexing allowed and matching user/Google canonical. Stored crawl time: `2026-12-09T08:51:57Z`. All four current guides, the hub and homepage therefore have positive stored inspection receipts. This is six inspected URLs, not a census of all ten public pages or proof every latest edit has been fetched.

Both planned matched rounds completed: Google AI Mode and ChatGPT default each produced four valid answers per round, with **zero Kopy mentions, owned citations and recommendations**. There are six matched unaided question/surface pairs and two rival-named pairs, all stable negatives. These are spot checks, not market share. The first follow-up pair was acquired before the stored new-guide crawl; later answer acquisition times are after it, but answer-generation start, cache acquisition and whether they retrieved the new page are not established. Indexing alone therefore cannot be presented as a successful citation result.

An additional explicit-Search ChatGPT configuration and a real-user recovery question are recorded separately. A Chrome parking interruption left partial source resolution and an unfinished answer; neither is converted to a zero. Saved raw answers remain untouched. The owner restored Chrome and remaining checks resumed in fresh HTTPS sessions; old parked extension pages were not manipulated.

After the matched broad panel, the existing clipboard guide received a direct `restore-deleted-history` heading around its already verified persistent-Undo instructions, linked from the comparison guide. This does not add another overlapping recovery article. The recovery question is grounded in an earlier user request, not a branded or unique-price hint. Another searched answer cited FlowShelf’s actual GitHub README and releases; Kopy’s native README was clarified with its canonical site, existing history/snippets/Undo capabilities and truthful prelaunch gates. These are first-party references, not new independent reviews.

## Final bounded answer checks

| Series | Collected evidence | Observed Kopy result |
| --- | --- | --- |
| Matched broad/default panel | Four questions × two consumer surfaces × two rounds = 16 valid answers. Three unaided questions and one rival-named question per surface/round. | No owned mention, text citation or recommendation in either round. Keep the six unaided matched pairs separate from the two rival-named pairs. |
| ChatGPT with Web search explicitly requested | Four complete answers. The visible Search hint was selected after text entry, so filling the composer did not erase it. Separate actual tool execution/model/cache metadata are not exposed. | No prose mention or recommendation in all four. No owned citation in the three fully resolved source sets; the interrupted combined-workflow answer has incomplete exact citation URLs and is **uncodable** for this citation total, not a confirmed negative. |
| Real-user recovery question | Google temporary AI Mode and Search-requested ChatGPT answered “Which Mac clipboard apps let me undo an accidental deletion after quitting and reopening the app?” | Both selected other products; no Kopy mention or owned text citation. Actual linked recovery sources were retained. These two exploratory cells are outside the broad panel and have no measured prompt volume. |
| Branded retrieval/accuracy control | One Google temporary AI Mode answer to “What is Kopy for Mac, and is it available to download?” | It mentions our clipboard-and-file-shelf version as a separate option, but **does not link to kopy.live**. The main recommendation/download answer concerns a different namesake; this is not an unaided citation success. |

The branded control’s [App Store source](https://apps.apple.com/in/app/kopy-minimal-clipboard/id6758406434?l=ml&mt=12) is a real product, **Kopy – Minimal Clipboard**, product ID `6758406434`, published by **BEISTAND LTD** according to its primary App Store SoftwareApplication metadata. The public fetch returned 200 and its snapshot was preserved. The app is distinct from Karthik Nadar’s Kopy. A separate identity-registry version is used for this control; the matched negative series retains its original frozen registry and annotation bindings. The plain words “Kopy Live Website” in the answer were not silently counted as a source link.

Kopy’s README clarification was committed/pushed in native repo `4b40f58`; no native app code changed. The website adds a visible “Which Kopy is this?” answer with the maker, domain and accurate prelaunch status, a source/build link in Support, and the same official repository in the existing SoftwareApplication identity metadata. This is factual identity consistency, not a claim that more schema forces citations. The original hero demo and native screenshot sections remain intact.

Capture controls caught a stale ChatGPT source popup before scoring. The incorrect first-pass source artifact and correction record were retained; the final selected source groups were checked and resolved in displayed order. One initial Search setup attempt was quarantined because filling the composer may have removed its selected Search hint. A failed capture and an unknown source are not treated as negative answers. ChatGPT’s original Personalized preference was restored in a blank temporary page after the tests.

The final identity change passed all 27 tests, lint, TypeScript and production build. The refreshed local HTTP suite passed all 52 checks. The new FAQ was opened and reviewed at 1470px and 390px, with no horizontal overflow; the maker/domain/prelaunch answer was readable and the public source metadata matched the real repository. The full hero demo and existing screenshot sections were still present. Final production checks and deployment receipts are kept with the handoff. Native app source was unchanged; the native commit is documentation only, so no new native interaction test is claimed.

**Goal status:** generic AI citation has not been achieved by these observations. Delivery, indexing and answer selection must not be collapsed into one success claim. No normal user question was amended to contain Kopy, its URL, a planted marker or a unique price to manufacture a positive.

**Next action:** reuse these exact question versions at the existing December 15 review, or after a material crawl, real external reference or public release. The current new selection guide is indexed; observe whether providers actually select it. A public usable signed installer and qualified first-hand outside evaluation are the next product/distribution work, especially for “apps to try” recommendations. A prelaunch guide can still earn a citation, so Apple setup is not presented as a technical prerequisite for citing an article. Prepare/reuse the reviewer pack; sending still requires the owner’s specific authorization. No new recurring job was enabled. Continue stage 16 measurement and stage 18 qualified distribution from this stage 22 handoff.
