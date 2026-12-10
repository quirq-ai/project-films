# Quirq UI registry: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked against the code, the docs or the live product on 11 Dec 2026 (IST;
the servers' clocks read 10 Dec, about 20:10 to 21:00 UTC). Each fact names where it was
checked (`path:line` in `.src/ui/`, a command and its output, a URL). When this file and a
README disagree, this file follows the code. Here they agree.

## Which branch is live

| Fact | Value | Checked in |
| --- | --- | --- |
| Branches | `main` 2834d85, `xo-quirq` 02d6488, `backup-main` f2a73a4, `claude/ui-library-website-btbby3` 30bc327 (also `refs/pull/1/head`) | `git ls-remote https://github.com/quirq-ai/ui.git` |
| main | 3 commits, all 23 Oct 2026: "Initial commit from Create Next App", "Add XO UI registry and docs site", "update: rename xo registry to quirq registry" | `git -C .src/ui log` (unshallowed) |
| xo-quirq | the 124-shape catalog ("124 shapes in 16 categories", Next.js on port 4310), last commit 7 Oct 2026 | `.src/ui@xo-quirq/README.md:5`, `git log -1` |
| backup-main | the stripped "quirq template" starter, 10 Oct 2026 ("The full shape catalog this was cut from lives on the xo-quirq branch") | `.src/ui@backup-main/README.md:1-5` |
| claude/ui-library-website-btbby3 | the same starter, 9 Oct 2026 | `.src/ui@claude_ui-library-website-btbby3/README.md:1-5` |
| **The live site serves main** | the live `/r/registry.json` is byte-identical to main's `registry.json` (sha1 08fb2558...) | `curl -s https://ui-flame-nine.vercel.app/r/registry.json`, `shasum` |
| Live text matches main | the /docs page text is `src/docs/introduction-page.tsx:37-98` word for word | `curl -s .../docs`, tags stripped |
| Two hosts, one deployment | https://ui.quirq.dev/docs and https://ui-flame-nine.vercel.app/docs return byte-identical HTML (sha1 e25c7a53...); both `/` answer 307 to `/docs` | `curl -I`, `cmp` |
| Repo homepage | https://ui-flame-nine.vercel.app (GitHub API `homepage`); public, created 6 Oct 2026, last push 23 Oct 2026 | `curl -s https://api.github.com/repos/quirq-ai/ui` (no token) |

Difference to note: the lead's history (main became a stripped starter on 10 Oct and the
catalog moved to `xo-quirq`) is preserved in `backup-main` and `xo-quirq`; main was then
restarted on 23 Oct as the Astryx registry, which is what is live and what this film shows.
Nothing from `xo-quirq` (the 124 shapes) appears in the film.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Components | 166 | `src/registry/catalog.generated.ts` (count by kind), live sidebar "Components (166)", README.md:7 |
| Blocks | 659 | same, live "Blocks (659)", README.md:8 |
| Page templates | 55 | same, live "Templates (55)", README.md:9 |
| Items in the docs catalog | 880 (166 + 659 + 55) | `catalog.generated.ts`; `src/registry/catalog.ts:23-27` |
| Items in registry.json | 883: the 880 plus `astryx-base`, `astryx-nextjs` (setup) and `metric-strip` (a featured block) | `registry.json`, python count |
| Item types in registry.json | 166 `registry:ui`, 715 `registry:block` (659 blocks, 55 templates, metric-strip), 2 `registry:item` | `registry.json`, python count |
| File types in registry.json | 166 `registry:ui`, 661 `registry:component`, 55 `registry:page` (each with `target: app/<id>/page.tsx`), 1 `registry:file` (globals.css) | `registry.json`, python count |
| Written by hand | 4: `astryx-base`, `astryx-nextjs`, `button`, `metric-strip` | `scripts/generate-registry.mjs:32-38`, README.md:11 |
| Component categories | 11 (Form Controls 30, Navigation 23, Overlay 18, Action 18, Content 16, Layout 15, Table & List 15, Chat 14, Feedback & Status 6, Container 6, Utility 5) | `catalog.generated.ts` groups; live Category column |
| Template categories | 11 (Form 8, Dashboard 7, Content 7, Tools 6, Gallery 6, Table 6, Shell 5, Login 4, Settings 3, AI Chat 2, Other 1); 3 marked WIP | `catalog.generated.ts` |
| Items that depend on astryx-base | 882 of 883 (all but astryx-base) | `registry.json`, python count |
| npm packages astryx-base installs | 3: `@astryxdesign/core@^0.6.5`, `@astryxdesign/theme-neutral@^0.6.5`, `@stylexjs/stylex@^0.19.0` | `registry.json:7-16`; live `https://ui.quirq.dev/r/astryx-base.json` |
| button.json size | 1,170 bytes (live, 11 Dec 2026) | `curl -s -o /dev/null -w '%{size_download}' https://ui.quirq.dev/r/button.json` |
| astryx-base.json size | 411 bytes (live, 11 Dec 2026): type registry:item, no files, only the three npm dependencies | `curl -s -o /dev/null -w '%{size_download}' https://ui.quirq.dev/r/astryx-base.json` |
| template-dashboard.json size | 28,566 bytes; its page source is 26,692 characters | `curl`, python |
| Preview routes | 714 (659 blocks + 55 templates), one lazy import each | `src/registry/previews.generated.ts` (714 `import(` lines); `src/app/preview/[name]/page.tsx:7,11-13` |
| Astryx version pinned | 0.6.5 exact (`@astryxdesign/cli`, `core`, `theme-neutral`) | `package.json:18-20`; README.md:21-22 |
| Next.js, React | next 16.4.2, react 19.3.0 | `package.json:24-25` |
| shadcn CLI used to build | shadcn 4.21.3 | `package.json:41` |

## What it is

The README: "A shadcn registry (plus docs site) for every Astryx component, block template and
page template, built with Next.js." (README.md:3). The live docs: "Every Quirq UI component,
block and page template, distributed through a shadcn registry. Install any of them with one
command and own the code." (`src/docs/introduction-page.tsx:37`, live /docs).

Astryx is Meta's open source React component library: npm `@astryxdesign/core`,
`@astryxdesign/cli` and `@astryxdesign/theme-neutral` 0.6.5 all carry license MIT, author
"Meta Open Source", repository github.com/facebook/astryx (`curl -s
https://registry.npmjs.org/@astryxdesign/core` and the same for `cli`, `theme-neutral`, read
11 Dec 2026). npm's latest is now 0.7.22; the registry pins 0.6.5. The template sources open
with "Copyright (c) Meta Platforms, Inc. and affiliates."
(`registry/astryx/templates/dashboard/page.tsx:1`). The docs brand every item "Quirq UI": the
generator renames "Astryx" to "Quirq UI" in titles and descriptions
(`scripts/generate-registry.mjs:315-324`).

## The three kinds and where each lands

| Kind | Registry name | File type | Installs to | Checked in |
| --- | --- | --- | --- | --- |
| Component | `<kebab-name>`, e.g. `date-input` | `registry:ui` | `components/ui/<name>.tsx` | `generate-registry.mjs:195-203,224`; live installation page table; README.md:7 |
| Block | `block-<kebab-id>` | `registry:component` | `components/<BlockId>.tsx` | `generate-registry.mjs:250-252,280-286,299-301`; README.md:8 |
| Page template | `template-<id>` | `registry:page` with `target: app/<id>/page.tsx` | `app/<id>/page.tsx` (a Next.js route) | same; `registry.json` item `template-dashboard` target `app/dashboard/page.tsx` |

- Live components page: "Every Quirq UI component as an installable item. Each one copies a
  thin wrapper into components/ui that you can change." (`src/docs/catalog-index-page.tsx:27-30`).
- A generated wrapper is a re-export: `registry/astryx/date-input/date-input.tsx:4-10`
  ("Date Input, re-exported from Astryx. Wrap it here to change project-wide defaults ...
  export { DateInput, DateInput as default } from "@astryxdesign/core/DateInput";"). Its first
  line carries an em dash, so the film's code card starts at line 4.
- Live blocks page: "Ready-made compositions from the Quirq UI block templates"; intro: "with
  live previews" (`introduction-page.tsx:89-93`).
- The calendar block: `block-calendar-two-months`, "Calendar - Two Months", "Two months side
  by side for selecting ranges that span a month boundary." (live page, 11 Dec 2026).
- Block and template pages have Preview and Code tabs (`src/docs/catalog-page.tsx:42-45`) and
  the preview is an iframe of `/preview/<name>` (`catalog-page.tsx:51-58`, `catalog-routes.ts:20-22`).
- Templates shown: Analytics Dashboard (`template-dashboard`, group Dashboard), Kanban Board
  (`template-kanban-board`, Tools), IDE (`template-ide`, Tools), Project Status Dashboard
  (`template-dashboard-progress`, Dashboard), Checkout Wizard (`template-checkout-wizard`,
  Form), AI Chat Landing (`template-ai-chat-landing`, AI Chat). Intro: "Full pages ...
  dashboards, tables, forms, settings, chat ... installed as Next.js routes."
  (`introduction-page.tsx:95-97`).

## How an add command delivers an item (the plate in II)

1. The docs give one command per item, `npx shadcn@latest add https://ui.quirq.dev/r/<name>.json`
   (`registry-config.ts:5-10`; live quick start shows `.../r/button.json`; the installation
   page shows `.../r/template-dashboard.json`, "it becomes a route at /dashboard",
   `installation-page.tsx:201-209`). pnpm, yarn and bun variants: `package-manager.tsx:28-33`.
2. The CLI fetches that one JSON file. Live `button.json` (run on this Mac, 11 Dec 2026,
   `curl -s https://ui.quirq.dev/r/button.json`): `$schema`
   `https://ui.shadcn.com/schema/registry-item.json`, `name` "button", `registryDependencies`
   `["https://ui.quirq.dev/r/astryx-base.json"]`, `files[0]` with `path`
   `registry/astryx/button/button.tsx`, the whole source as `content`, `type` `registry:ui`.
   The source in `content` contains an em dash in a comment; the card shows only its start.
3. It follows `registryDependencies` to `astryx-base.json`, whose `dependencies` are the three
   npm packages. Intro: "Items depend on astryx-base, which installs Quirq UI and the theme
   the first time you add anything." (`introduction-page.tsx:73-76`). Full URLs make
   `shadcn add <url>` work with no setup (`scripts/build-registry.mjs:5-7`).
4. Extra npm packages an item names also install: "Extra packages an item needs (for example
   recharts or @heroicons/react) install automatically." (`installation-page.tsx:148-153`).
   `template-dashboard` names `@heroicons/react@^2.2.0` and `recharts@^3.10.1` (live JSON).
5. It writes the file by its type: the table above.

One-time setup before the first add (not narrated): `shadcn init`, then
`.../r/astryx-nextjs.json`, which replaces `app/globals.css` and adds
`components/astryx-providers.tsx` (`installation-page.tsx:78-112`, `registry.json:18-38`).

## How the registry is made (the plate in II)

- `scripts/generate-registry.mjs` ("bun run registry:generate") reads the installed packages:
  components from `astryx component --list` plus `@astryxdesign/core/src/**/<Name>.doc.mjs`,
  blocks and pages from `@astryxdesign/cli/assets/templates` (`generate-registry.mjs:5-7,
  23-27,114-131,232-239`).
- It writes `registry/astryx/<kebab>/<kebab>.tsx`, `registry/astryx/blocks/<BlockId>.tsx`,
  `registry/astryx/templates/<id>/page.tsx`, `registry.json`, `src/registry/catalog.generated.ts`
  and `src/registry/previews.generated.ts` (`generate-registry.mjs:9-15`), keeping the four
  hand-written items (`:32-38,326-329`).
- `scripts/build-registry.mjs` ("registry:build", runs before dev and build, `package.json`)
  points every own dependency at `<homepage>/r/<name>.json` and runs
  `shadcn build registry.json --output public/r` (`build-registry.mjs:26-48`).
- `homepage` in registry.json is `https://ui.quirq.dev` (`registry.json:4`), "the one place the
  registry URL lives" (`build-registry.mjs:5`); next.config.ts inlines it as
  `NEXT_PUBLIC_REGISTRY_ORIGIN` for the docs' commands (`next.config.ts:4-7,18-21`).

## The docs site

- Routes: `/docs`, `/docs/installation`, `/docs/[kind]`, `/docs/[kind]/[name]`, and
  `/preview/[name]` (README.md:27-36). `/` redirects to `/docs` (`next.config.ts:22-24`; live 307).
- Built from the generated catalog: `src/app/docs/[kind]/page.tsx:7,34`,
  `src/app/docs/[kind]/[name]/page.tsx:9,21,25-36`.
- "Every docs page is prerendered with generateStaticParams (Cache Components is on)."
  (README.md notes; `next.config.ts:10`). Live headers carry `x-nextjs-prerender: 1` on
  `/docs`, `/docs/templates/template-dashboard` and `/preview/template-dashboard`.
- Item pages read their source from disk at build time through a `"use cache"` function
  (`src/registry/catalog.ts:9-15`).

## Captures (all live, 11 Dec 2026, 1600x1000 at 2x)

Taken from https://ui-flame-nine.vercel.app, the repository's homepage, which serves the same
build as https://ui.quirq.dev (byte-identical HTML, above). The film labels them ui.quirq.dev,
the address the registry itself names as its homepage and the one its install commands use.

| File | URL | How |
| --- | --- | --- |
| `rt-prev-template-dashboard` | /preview/template-dashboard | `../scripts/shoot.mjs`, 7 s real time (its line chart animates in) |
| `live-components` | /docs/components | `capture.mjs --wait 6000` |
| `live-block-calendar-two-months` | /docs/blocks/block-calendar-two-months | `capture.mjs --wait 10000` |
| `live-prev-template-kanban-board`, `-ide`, `-dashboard-progress`, `-checkout-wizard`, `-ai-chat-landing` | /preview/template-... | `capture.mjs --wait 9000` |
| `rt-tpl-dashboard` | /docs/templates/template-dashboard | `shoot.mjs`, 8 s real time |
| `live-intro`, `live-install`, `rt-install-add`, `live-blocks` | /docs, /docs/installation, /docs/blocks | kept for reference |

The sample data inside the templates (task names, people's names in the status dashboard)
is the templates' own made-up content.

## Words the narrator must say right

| Written | Sent to the voice (SAY) | Heard back (ACCEPT) |
| --- | --- | --- |
| Quirq | Kwirk | quirk |
| Astryx | Astrix | asterisk or Asterix (every spelling tried came back so; the transcriber has no such word) |
| astryx-base | Astrix base | Asterix base |
| shadcn | shad C N | shad cn |
| JSON, CLI | unchanged | heard as written |
| a hundred and sixty-six | unchanged | 166 |
| kanban, prerendered | unchanged | canban, pre rendered |
