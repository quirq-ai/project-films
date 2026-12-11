# XO Space Docs: the facts

The single source of truth for the narrator, the plates and every on-screen label. Checked on
11 Dec 2026 (about 17:50 to 18:30 UTC) against the live site https://docs.xo.builders, signed
out, and the public repo sharmasuraj0123/xo-docs cloned in `.src/xo-docs` at commit
e2b74c78206b85a446e3aa16586d62e150fd7ea8 (2026-12-11 15:09 UTC, the only commit in the
clone). The live sitemap's lastmod is 2026-12-11T15:10:09Z, so the live build matches this
commit. Paths below are in `.src/xo-docs/`.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Pages on the site | 184 | live `sitemap.xml`: 184 `<loc>` URLs, 11 Dec 2026; all 184 answered HTTP 200 (GET, 4 at a time) |
| Guides tab | 110 pages | sitemap URLs under `/docs` that are not under `/docs/launchpad` |
| Launchpad tab | 26 pages | sitemap URLs under `/docs/launchpad` |
| Space API Reference tab | 15 pages | sitemap URLs under `/api-reference` |
| Research tab | 33 pages: the hub and 32 articles | sitemap URLs under `/research`; live hub reads "All Research 32" (18:26 UTC) |
| Research tracks | Speed Trials 14, From the Desk 5, Proving Grounds 13 | live https://docs.xo.builders/research, 18:26 UTC |
| MDX files per folder | content/docs 136 (110 + 26), content/api 15, content/research 33 | `find content/<dir> -name '*.mdx' \| wc -l`; matches the sitemap exactly |
| Guide pages with "Copy Markdown" and "Open" | 135 of 136: all but the guides home | `src/app/docs/[[...slug]]/page.tsx:28-62` (only `/docs` itself, `isIndex`, renders without them) |
| Ways in on the guides home | 10 cards | `content/docs/index.mdx:47-110` ("What do you want to do?"); live capture `docs-ways-in` |
| Agent cards on the guides home | 4 (OpenClaw, Claude Code, Hermes, Antigravity) | `content/docs/index.mdx` ("Choose an Agent") |
| Pages written as numbered steps | 41 | `grep -rl '<Steps>' content \| wc -l` |
| Steps in all | 220 | `grep -rho '<Step>' content \| wc -l` |
| Steps that carry a screenshot | 120 of 220 (more than half) | Python count of `<Step>` blocks containing `/images/`; the 161 step images are all jpeg, png or webp screens |
| Image files | 257 | `find public/images -type f \| wc -l` (136 jpeg, 1 jpg, 91 png, 15 webp, 13 svg, 1 gif); all 257 answered 200 live |
| Pages that show images | 54 | `grep -rlE '/images/' content \| wc -l` |
| Claude Code Quickstart | 6 numbered steps, 10 screenshots | `content/docs/agents/claude-code/setup.mdx:24-95` |
| Space UI walkthrough | 15 pages | `content/docs/space/space-walk/meta.json`; live sidebar |
| Guide pages as markdown | 136 | every `/docs` URL in the sitemap plus `.mdx` answered 200 `text/markdown`, 11 Dec 2026 |
| `llms.txt` | 100 linked pages | `curl -s https://docs.xo.builders/llms.txt \| grep -c "](/"` printed `100` (18:19 UTC) |
| `llms-full.txt` | 136 pages, 11709 lines | `... \| grep -c "^# .*(/docs"` printed `136`; `... \| wc -l` printed `11709` (18:19 UTC) |

## What it is

- Live title "XO Space Docs"; description "Documentation for XO Space: the local control plane
  for AI coding agents. Run a Space locally or through XO Cloud." (`src/app/page.tsx:4-18`;
  the live `<title>` and meta description match, 11 Dec 2026).
- The guides' own description of themselves: "The home for your AI Agent Team."
  (`content/docs/index.mdx` front matter; first line of `llms.txt`: "- [XO Space](/docs): The
  home for your AI Agent Team.").
- Built with Fumadocs 16.8.1 (fumadocs-core, fumadocs-ui) and fumadocs-mdx 14.3.1 on Next.js
  16.2.4 (`package.json`).
- Maker: the README is the Fumadocs starter text and names no maker or description; the live
  footer reads "XO Space" plus a one-line description and names no maker
  (`src/components/quirq-home.tsx:378`). The repo is under sharmasuraj0123, not quirq-ai.
  So the film shows no maker credit.

## How it is laid out

- Four tabs in the top bar: Guides, Launchpad, Space API Reference, Research
  (`src/lib/layout.shared.tsx:25-31`; live on every page).
- Three folders of MDX make them: `content/docs` (Guides and Launchpad), `content/api`
  (Space API Reference), `content/research` (Research) (`source.config.ts:9-10, 22-23, 45-46`;
  loaders in `src/lib/source.ts` serve them under `/docs`, `/api-reference`, `/research`).
- The guides' sidebar order and its five headings come from `content/docs/meta.json:3-17`:
  XO Space Engine, Deployment, Agents, Capabilities, Reference.
- Launchpad has its own sidebar (`"root": true`, `content/docs/launchpad/meta.json:5-21`):
  Get started, Deploy, Agents Hub, Manage a deployment, Use with AI agents, Reference.
- The Space API Reference tab includes an interactive explorer: "Interactive Space API
  Reference", "Explore a curated read-only contract and send requests directly to your own
  Space." (`content/api/reference.mdx:2-4`; live page checked 11 Dec 2026, signed out).
- Every guide page except the guides home shows its title, description, a "Copy Markdown"
  button and an "Open" menu, then the body, with "On this page" at the right
  (`src/app/docs/[[...slug]]/page.tsx:28-62`).
- The "Open" menu lists Open in Scira AI, Open in ChatGPT, Open in Claude, Open in Cursor
  (clicked live on /docs/glossary, dark, 18:24 UTC).
- Search (the Search box, Cmd K) indexes the guides source only
  (`src/app/api/search/route.ts:4-8`, with a TODO to add the API and research folders).
- Ask AI (bottom bar) answers through a `search` tool over the same guide pages (a flexsearch
  index of each page's title, description and content, `src/app/api/chat/route.ts:29-57,
  110-118`) and is told to cite sources as markdown links (`route.ts:76-78`). Not used in
  making this film (it would spend the site's own model key).

## For agents

- `/docs/<page>.mdx` is rewritten to `/llms.mdx/docs/<page>/content.md`; a plain `/docs/<page>`
  is rewritten the same way when the request prefers markdown (Accept header)
  (`src/proxy.ts:5-29`). Each page's markdown starts `# Title (url)` (`getLLMText`,
  `src/lib/source.ts`).
- `llms.txt` is `llms(source).index()` (`src/app/llms.txt/route.ts:6-7`): the sidebar tree,
  100 links. `llms-full.txt` joins every guide page's markdown (`src/app/llms-full.txt/route.ts:5-9`).
- Research pages have a markdown copy of their own (`src/app/research/[[...slug]]/page.tsx:337`,
  served by `src/app/llms.mdx/research/[[...slug]]/route.ts`), outside `.mdx`, the Accept
  rewrite and the llms files. The film shows only the guides' markdown and claims no more.
- The API reference's Copy Markdown target (`/api-reference/quickstart/content.md`) answered
  404, so the film claims markdown only for the 136 guide pages.

Terminal run on this Mac, 2026-12-11 18:19:48 UTC (no account, read only; full log in the
scratch folder, `live/terminal-run.txt`):

```
$ curl -s https://docs.xo.builders/docs/glossary.mdx | cat -s | head -n 5
# Glossary (/docs/glossary)

XO uses a small set of product words. Use this page as the single definition
source. Onboarding paths link here instead of redefining terms.

$ curl -sI https://docs.xo.builders/docs/glossary.mdx | grep -i content-type
content-type: text/markdown
$ curl -s -H 'Accept: text/markdown' https://docs.xo.builders/docs/glossary | head -n 1
# Glossary (/docs/glossary)
$ curl -s https://docs.xo.builders/docs/glossary | head -c 60
<!DOCTYPE html><html ...
$ curl -s https://docs.xo.builders/llms.txt | head -n 3
# XO Documentation

- [XO Space](/docs): The home for your AI Agent Team.
$ curl -s https://docs.xo.builders/llms-full.txt | grep -c "^# .*(/docs"
136
$ curl -s https://docs.xo.builders/llms-full.txt | wc -l
   11709
```

The terminal card in 09 shows three of these commands, each with its real output: the
glossary as `.mdx`, then the `grep -c` (136), then the `wc -l` (11709). The run did the last two
in the other order; nothing else is changed.

## The quickstart step on screen

`content/docs/agents/claude-code/setup.mdx:49-58`, step 3 of 6:

```
  <Step>
    ### Wait for Startup
    Wait until the **Cowork API** status shows **Up**.

    ![Cowork API status Up](/images/claude-code-setup-05-cowork-api.jpeg)

    <Callout type="info"> ... </Callout>
  </Step>
```

The film's code card shows lines 49 to 53 and 58, two spaces less indented, with "…" for the
callout (lines 54 to 57).

## Live captures (signed out, 1600x1000 at 2x, 11 Dec 2026, 18:24 to 18:25 UTC)

Taken with `scripts/snap.mjs` (puppeteer-core with the film's Chrome; it scrolls to a point,
can click, and asks for the dark colour scheme, which `capture.mjs` and `shoot.mjs` cannot
do together). The script logs any request to `/api/chat`; none happened.

| Capture | Page | State |
| --- | --- | --- |
| `space-ui-overview` | /docs/space/space-walk | top of page, light |
| `docs-ways-in` | /docs | scrolled to 1912 px ("What do you want to do?"), light |
| `quickstart-step3` | /docs/agents/claude-code/setup | scrolled to 3863 px (step 3), light |
| `glossary-open-dark` | /docs/glossary | top of page, dark, "Open" menu clicked |

What the crops leave out, on purpose:

- The quickstart screenshot's account box (a demo user's name and email, bottom left of the
  docs' own screenshot, from 690 px down in the capture): the crop stops at 684 px.
- The glossary's second row names a private repository: the crop stops above it (606 px).
- Product text with em dashes (the guides home hero, the API reference intro, research cards,
  the quickstart's step 2, the footer) is not in any crop.
- The bottom "Ask AI / Start Free" bar.

## Differences noted

- The request said "about 200 images in public/images"; the folder holds 257 files, 240 of
  them referenced by pages or components. The film does not put 257 on screen.
- `llms.txt` lists 100 pages (the sidebar tree). 36 guide pages are outside it (all of
  `/docs/quirq/*` and `/docs/more/*`, `/docs/agents/xo-cowork` and its setup page) but are in
  the sitemap, in `llms-full.txt` and at `.mdx`.
- Launchpad and Agents Hub have long sections of their own here; sibling films cover those
  products, so this film only names Launchpad as a tab.

## Words the narrator must say right

| On screen | Said as |
| --- | --- |
| XO | "X O" (as in the xo-space film) |
| llms-full.txt | "L-L-M-S full dot text" (plain "L L M S" came back as "LMS") |
| 184, 220, 136 | digits in the script; the voice reads them as numbers |

## The film's words

- "The guides" in the narration are the 136 pages of `content/docs`, the folder that fills two
  tabs, Guides and Launchpad (FIG. 1 shows it); "Guides" with a capital is the tab (110 pages).
  So "a guide page" (08), "each guide" and "all 136 of them" (09) and "one folder of guides"
  (10) all mean that folder's pages.
- 08 says "A guide page has two buttons": true of 135 of the 136; the home has neither, and the
  frame says so on screen.
- 10, "One folder of guides makes all of this": the guide pages, the one Search box (it indexes
  only that folder), their markdown and llms files, and the pages Ask AI searches all come from
  the `source` loader over `content/docs` (`src/lib/source.ts`; imported by
  `src/app/docs/[[...slug]]/page.tsx`, `src/app/api/search/route.ts`, `src/app/llms.txt/route.ts`,
  `src/app/llms-full.txt/route.ts`, `src/app/llms.mdx/docs/[[...slug]]/route.ts`,
  `src/app/api/chat/route.ts`).
