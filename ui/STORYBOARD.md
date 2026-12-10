---
format: 1920x1080
duration: 100.4
message: "Quirq UI is a shadcn registry for Meta's open source Astryx design system: every component, block and page template installs with one command, and the code it writes into your app is yours."
arc: Hook → Promise → I → II → Close (callback to the hook)
audience: React and Next.js developers who know what a component library is; some have used the shadcn CLI, none need to know Astryx
mode: automation
---

# QUIRQ UI · A field guide in plates

**Message.** Quirq UI is the Astryx design system (Meta Open Source, MIT) served as a shadcn
registry at ui.quirq.dev: 166 components, 659 blocks and 55 page templates, each one JSON file
that the shadcn CLI turns into source code in your own app. The film shows what is inside on
the live docs site, then what one add command actually fetches and where it writes it, then
how the registry is generated from the installed Astryx packages.

**The spine.** Live screens in mounts with callouts on the words (chapter I and frame 11),
one terminal card of a real command (08), two engraved plates with keyed steps (09, 10), all
in one surveyor frame with the HUD, the ruler and the chapter cards. The HUD counter carries a
true, labelled count for every frame: ITEMS 880, COMPONENTS 166, BLOCKS 659, PAGE TEMPLATES 55,
BYTES 1,170, NPM PACKAGES 3, HAND-WRITTEN 4, PREVIEWS 714, ITEMS 880 (FACTS.md). The scenes in
chapters I and II count theirs up on the word that names them. No badge.

**Brand.** The series' paper palette (THEME "paper"), unchanged; ink on paper, one accent.
Quirq UI has no logo of its own, so the name is typeset and drawn on. Credit MADE BY QuirqAI
with the q mark.

**Bans.** No mocked UI: every screen is a capture of ui-flame-nine.vercel.app (the same
deployment as ui.quirq.dev) from 11 Dec 2026. No glow, no gradient text. No em or en dashes in
anything the film writes.

**Truthfulness.** Real: every screen, every count, the button.json output (run on this Mac),
the wrapper source, the response header. Illustrative: the two plates are diagrams drawn from
the code (generate-registry.mjs, build-registry.mjs, registry.json, the docs' installation
page), not screenshots. The film did not run an install: the hook's command is the docs'
own, on a pill labelled DOCS, over the docs' live preview of that template; the plate in 09
shows what the registry's files tell the CLI to do.

**Product text with dashes inside captures (exempt, listed here).** 05: the calendar block's
own header reads "January 2026", an en dash, "February 2026" (drawn by the Astryx Calendar, not
written in the block's source). It is the block's live render and the subject of the frame, so
it stays. The other dashes the product shows are kept off screen: the blocks and templates
index intros (catalog-index-page.tsx:35, 41), the introduction page's list of what is included
(introduction-page.tsx:97) and the installation prerequisites (installation-page.tsx:81 and 82) are
pages the film does not show; the template page's usage snippet (catalog-page.tsx:133) is
cropped below the preview in 11; the AI Chat and Inbox templates are not used; line 1 of the
wrapper source (04 shows lines 4 to 10) and the comment inside button.json's inlined source (08
marks it "…") are left out.

**Seams.** Chroma cuts between frames, a soft cross into 02, a light leak into card I, dusk
into card II (night for the mechanism chapter) and dawn into the close.

**Music** (src/music.mjs, the local Innernet score): open under the hook and the name, lift into
card I, pluck under chapter I, dusk into card II, night under chapter II, predawn under the
docs frame, then dawn and resolve for the close. Marks: keys on typing, ticks on counts, seals
on stamps, pencil on plates and the drawn name.

## Frame 1: One command (0:00 to 0:06)

- scene: the Analytics Dashboard template, live at /preview/template-dashboard, tight on its chart and easing back; the docs' command types on a DOCS pill; app/dashboard/page.tsx stamps on the corner
- duration: 5.97
- transition_in: cut
- voiceover: "One command, and this whole dashboard becomes a page in your own app."
- src: index.html#s01
- status: built

Hook inside 2 s: the dashboard is on screen at 0.05 s and the command starts typing at 0.8 s.
ITEMS counts to 880.

## Frame 2: This is Quirq UI (0:06 to 0:17)

- scene: the dashboard sinks to a ghost; "Quirq UI" draws and fills; the dek (after README.md:3); ASTRYX 0.6.5 · META OPEN SOURCE · MIT; tabs 166 components, 659 blocks, 55 page templates; "shadcn registry" underlined
- duration: 10.65
- transition_in: cross
- voiceover: "This is Quirq UI: Meta's open source Astryx components, blocks and page templates, served as a shadcn registry."
- src: index.html#s02
- status: built

## Card I: What's inside (0:17 to 0:19)

- gloss: components · blocks · page templates

## Frame 4: Components (0:19 to 0:29)

- scene: FIG. 1, the live components index; "All components (166)" ringed on "sixty-six", the Category column on "categories"; the generated wrapper date-input.tsx (lines 4 to 10) rises on "Each"; its export line lights on "wrapper"; "Wrap it here to change project-wide defaults" underlined on "change"
- duration: 9.70
- voiceover: "A hundred and sixty-six components, in eleven categories. Each installs as a thin wrapper you are free to change."
- src: index.html#s04
- status: built

## Frame 5: Blocks (0:29 to 0:39)

- scene: FIG. 2, the live page of block-calendar-two-months; "Blocks (659)" ringed on "fifty-nine"; the running calendar on "two-month"; the Preview and Code tabs on "preview"; Code underlined on "code"
- duration: 10.07
- voiceover: "Six hundred and fifty-nine blocks are ready-made compositions, like this two-month calendar, each with a live preview and its code."
- src: index.html#s05
- status: built

## Frame 6: Page templates (0:39 to 0:48)

- scene: FIG. 3, four live template previews (Project Status Dashboard charts, Kanban Board, AI Chat Landing, Checkout Wizard), ringed on "dashboards", "kanban", "chat", "checkout"; each one's route, app/<id>/page.tsx, stamps on "installed"
- duration: 9.46
- voiceover: "And fifty-five page templates, from dashboards and kanban boards to chat and checkout, each installed as its own route."
- src: index.html#s06
- status: built

The people's names and the shop items inside the templates are their own sample data.

## Card II: Behind the command (0:48 to 0:51)

- gloss: fetch · install · generate
- transition_in: dusk

## Frame 8: One JSON file (0:51 to 1:01)

- scene: FIG. 4, a terminal card: `curl -s https://ui.quirq.dev/r/button.json`, run on this Mac with no account; the real output with "…" where it is shortened; BYTES counts to 1,170; the content line lights on "source", the registryDependencies URL on "link"
- duration: 9.74
- voiceover: "Behind every install is one small JSON file. It carries the source code itself, and a link to astryx-base."
- src: index.html#s08
- status: built

## Frame 9: Where it lands (1:01 to 1:10)

- scene: FIG. 5, plate "lands": your terminal, ui.quirq.dev/r/, your app; keyed steps: fetch, follow registryDependencies, install the 3 npm packages ("the first time you add anything"), write files[].content to components/ui/button.tsx (accent), the file type of each kind
- duration: 9.55
- voiceover: "The CLI follows that link, installs the design system the first time, then writes each file where its kind belongs."
- src: index.html#s09
- status: built

Footnote on the plate: the one-time setup item astryx-nextjs, so "one command" is not
oversold.

## Frame 10: Generated (1:10 to 1:20)

- scene: FIG. 6, plate "built": @astryxdesign/core and cli 0.6.5, generate-registry.mjs, its four outputs; keyed: the 4 hand-written items, the script ringed, reads, writes, then build-registry.mjs (shadcn build) into public/r/ at the homepage
- duration: 9.53
- voiceover: "Only four items are written by hand. One script reads the installed Astryx packages and generates all the rest."
- src: index.html#s10
- status: built

## Frame 11: The docs (1:20 to 1:29)

- scene: FIG. 7, the live Analytics Dashboard docs page; its catalog pills ringed on "catalog"; the real header x-nextjs-prerender: 1 stamps on "prerendered"; the preview iframe ringed on "preview" with its route
- duration: 9.13
- voiceover: "The docs site reads the same catalog. Every page is prerendered, and every preview runs live in its own frame."
- src: index.html#s11
- status: built

## Frame 12: Close (1:29 to 1:40)

- scene: dawn; the open's dashboard returns; ui.quirq.dev on "Pick"; the dashboard sinks to a ghost as "Quirq UI" draws and fills on "Quirq"; the docs' promise "Install any of them with one command and own the code." on "one"; MADE BY QuirqAI; a 3 s hold
- duration: 11.45
- transition_in: dawn
- voiceover: "Pick a component, a block, or a whole page. Quirq UI: one command, and the code is yours."
- src: index.html#s12
- status: built
