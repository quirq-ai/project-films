# quirq.dev (quirq-ai/website): the facts

The single source of truth for the narrator, the plates and every on-screen label. Checked on
10 December 2026 against the shallow clone in `.src/website` (default branch `main`, head
`d2f2306`, "Hide the blob avatar until quirqy is reintroduced (#27)"), GitHub's public API, and
the live site at https://www.quirq.dev, opened without signing in. Paths below are in
`.src/website/`; "scratch" files are in this session's scratchpad (`website-film/`). When this
file and a README disagree, this file follows the code.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Public repositories in quirq-ai | 58 (none archived, 2 forks) | `GET api.github.com/orgs/quirq-ai/repos?type=public&per_page=100`, 10 Dec 2026 07:51 UTC (scratch `live-repos.json`); the live Home window says 58 Repos (capture `home`) |
| Apps in the catalog | 58 | live Home window "58 Apps", "Your apps 58" (capture `home`); `buildQuirqApps` run on the live list gives 58 (scratch `sim/sim.mjs`) |
| Desktop icons | 17 (9 in the left column, 8 in the right) | live desktop (capture `desk`); `isDesktopApp` on the live list gives 17; the live Home window's "17 Live" counts the same apps (`src/components/HomeBase/index.tsx:147,220`) |
| Apps without an icon | 41 (58 less 17) | same run |
| Icons that frame their site at `/launch/<repo>` | 3: Docs, research, wiki | same run: launch mode `window`, their origins are in `frameOrigins` (`quirq.apps.json:4-9`) |
| Icons that open their repository window | 14 | same run: launch mode `external` (`src/components/Desktop/index.tsx:19-39`) |
| Committed snapshot | 34 repositories, fetched 13 Oct 2026 14:57 UTC | `src/data/quirq-repositories.json` (`fetchedAt` 2026-10-13T14:57:54.884Z) |
| Mapping entries | 35 | `quirq.apps.json:17` `repositories` (counted with node) |
| Glyphs | 42 | `scripts/lib/quirq-catalog.mjs:17` `QUIRQ_ICONS` (counted with node) |
| Colours | 11 | `scripts/lib/quirq-catalog.mjs:3` `QUIRQ_COLORS` |
| Live refresh | every 5 minutes | `src/lib/quirqLiveApps.ts:14` `REFRESH_MS = 5 * 60 * 1000`; README.md:67 |
| Production deploys | 25, 5 Oct 2026 12:11 UTC to 14 Oct 2026 00:54 UTC | `GET api.github.com/repos/quirq-ai/website/deployments?per_page=100`: 92 deployments, 25 `Production` (all by `vercel[bot]`) and 67 `Preview` (scratch `deployments.json`) |
| Postsubmit CI | 25 runs for the 24 pushes from 8f6988a to d2f2306, all `success` (94c138f ran twice) | `GET .../actions/runs?branch=main&event=push` (scratch `runs.json`) |
| Search destinations | 61 (Home base, Projects, 58 apps, Edit) | live search overlay (capture `search`, "61 destinations") |
| Windows in the recordings | 1, then 2 | the dock badge in `open-docs.mp4` and `open-second.mp4` |

## Live site versus the clone

The live site serves the clone's `main`:

- The newest GitHub deployment to `Production` is `d2f2306` (state `success`, 14 Oct 2026
  00:54:51 UTC), the clone's head. `main` has had no commit since.
- The live bundles carry the same snapshot `fetchedAt` (2026-10-13T14:57:54.884Z) as
  `src/data/quirq-repositories.json`, and none of the "Personalize" code that `d2f2306`
  removed.
- `https://quirq.dev` answers 308 to `https://www.quirq.dev/`; the page is served by Vercel
  (`server: Vercel`) with `content-security-policy: frame-src https:; frame-ancestors 'self'`,
  the header in `vercel.json:11-12` (scratch `headers.txt`, `headers-www.txt`).

One difference by design: the desktop lists the organization live (below), so on 10 Dec it
shows 58 repositories and 17 icons where the committed snapshot has 34 repositories and 6
icons. The film shows the live numbers, dated.

## What it is

"Everything quirq builds. One little space." (README.md:7, and the Home window under the
greeting, `src/components/HomeBase/index.tsx:213`.) "A desktop for the apps, experiments,
tools, and open source projects in the quirq GitHub organization." (README.md:9.) A Gatsby 4,
React 18 and Tailwind site whose desktop interface adapts components and artwork from
PostHog/posthog.com (README.md:30; LICENSING.md:3-5, 28-30: the inherited desktop interface and
artwork stay under PostHog's notice). `quirq.projects.json:67` calls it "This site: the quirq
Home base, deployed by Vercel on every push to main."

## How it works, end to end

**1. The list.** The visitor's browser reads the organization's public repositories from
GitHub's REST API, `https://api.github.com/orgs/${organization}/repos?type=public&per_page=100&sort=full_name`
(`src/lib/quirqLiveApps.ts:6,13`), and again every five minutes (`:14`; README.md:67). Built
pages start from the committed snapshot `src/data/quirq-repositories.json`; builds do not fetch
GitHub (README.md:65). Public, non-archived repositories and forks are included, `.github` too
(README.md:69; `quirq.apps.json:10-16`).

**2. An app from each repository.** `buildQuirqApps(snapshot, config)` (the live list goes in as `buildQuirqApps(merged, quirqConfig)`, `src/lib/quirqLiveApps.ts:100`)
(`scripts/lib/quirq-catalog.mjs:355-441`) drops hidden, excluded and archived repositories, then
gives each one a path (`/apps/<repo>` unless the mapping names one, `:383`), a glyph (the
mapping's `icon`, else `folder`, `:411`), a colour (the mapping's `color`, else one picked from the
letters of its name, `:351-353,412`) and a launch URL (the mapping's `launchUrl`, else the
repository's homepage on GitHub, `:396`). A launch URL whose origin is not in `frameOrigins`
opens externally (`:398-403`). Featured apps sort first (`:435-440`).
Example, `quirq.apps.json:36-45`: `"docs"` has `"icon": "document"`, `"color": "blue"`,
`"launchUrl": "https://docs.quirq.dev/docs/start"`. `book` has no entry: glyph `folder`, colour
`green` from its name, launch URL `https://book.quirq.dev/` from GitHub.

**3. The icons.** `isDesktopApp = (app) => Boolean(app.launchUrl)`
(`scripts/lib/quirq-catalog.mjs:448`): only apps with a website get a desktop icon; every app
stays in Home base, search and the menus (`:443-447`). Featured apps (up to six) lead the left
column and the rest split evenly between the two columns (`src/components/Desktop/index.tsx:41-63`).
Each icon is `QuirqAppIcon`: the glyph in the original desktop's beveled glass
(`src/components/QuirqAppIcon/index.tsx:19-44`).

**4. A window.** An icon is a link with `state: { newWindow: true }`
(`src/components/OSIcons/AppIcon.tsx:57`). It goes to `/launch/<repo>` (`src/lib/quirqApps.ts:47-50`)
or, for an app that cannot be framed (launch mode `external`, a shared host, GitHub), to its
repository window at its path (`src/components/Desktop/index.tsx:19-39`). Every page element
passes through `updatePages` (`src/context/App.tsx:1209`): the window's key is the address
(`:852`, `const windowKey = element.props.location.pathname.replace(/\/$/, '') || '/'`); an open window comes to the front (`:986-988`, `bringToFront`);
a new one is added with `zIndex: windows.length + 1` (`:896,1013`). Open windows share one row
(`src/components/Wrapper/index.tsx:18`).

**5. Framing.** A launch window frames a trusted origin at once (`frameOrigins`: docs,
quitter, research and wiki on quirq.dev, `quirq.apps.json:4-9`;
`src/templates/quirq-launch.tsx:64-70`). For any other page it asks `/api/frame-check`, the site's
only server code, which reads a page's status and headers, never its body
(`src/api/frame-check.ts:7-11`). A page that refuses shows "Oops, it's incompatible" with an Open
in new tab button (`src/templates/quirq-launch.tsx:40-42,175-179`). GitHub and shared hosts such as
`vercel.app` are refused without asking (`src/lib/frameCheck.ts:25,32,114-132`).

**6. The dock.** Home (`/`), Projects (`/projects`), Edit (`/display-options`), Search apps and
Open windows (`src/components/Dock/index.tsx:113-145`); Open windows shows a count badge and a
panel listing the open windows (capture `win-panel`).

**7. From a push to the live site.**
- CI: `.github/workflows/qq-website-postsubmit.yml`, generated by qqcfg from
  quirq-ai/infra-config (`:1-2`), runs on `push` to `main` (`:6-8`): drift check (`:45`),
  `npm install --global pnpm@10 && pnpm install --frozen-lockfile` (`:61`), `pnpm build`
  (`:63`; its prebuild runs `pnpm apps:check && pnpm projects:check`, `package.json:33`),
  `pnpm test` (`:66`), result sink (`:79-86`). It deploys nothing (`infra/repo.toml:15-17`).
- Deploy: the repository holds Vercel's build settings, `vercel.json:3-5`
  (`"framework": "gatsby"`, `"buildCommand": "pnpm build"`, `"outputDirectory": "public"`), and
  `docs/development.md:46-54` says to import `quirq-ai/website` on Vercel. The trigger itself lives
  in Vercel's GitHub app, not in a file here: `infra/repo.toml:15-17` notes that the app
  deploys a preview of each pull request and that the production target "is not verified from
  here, so qq deploys nothing".
- **"Deployed on every push to main", verified:** the repository's own config does not state it
  (only `quirq.projects.json:67` does, in prose), so it was checked against GitHub's records.
  `main` has 27 first-parent commits (scratch `main-commits.tsv`, `parents.tsv`). Each of the 25
  from `48a073c` (5 Oct 2026) to `d2f2306` (14 Oct 2026) has exactly one `Production`
  deployment by `vercel[bot]`, created minutes after the commit (scratch `prod-deploys.tsv`). The
  two before them, the initial commit `5253c24` and `2b9b1e2` (both 5 Oct, before Vercel was
  connected), have none. So the film says Vercel's GitHub app puts each push live, and counts 25
  deploys "so far".

## The 25 production deploys (UTC, for the plate's timeline)

2026-10-05 12:11, 18:13, 19:16; 10-06 17:04, 17:17; 10-07 01:04, 18:25; 10-08 16:00, 18:50, 20:39,
21:26; 10-09 01:05, 09:48, 12:51, 18:14, 20:03, 22:42; 10-10 09:22; 10-12 10:30; 10-13 09:17,
12:48, 15:22, 15:28; 10-14 00:07, 00:54.

## Screens (all live, www.quirq.dev, 10 Dec 2026, no sign-in)

- `desk`: the desktop (17 icons, the organization's profile README on the background, the dock);
  its two icon columns return as the close's ghost.
- `home`: the Home window (17 Live, 58 Apps, 58 Repos; "Your apps 58").
- `open-docs.mp4` and `win-docs`: a click on Docs opens `/launch/docs`, docs.quirq.dev framed;
  the dock badge reads 1.
- `open-second.mp4` and `win-two-web`: a click on the website icon opens its repository window
  beside Docs; the badge reads 2.
- Not used: `search`, `search-wi`, `projects`, `win-panel`, `win-two`, `desk-v1`.

Recorded with `scripts/capture.mjs` and `../scripts/shoot.mjs`. No email, token or private
data is visible in any frame used.

## Words the narrator must say right

- quirq: "kwirk" (SAY); the transcriber writes "quirk" (ACCEPT).
- quirq.dev: "kwirk dot dev".
- Vercel: "Ver-sell"; the transcriber writes "Vercell's" for "Vercel's" (ACCEPT).
- Docs, dock, site: homophones the transcriber spells "docks", "doc", "sight" (ACCEPT).

## Left out

- The PostHog analytics proxy (`vercel.json:21-23`) and the Projects window's phases: real,
  but not part of this minute.
- The linked apps themselves: this website does not deploy them (`docs/development.md:54`).
