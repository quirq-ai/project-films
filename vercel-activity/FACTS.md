# vercel-activity: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked against the code (quirq-ai/vercel-activity at
89336e0d5d21754b44f11ab3bc09ad7f76ac470a, 2026-10-23 20:38:04 UTC, "Show only workspace
projects; add account and domains page", read only in `.src/vercel-activity/`), its README,
GitHub's public API read without any token, or one LOCAL RUN of that code on this machine on
10 Dec 2026 (times in UTC; it was 11 Dec in local time). Each fact names where it was
checked (`path:line` in `.src/vercel-activity/`, a command and its output). When this file
and the README disagree, this file follows the code.

No live deployment was found on 11 Dec 2026 (vercel-activity.vercel.app is someone else's
site), so the film claims nothing about one and never shows that site. No Vercel login,
token, CLI session or connector was used, and the Vercel API was never called: every Vercel
request in the local run went to a stand-in on 127.0.0.1 that serves made-up data.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Repos in the real workspace.json | 7: quirq-ai/quirqy, quirq-ai/xo, quirq-ai/space-hub, quirq-ai/qq, sharmasuraj0123/xo-coworker, quirq-ai/vercel-activity, quirq-ai/github-activity | `workspace.json:3-11` |
| Those seven repos are public | all seven answer `"private": false`, 10 Dec 2026 22:37:51 UTC | anonymous `curl -s https://api.github.com/repos/<org>/<repo>` for each (no token; responses kept in the scratch folder, `gh/*.json`) |
| Fields per deploy that a page can receive | 8: project, state, production, createdAt, durationMs, branch, sha, message | `src/lib/activity.ts:10-19` (`PublicDeployment`); `:250-265` (`toPublic` fills exactly these) |
| Never shown | env vars, preview/`*.vercel.app` URLs, inspector links, team or user IDs, creator usernames, commit authors/emails, private repo names, logs (8 items) | `README.md:34-35` |
| Commit sha on the page | first 7 characters | `src/lib/activity.ts:261` (`sha.slice(0, 7)`) |
| Feed | the 40 newest deploys of the last 30 days | `src/lib/activity.ts:66-67`, `:221`, `:272` (sort, newest first), `:310` (`slice(0, FEED_SIZE)`) |
| Card domain | the shortest custom domain; `*.vercel.app` aliases are dropped | `src/lib/activity.ts:192-201` (`customDomains`), `:279` (`customDomains(p)[0]`) |
| Caches | `/`: `cacheLife({ stale: 60, revalidate: 300, expire: 3600 })`; `/account`: `{ stale: 60, revalidate: 900, expire: 86400 }`; the GitHub check: `cacheLife("hours")` | `src/lib/activity.ts:215`, `:317`, `:163`; `next build` route table in the local run: `/  5m  1h`, `/account  15m  1d` |
| API base | `process.env.VERCEL_API_BASE ?? "https://api.vercel.com"` | `src/lib/activity.ts:64` (what made the local run possible without touching the code) |
| Stack | Next.js 16.4.3, React 19.3.0, `server-only` | `package.json:12-15` |
| The repository's GitHub description | "Public dashboard of Vercel deployment activity for the projects deployed from our workspace" (no full stop) | anonymous `GET /repos/quirq-ai/vercel-activity`, 22:37:51 UTC; created 2026-10-23T20:38:29Z |

## What it is

"A small public site showing deployment activity for the Vercel projects deployed from our
workspace, plus an `/account` page with the connected Vercel account and its domains."
(`README.md:3-5`). GitHub's description: "Public dashboard of Vercel deployment activity for
the projects deployed from our workspace". One Next.js app; every Vercel and GitHub call is
in `src/lib/activity.ts`, which starts with `import "server-only"` (`:1`) and says "The Vercel
token is read here and never leaves it: pages only receive the allowlisted shapes below."
(`:5-6`). The token goes only into the request header (`:82-84`), and an error never echoes a
response body: "Don't echo the response body: it could carry account details." (`:85`).

## The open (frames 01 and 02)

- "This page is public": the product is "a small public site" (`README.md:3`). The page on
  screen is the LOCAL RUN's, labelled so.
- The private side: the token reads the whole team: all projects (`/v10/projects`, `:119-132`),
  deploys (`/v6/deployments`, `:140-157`), domains (`/v5/domains`, `:327`) and the team
  (`/v2/teams/{id}`, `:325`). The plate's drawers name some of what the README says is never
  shown (`README.md:34-35`), plus projects, deploys and domains, which pass in part. Env vars
  get no line at all: the code never asks for them.
- The two lists: workspace.json decides which projects (`README.md:7-9`;
  `src/lib/activity.ts:134-138`); the allowlisted shapes decide which fields
  (`src/lib/activity.ts:5-6`, `:10-62`).

## Chapter I: what gets through (frames 04 to 07)

- Which projects: `rawProjects = (await allProjects()).filter(inWorkspace);` (`:226`), before
  any deploy is asked for; only those projects' IDs go to `/v6/deployments` (`:227-231`,
  `:143-150`, at most 20 per request, `:142`).
- A row per deploy (`src/app/page.tsx:70-106`): state, project, PROD or PREVIEW, the message
  (or `commit <sha>` when there is none, or "manual deploy" with no sha, `page.tsx:88`), branch
  and short sha, build time (`ready - (buildingAt ?? created)`, `activity.ts:253`, `:259`), and
  age. The message is the first line only, at most 120 characters (`activity.ts:203-207`).
- A card per project (`page.tsx:22-68`): name, framework (or "static", `page.tsx:28`), the
  custom domain (`activity.ts:279`), the GitHub link only for a public repo (`:280`), the
  deploy count and failures (`:282-283`). `*.vercel.app` aliases are dropped because "they
  carry the team slug and are often behind Vercel Authentication" (`:192-193`).
- /account (`activity.ts:315-356`, `src/app/account/page.tsx`): the team's name and creation
  date, "N of M on the account", and every domain on the account with status, DNS provider
  and "Used by"; "Only workspace project names are revealed next to a domain." (`:330`), so
  `usedBy` lists workspace projects only (`:331`, `:337-339`), and the chips under it are the
  workspace projects (`:349`, `account/page.tsx:126`).

## Chapter II: two lists (frames 09 to 12)

- List one, the file: `WORKSPACE_REPOS` is the file's repos in lower case (`:69`); a project
  counts only if it is linked to GitHub with an org and a repo (`:136`) and that
  `org/repo` is in the set (`:137`). The comment: "Only projects linked to a repo listed in
  workspace.json are ever shown." (`:134`). The file's own comment says the same
  (`workspace.json:2`, elided on screen).
- List two, the type: `PublicDeployment` (`:10-19`), eight fields; `toPublic` (`:250-265`)
  copies only those from each raw deploy. The README's never-shown list (`README.md:34-35`) is
  shown beside it in its own order; the film strikes each item as the narration names it.
- One more yes: `isPublicRepo` (`:159-175`). "A repo counts as public only if GitHub says so
  to an anonymous request. Any failure (private → 404, rate limit, network) fails closed."
  (`:159-160`). The request carries only `Accept` and `User-Agent: vercel-activity` headers
  (`:165-167`); a non-2xx answer is false (`:169`); true needs `body.private === false`
  (`:170-171`); a thrown error is false (`:172-174`). The message is shown only when that is
  true or when `SHOW_PRIVATE_COMMIT_MESSAGES === "true"` (`:220`, `:262-263`;
  `README.md:22`, off by default). The card's GitHub link needs the same yes (`:280`).
- The proof: the local run's three commands below ("The proof").

## The local run (10 Dec 2026, UTC)

Everything ran from the scratch folder (`$S` =
`/private/tmp/claude-501/s/507031458872/scratchpad/films/vercel-activity`), on 127.0.0.1
only, with `HOME=$S/home` and `env -i` (no user environment), and stopped afterwards.

1. Scratch copy of the clone: `git -C .src/vercel-activity archive HEAD | tar -x -C $S/app`.
2. Install: `cd $S/app && env -i PATH="$PATH" HOME="$S/home" npm_config_cache="$S/home/.npm"
   npm ci --no-audit --no-fund` (exit 0).
3. The only change to the copy: `app/workspace.json` lists
   `["example-org/example-site", "example-org/example-app", "example-org/example-docs"]`
   instead of the real seven (the original is kept as `$S/workspace.original.json`).
4. The stand-in, `$S/standin.mjs` on port 47521, serves the made-up data in `$S/data.mjs`
   for the paths the code calls (`/v10/projects`, `/v6/deployments`, `/v5/domains`,
   `/v2/teams/{id}`) plus GitHub's `/repos/{org}/{repo}`. All of it is plainly made up:
   - team "Example Team" (`team_example`, slug `example-team`, created 2025-01-01);
   - five projects: example-site (nextjs, repo example-org/example-site, public; aliases
     example.com, www.example.com and two `*-example-team.vercel.app`), example-app (vite,
     example-org/example-app, private; two `*.vercel.app` aliases only), example-docs (astro,
     example-org/example-docs, public; docs.example.com and one `*.vercel.app`), example-blog
     (nextjs, example-org/example-blog, public but not listed; example.net and one
     `*.vercel.app`), example-sandbox (no Git link, no framework);
   - domains example.com (Vercel nameservers, added 2025-02-03) and example.net (its own
     nameservers, added 2025-06-18);
   - 85 deploys over 30 days (example-site 34, example-app 20, example-docs 18, example-blog 8,
     example-sandbox 5). Every record carries a made-up `creator` (`usr_example0001`,
     `example-dev`, `dev@example.com`), a `url` and an `inspectorUrl`; the 80 linked to a
     repo also carry `githubCommitAuthorName` "Example Dev" and `githubCommitAuthorEmail`
     `dev@example.com`. Counted with `node -e` over `deployments(NOW)`: 85 creator emails, 80
     commit author emails.
5. `$S/shim.mjs`, loaded with `NODE_OPTIONS=--import`, sends `https://api.github.com/...` to
   the stand-in, refuses anything bound for `api.vercel.com`, and logs every URL fetched.
6. Build and start (exit 0), with a placeholder in place of a token (the stand-in only logs
   whether a bearer header was present):
   `env -i PATH="$PATH" HOME="$S/home" NEXT_TELEMETRY_DISABLED=1
   NODE_OPTIONS="--import=file://$S/shim.mjs" STANDIN_URL=http://127.0.0.1:47521
   SHIM_LOG=$S/logs/shim-build.log VERCEL_API_BASE=http://127.0.0.1:47521
   VERCEL_TOKEN=none-local-stand-in VERCEL_TEAM_ID=team_example ./node_modules/.bin/next build`,
   then the same with `next start -p 47522 -H 127.0.0.1` (shim log `shim-start.log`, empty:
   both pages were prerendered at build). Route table: `/  5m  1h`, `/account  15m  1d`.
7. The stand-in's log of the build (verbatim, `$S/logs/standin.log`):

   ```
   2026-12-10T22:54:11.015Z start NOW=2026-12-10T22:54:00.000Z deploys=85 projects=5
   2026-12-10T22:54:22.782Z GET /v10/projects ?teamId=team_example&limit=100 auth=bearer -> 5 projects
   2026-12-10T22:54:22.784Z GET /v5/domains ?teamId=team_example&limit=100 auth=bearer -> 2 domains
   2026-12-10T22:54:22.784Z GET /v2/teams/team_example auth=bearer -> 200
   2026-12-10T22:54:22.877Z GET /v6/deployments projectIds=prj_example_site,prj_example_app,prj_example_docs since=2026-11-10T22:54:22.757Z limit=100 auth=bearer -> 72 deploys
   2026-12-10T22:54:22.887Z GET github /repos/example-org/example-site auth=none -> 200
   2026-12-10T22:54:22.896Z GET github /repos/example-org/example-app auth=none -> 404
   2026-12-10T22:54:22.897Z GET github /repos/example-org/example-docs auth=none -> 200
   ```

   The deploys request named three project IDs, not five ("3 project IDs, not 5" in F09).
   The shim log shows the same requests and the three GitHub checks rewritten to the stand-in;
   nothing was refused. One request left the machine outside the shim: `next/font/google`
   (`src/app/layout.tsx:2`) downloads the Geist fonts at build time, anonymously.
8. Captures, 22:54:31 to 22:54:33 UTC:
   `node scripts/capture.mjs http://127.0.0.1:47522/ local-home-tall --size 1600x3000 --wait 6000`
   and `node scripts/capture.mjs http://127.0.0.1:47522/account local-account --size 1600x1000 --wait 6000`.
   What they show (the page's own numbers for this made-up data): Projects 3; Deploys, last
   7 days 17 (72 in 30 days); Success rate 93% (5 failed); Currently failing 1; cards
   example-site (nextjs, example.com, GitHub, 34 deploys, 2 failed), example-app (vite, no
   domain, no GitHub link, 20 deploys, 2 failed, Error), example-docs (astro, docs.example.com,
   GitHub, 18 deploys, 1 failed); feed rows such as "Add a pricing page" (main, c5940bf, 1m 11s)
   and example-app's "commit b58fcee" (its repo answered 404, so no message). /account:
   Example Team, Team since Jan 1, 2025, 3 of 5 on the account, Active domains 2 of 2,
   example.com used by "example-site, example-docs", example.net used by none (the product
   prints a dash), chips example-app, example-docs, example-site.
9. Privacy check of the served pages (`curl -s` of `/` and `/account`, saved as
   `$S/logs/home.html` and `account.html`): 0 occurrences each of `dev@example.com`,
   `example-dev`, `Example Dev`, `vercel.app`, `vercel.com/`, `team_example`, `usr_example`,
   `dpl_`, `prj_example`, `example-blog`, `example-sandbox`, `example-org/example-app`, the
   private repo's message "Refactor the settings store", `Bearer` and the placeholder token.
10. An earlier run at 22:43 UTC with the same code was stopped to change the made-up aliases;
    its logs are archived in `$S/logs/run1/` and none of its screens is in the film.
11. Stopped once the captures and the proof were final, before the render: the stand-in and
    `next start` (both started for this film); nothing listens on 47521 or 47522 since.

## The proof (frame 12)

Run at 22:54:42 UTC (`$S/logs/terminal-card.txt`), verbatim:

```
$ curl -s "127.0.0.1:47521/v6/deployments?limit=100" | grep -o dev@example.com | wc -l
     165
$ curl -s 127.0.0.1:47522/ | grep -o dev@example.com | wc -l
       0
$ curl -s 127.0.0.1:47522/account | grep -o dev@example.com | wc -l
       0
```

165 = 85 creator emails + 80 commit author emails in the stand-in's 85 deploys (step 4).

## Words the narrator must say right

| On screen | Said | Why |
| --- | --- | --- |
| Vercel | "Versell" | Kokoro read plain "Vercel" with the stress on the first syllable, heard back as "versal" (`src/script.mjs`, SAY) |
| vercel-activity | "Versell activity" | same |
| IDs | "eye dees" | read as one word otherwise |

The hearing check accepts the transcriber's spellings of "Versell" (`src/script.mjs`, ACCEPT).

## Left out

- Anything about a live deployment or a real Vercel account: there is none to show.
- The README's "caches the result for 5 minutes" is true of `/` only; `/account` revalidates
  after 15 minutes. The film says neither (the sibling film covers caching).
- The day chart and the 93% success rate are on screen as the page shows them, but not
  narrated: they are properties of the made-up data, not of the code.
