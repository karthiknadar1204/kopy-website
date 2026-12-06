# Kopy product presentation

Updated 6 December 2026. This document describes the current website. Keep the prelaunch noindex setting, Dodo test-only checkout, legal pages and actual Mac screenshots intact.

## Direction and references

The product is the demonstration. Use a compact split introduction followed by a wide MacBook desktop, with a faithful Kopy shelf at its actual interface proportions. Stack the introduction on tablets and phones. Give the interface enough room to explain itself. Keep supporting text, features, the Spotlight comparison and purchasing information outside it.

Primary references reviewed:

- [Cove](https://heycove.app/): the full homepage’s product-led progression, large desktop hero, full shelf and clipboard panels, feature sections, comparison, pricing, FAQ and support. Browser review covered the desktop/notch interaction, shelf/Vault controls, clipboard search, pricing and closing sections. The useful pattern is a detailed product surface with direct interaction, not a tiny illustrative substitute.
- [Aceternity MacBook Scroll](https://ui.aceternity.com/components/macbook-scroll): device silhouette, bezel, display and presentation scale. The component was reviewed in the browser and in its official documentation.
- [Aceternity Container Scroll](https://ui.aceternity.com/components/container-scroll-animation): a large product surface as the focal point. Do not add perspective during an active drag, which would complicate pointer geometry.
- [Craft vs Notion](https://www.craft.do/compare/notion): prominent product identification, side-by-side decision cards and a feature matrix. [Plausible vs Google Analytics](https://plausible.io/vs-google-analytics): a direct comparison near the top of the page. These references informed the comparison layout, not its product claims.
- Earlier product references include Dropover, Paste, CleanShot, Raycast, Craft and Screen Studio. Keep their useful emphasis on the product without copying assets, claims or content.

No competitor code, images, testimonials, logos, usage figures or marketing claims are included. The device shell, vector wallpaper and sample moodboard are local source assets; no new UI or animation dependency is required.

## Match the app

Kopy’s source and fixture screenshots are the visual authority:

- [ShelfView.swift](https://github.com/karthiknadar1204/kopy/blob/main/Sources/KopyApp/Interface/ShelfView.swift): header, actions, search, filters and history structure.
- [ShelfTheme.swift](https://github.com/karthiknadar1204/kopy/blob/main/Sources/KopyApp/Interface/ShelfTheme.swift): colours, typography, badge and corner radius.
- [ClipCard.swift](https://github.com/karthiknadar1204/kopy/blob/main/Sources/KopyApp/Interface/ClipCard.swift): row layout, artwork, metadata, preview and stack controls.
- The actual Store fixture screenshots retained in public/images provide the visible comparison.

The native dark surface is #191A1D, toolbar #222327, inset #2D2E33, line #3C3D43, ink #F7F3ED, muted #ACA9A5, accent #FFAB8C and highlight #48302C. Light appearance uses the corresponding native tokens. Keep the native system font, 18px title, 13px row text, 36px search field, 16px panel radius and 362px shelf width. The history scrolls when the available screen height is shorter. Preserve the full UI when adapting the presentation to smaller screens.

The website’s porcelain, graphite and coral identity remains. Four product-detail illustrations now accompany the existing feature copy: a file stack, search results, a pinned snippet and a recovery toast. These are static decorative examples; the full interactive Mac remains the hero. A large, quiet desktop scene is the central visual; avoid decorative animations or another miniature simulation beside it.

## Interactive scope

The hero begins with the populated shelf open and usable. Search, kind filters, pins, previews, stack expansion, snippet creation/editing, deletion and Undo operate on local fixtures. Appearance and emoji previews are available through the toolbar. Sample clipboard imports and copies stay inside the demo. Finder provides a PDF, moodboard and file stack. Mail is a sample draft, with no send action or network transport.

The file-handoff tour shows pickup, edge hover, collection, retraction, a window switch, reopening and dragging out. The same pointer-based geometry handles hands-on drags; it works through display scaling and inside the expanded modal. Active capture starts at pointer-down so a fast drag across the full desktop cannot lose the source. Cancellation preserves collected items. Keyboard and touch copy/paste controls provide alternatives to dragging.

The desktop scene uses a 1280×800 design surface scaled inside the device. Open full demo switches to a modal surface at the actual available viewport size. The same controller retains the sample history and draft. Modal focus, Escape and return-to-page behaviour need browser verification. Native controls remain readable in the expanded phone presentation. Reduced motion uses manual tour steps and removes animated transitions.

## Truth and release boundaries

This is a browser rendering of Kopy’s interface with sample data. It does not execute the SwiftUI app, access private clipboard history or files, request macOS permissions, send email, upload attachments, or persist visitor content. Original app screenshots remain below so visitors can inspect the native product itself. No Apple signing, App Store submission, live payments or indexing settings change in this task.

The Spotlight comparison still uses Apple’s documented Clipboard workflow and Kopy’s native capabilities. Avoid unverified retention limits or claims about every macOS app. Keep comparison copy shared between HTML and Markdown. Source: https://support.apple.com/guide/mac-help/mchl40d5b86b/mac .

The comparison gives the question its main heading, followed by distinct product headers and six workflow rows. Kopy has a dark header and tinted capability column. Phones show each feature above a pair of labelled product cells. A Try the shelf link returns to the interactive desktop. The component has scoped styles, and the old global comparison rules have been removed.

## Verification

Use pnpm check for lint, strict types, behaviour tests and a production build. State tests cover the guided flow and drop destinations, history filtering, pinning, delete/Undo, identity-preserving snippet edits, distinct new snippets and deduplicated file imports. Browser QA must exercise the real interactive scene on desktop and mobile widths, including the expanded view and file transfers. Check the original screenshots and public routes after deployment. Capture the full desktop and expanded phone interface for review, and stop the local server when finished.

The November 21 browser check covered the 1470px desktop, 390px phone and 320px phone layouts. Search, image previews, pinning, deletion and Undo, stack expansion, snippet creation and editing, sample Mail paste, and appearance controls passed. The expanded desktop retained the sample state. Both the guided tour and a manual PDF drag completed the collection, close, window switch, reopen and delivery sequence. The delivered attachment remained visible in Mail. Escape returned to the website, both original screenshots loaded, and the browser reported no console errors or warnings. `pnpm check` passed all 19 tests, lint, types and the production build.

## Additional references reviewed 6 December 2026

See [the consolidated design-tweet reference set](DESIGN-REFERENCES-2026-12.md) for ten distinct resources, corrected source links, revision pins, review depth and how to apply them to Kopy. The current page design has not changed in this reference intake.

## 6 December refinement

Applied the [reviewed tweet references](DESIGN-REFERENCES-2026-12.md) to the existing page. The split introduction brings the full desktop demo into view earlier, while the mobile version keeps a single readable column. The feature section now shows four Kopy-specific illustrations, using the existing symbol set and shared sample text/file names. Feature variants are checked through the shared literal symbol type. The comparison has a matching split introduction, screenshot spacing is balanced, buttons have restrained press feedback, and the closing panel uses the app’s graphite surface. No new runtime or animation dependency was added.

The full hero controller and native shelf code are unchanged. Physical browser pointer drags verified a Finder PDF onto the closed edge, shelf close, a Mail window switch, shelf reopen, and a drop into the draft. The guided tour reached its completed handoff. At phone width, the expanded demo retained the full shelf, search found sample items, a selected snippet pasted into Mail, and Escape returned to the website. Mobile navigation, both original screenshots and the prelaunch FAQ were checked. Narrow 320px buttons wrap without horizontal overflow. Browser QA uses the production build: development-only React diagnostics blocked by the production CSP are not a reason to weaken that policy.

All product copy and claims remain in the shared content model, so the HTML/Markdown facts, pricing and legal disclosures remain consistent. The domain, noindex decision, Dodo test mode and absence of a public signed installer are unchanged. Apple release work remains deferred.

Final local production verification passed `pnpm check` (lint, typecheck, 19 tests and build). Layouts were inspected at 1470px desktop, 768px tablet, 390px phone and 320px phone widths. The narrow layouts had no horizontal overflow. Keyboard Tab exposed the skip link and Enter focused the main content. The purchase link reached the explicitly labelled test checkout page. The production browser reported no console errors or warnings. Desktop and phone JPEG captures are retained in the task’s artifact directory.
