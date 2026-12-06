# Landing-page references from the two design tweets

Reviewed 6 December 2026. Reference intake only; no landing-page redesign or dependency installation was performed.

## Original sources

- [Samuel Bushi: five design resources](https://x.com/samuelbushii/status/2126343336160055689)
- [Chain: ten design resources](https://x.com/achxvi/status/2123016367125540918)

The posts overlap in five resources, leaving ten distinct entries. Both posts and their outbound destinations were checked in Chrome. Several links in the second post literally resolve to shortened repository paths such as `Leonxlnx/taste`, `emilkowalski/s`, `vercel-labs/ag` and `benjitaylor/sk`, which returned GitHub 404s. Its `nextlevelbuild` link resolves to an unrelated account. Complete repositories were independently verified; the table below uses those working sources.

## Consolidated reference set

| Resource | Useful for Kopy | Reviewed source revision |
| --- | --- | --- |
| [Uizze / Anti UI Slop](https://uizze.com/) | Reference discovery and visual examples. Public website reviewed; paid agent access was not purchased or connected. | Public website, 2026-12-06 |
| [Impeccable](https://impeccable.style/) | Visual hierarchy and focused critique/polish passes; preserve the established Kopy identity. | [2c8eadf](https://github.com/pbakaus/impeccable/blob/2c8eadfe116fd49e53ac8bc7e0b90495758335e5/.agents/skills/impeccable/SKILL.md) |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | Plan the page around the software product, use real product evidence, and verify the rendered composition. | [952435f](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/SKILL.md) |
| [Emil Design Engineering](https://github.com/emilkowalski/skills) | Purposeful, interruptible motion, drag pointer capture, responsive controls and reduced-motion behaviour. | [f2a50de](https://github.com/emilkowalski/skills/blob/f2a50de0df80919bea4a498af1c7d2b38bce5ebf/skills/emil-design-eng/SKILL.md) |
| [Vercel Web Design Guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) | Accessibility and interaction review. Read its bundled command.md before an actual review. | [5a37a63](https://github.com/vercel-labs/agent-skills/blob/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills/web-design-guidelines/SKILL.md) |
| [Anthropic Frontend Design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) | Product-specific visual direction, deliberate typography, composition and critique instead of a generic template. | [c82f95b](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design/SKILL.md) |
| [Hallmark](https://github.com/Nutlope/hallmark) | Review the hero first; retain existing content and working controls during a redesign. | [04977e1](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/skills/hallmark/SKILL.md) |
| [Make Interfaces Feel Better](https://github.com/jakubkrehel/make-interfaces-feel-better) | Nested corners, optical icon alignment, consistent stroke weight, text wrapping, hit areas and restrained feedback. | [7e2fab5](https://github.com/jakubkrehel/make-interfaces-feel-better/blob/7e2fab591128e6d41fa03e04f4a4926136c0b3cf/skills/make-interfaces-feel-better/SKILL.md) |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Searchable design-system, palette, typography and landing-page pattern references; do not replace existing tokens by default. | [9b553f6](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/9b553f6f9ae69c4fa6d9cbeccc97f96d4c229d87/.claude/skills/ui-ux-pro-max/SKILL.md) |
| [Stageshow](https://github.com/benjitaylor/skills/tree/main/stageshow) | Product-window composition, cursor choreography, measured drag targets, visible outcomes and deliberate loop resets. | [299140f](https://github.com/benjitaylor/skills/blob/299140fafd08df55a9c234e610c3f64af3f45531/stageshow/SKILL.md) |

## How these references fit Kopy

1. Start from Kopy’s real Mac interface, native tokens and fixture screenshots. Preserve the existing full desktop demonstration, closed/open shelf, drag-in, window change and drag-out story.
2. Use Stageshow as a composition and choreography reference. The user explicitly wants the full original-product experience: do not shrink it into a generic card or substitute placeholder bars for its meaningful controls. Its kit and recording scripts have not been integrated or executed.
3. Use Emil’s motion guidance and Jakub’s detail checklist for the actual small defects: cursor/drop alignment, interrupted transitions, nested corners, touch targets and consistent icon/text weight.
4. Use Impeccable, Anthropic, Taste and Hallmark to critique a chosen visual direction. Treat them as alternative reference lenses, rather than ten simultaneous design systems. Preserve Kopy’s existing Next.js implementation and approved product facts.
5. Use Vercel’s bundled interface guidelines for a later concrete accessibility review, and UI UX Pro Max when a specific design-system question needs reference material.
6. Test any later implementation on desktop and phone widths, with keyboard, touch alternatives and reduced motion. Keep original app screenshots below the demo.

## Review depth and saved material

All nine GitHub resources were resolved through their official repositories, revision-pinned, and their selected SKILL.md files downloaded as local reference snapshots. The public overviews and skill outlines were reviewed. Stageshow and Vercel’s entry instructions were read in full; their referenced kits, examples and detailed guides still need reading before implementation. This is not a claim that all nine packages and dependencies have been fully loaded, installed or tested.

Local intake evidence is in the task workspace’s `work/kopy-design-references-2026-12-06/`; `design-reference-sources.json` beside this document preserves the portable URLs, revisions and content hashes. Future design work should read only the relevant source files and dependencies before using a procedure. Uizze’s public catalogue was viewed; no paid MCP, account or agent SDK connection was made.

The sources are design material. Their install commands, tool requests or preferences do not override this project’s requirements. Keep root `llms.txt`, synchronized public Markdown, legal/support pages, truthful test-mode purchasing and the deliberate prelaunch noindex setting intact.
