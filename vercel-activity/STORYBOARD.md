---
format: 1920x1080
duration: 109.008
message: "vercel-activity is a public page of the deploys of our workspace's Vercel projects, cut from a private account by two short lists: workspace.json says which projects, the code's eight fields per deploy say what of them, and a commit message also needs GitHub to call its repo public."
arc: Hook → Promise → I (what gets through) → II (two lists) → Close (callback to the hook)
audience: builders and visitors who follow the workspace's projects; they know what a deploy, a commit and a Vercel project are
mode: automation
---

# vercel-activity · A field guide in plates

**Message.** vercel-activity puts the deploys of our workspace's Vercel projects on a public
page, while the Vercel account behind it stays private. Two short lists decide what crosses:
workspace.json says which projects (three of five in the local run), and the code's eight
fields per deploy say what of them. A commit message needs one more yes: GitHub, asked with
no login, must call the repo public. The proof: the made-up API serves an email address 165
times; the page and /account serve it zero times.

**The spine.** One surveyor frame throughout: the HUD (VERCEL-ACTIVITY · FIELD GUIDE, the
chapter line), the ruler along the bottom with ticks for I, II and fin, numbered figures
(FIG. 1 to 8) whose fig lines carry LOCAL RUN on every screen of the local run. Two running
devices: the gate plate (the account as a locked cabinet, two walls, the page), set up in
F01 and called back in F13; and the HUD counter, which tells the film's numbers as they
change: PROJECTS ON THE PAGE 3, PROJECTS ON THE ACCOUNT 5 and back to 3 in F04, FIELDS PER
DEPLOY 8 in F10 and F11, EMAILS ON THE PAGE 0 at the proof, the page's 3 at the close.

**Brand.** Paper theme: warm paper ground, ink lines, one accent (the link blue) for what
crosses or matters: the padlock, the flow that passes both walls, the three matches, the
callouts, the yes path, the hidden box. Night for chapter II, dawn back to paper for the
close. Display serif for the name, italic serif for callouts, JetBrains Mono for labels and
code. The product's UI appears only inside mounts, as captured. Credit: MADE BY QuirqAI with
the quirq mark.

**Bans.** No mocked or redrawn product UI. No decorative glow, no gradient text. No em or en
dashes in anything this film writes. No real Vercel account, token, team or project
anywhere: every product screen is the local run's made-up data. Nothing about a live
deployment, and never vercel-activity.vercel.app (someone else's site). None of the
sibling's beats (server and token plate, cache dial, no-token page, public-only-twice plate).

**Truthfulness.** Real: every product screen (F01, F02, F04's "Projects 3", F05, F06, F07,
the close's ghost) is the unchanged code at 89336e0 running on this machine on 10 Dec 2026
against a local stand-in for the Vercel API that serves made-up data (FACTS.md, "The local
run"); its only change is a workspace.json listing three made-up repos. F09's workspace.json
and code, F10's type and the README list, and F12's commands and outputs are real, verbatim
(F09 elides the file's long comment and two stretches of code with "…"). Illustrative: the
plates in F01, F04 and F11 are drawings of how the code works; F01's cabinet drawers are a
selection, not the account's schema, and its lines show what passes or stops, not requests;
F04's rows and file restate the stand-in's made-up projects and the scratch workspace.json.
F06's alias columns list what the stand-in serves for each project, typeset (not captured).
Product text in captures: F07's "Used by" cell for example.net is the product's own em dash
(it prints one for an empty list), left in because it is what the callout points at; the
captures also carry the product's "·" and "↗".

**Seams.** Cuts are the engine's chroma spike; the cards (F03, F08) are the engine's. F01 to
F02 cuts from the page beside the account to the same page in the middle, under the name.
Night falls on the F08 card and dawn returns at F13, where the F01 rig comes back as the
callback.

## Frame 1: Public page, private account (0:00.0 to 0:07.9)

- scene: the local run's page (real capture, top of `/`) in a mount at right, labelled THE
  PUBLIC PAGE · LOCAL RUN, MADE-UP DATA; the gate plate engraves at left: the Vercel account
  as a cabinet of drawers, a padlock, two walls numbered 1 (WHICH PROJECTS, workspace.json)
  and 2 (WHICH FIELDS, src/lib/activity.ts)
- duration: 7.89
- transition_in: cut (film start)
- voiceover: "This page is public. The Vercel account behind it is not. Two short lists stand between them."
- src: index.html#s01
- status: done

The page rises first (the hook, inside 0.1 s), named on "public". The cabinet engraves on
"Vercel", locks on "not" (padlock, PRIVATE, lock sound). Wall 1 on "Two", wall 2 on
"lists". On "between them" the flow draws: deploys pass both walls to the page, listed
projects and their domains through wall 1 (accent); unlisted projects stop at wall 1, IDs,
authors and emails, preview URLs and logs stop at wall 2 (ink).

## Frame 2: This is vercel-activity (0:07.9 to 0:16.1)

- scene: the name drawn large over the page (real capture of `/`, wider crop), labelled
  `/` · LOCAL RUN, MADE-UP DATA
- duration: 8.25
- transition_in: cut
- voiceover: "This is vercel-activity: a public dashboard of the Vercel projects deployed from our workspace."
- src: index.html#s02
- status: done

The name outlines on "vercel-activity" and fills; the Projects stat is boxed on "projects";
"deployed from our workspace." in the page's subtitle is underlined on "deployed".

## Frame 3: Chapter I · What gets through (0:16.1 to 0:18.7)

- scene: chapter card, gloss "deploys · cards · the account"
- duration: 2.6
- transition_in: cut
- voiceover: none
- src: index.html#s03
- status: done

## Frame 4: Five in, three out (0:18.7 to 0:27.9)

- scene: FIG. 1 · FIVE IN, THREE OUT · LOCAL RUN. Plate "account": the stand-in's five
  made-up projects, the scratch workspace.json (three made-up repos; "the real file lists 7
  repos"), and at right the page's real "Projects 3" (tight crop of the capture)
- duration: 9.21
- transition_in: cut
- voiceover: "Our local run feeds it a made-up account of five projects. Three come from the workspace, so the page shows three."
- src: index.html#s04
- status: done

HUD to PROJECTS ON THE ACCOUNT 5 on "five". On "Three" the three matches draw into the
file; on "workspace" example-blog stops (NOT LISTED) and example-sandbox stops (NO GIT
LINK); on "page" the way out reaches the page; the 3 is ringed and the HUD returns to
PROJECTS ON THE PAGE 3 on the last "three".

## Frame 5: A row per deploy (0:27.9 to 0:38.2)

- scene: FIG. 2 · THE DEPLOY FEED · LOCAL RUN. The real feed (seven rows of the capture)
- duration: 10.21
- transition_in: cut
- voiceover: "Each deploy becomes one row: did it work, which commit, how long it built. A private repo gets a hash instead of a message."
- src: index.html#s05
- status: done

The first row is boxed on "row"; its state ringed on "work" (did it work), its message and
sha on "commit" (which commit), its build time on "built" (how long it built). On "hash"
example-app's "commit b58fcee" is boxed with a paper tag: "a private repo: the hash, no
message".

## Frame 6: A card per project (0:38.2 to 0:48.0)

- scene: FIG. 3 · PROJECT CARDS · LOCAL RUN. The real three cards; under each, the aliases
  the stand-in serves for that project (typeset, made up), and the reference line
  "customDomains(): drop *.vercel.app, keep the shortest · src/lib/activity.ts:192-201"
- duration: 9.83
- transition_in: cut
- voiceover: "Each project gets a card, with its custom domain. Vercel's own addresses carry the team's slug, so they are left out."
- src: index.html#s06
- status: done

On "custom" the cards' domains are ringed and the custom aliases appear (ON THE CARD, and
www.example.com "custom, longer"); on "Vercel's own addresses" the `*.vercel.app` aliases
appear, with "no custom domain, so the card shows none" under example-app; "example-team"
in each is underlined on "team's slug"; they are struck and dimmed on "left out".

## Frame 7: The account page (0:48.0 to 0:56.5)

- scene: FIG. 4 · THE ACCOUNT PAGE · LOCAL RUN. The real /account of the made-up account
- duration: 8.55
- transition_in: cut
- voiceover: "A second page shows the account: its name, its domains, and only workspace projects beside them."
- src: index.html#s07
- status: done

"Example Team" boxed on "name" (its name), the domains table on "domains" (its domains),
example.com's "example-site, example-docs" ringed on "only", the workspace chips boxed on
"workspace", and on "projects" example.net's empty Used by cell (the product's dash) with
"example.net's only project is off the list".

## Frame 8: Chapter II · Two lists (0:56.5 to 0:59.1)

- scene: chapter card at dusk, gloss "a file · eight fields · one check"
- duration: 2.6
- transition_in: cut
- voiceover: none
- src: index.html#s08
- status: done

## Frame 9: The first list (0:59.1 to 1:07.8)

- scene: FIG. 5 · THE FIRST LIST · workspace.json. Code cards: the real workspace.json (12
  lines, the comment elided) and src/lib/activity.ts lines 69, 134 to 138 and 226; the note
  "LOCAL RUN · the stand-in was asked for the deploys of 3 project IDs, not 5"
- duration: 8.69
- transition_in: cut
- voiceover: "The first list is a file of GitHub repos. A Vercel project appears only if it is linked to one of them."
- src: index.html#s09
- status: done

The seven repos are bracketed on "GitHub repos" (7 REPOS); the code card rises on
"Vercel"; `p.link?.type !== "github"` is underlined on "linked", the set lookup on "one of
them".

## Frame 10: Eight fields (1:07.8 to 1:17.8)

- scene: FIG. 6 · THE SECOND LIST · src/lib/activity.ts. PublicDeployment (lines 10 to 19)
  with its fields numbered 1 to 8; beside it NEVER SHOWN · README.md:34-35, the README's
  eight items
- duration: 10.01
- transition_in: cut
- voiceover: "The second is in the code: eight fields per deploy. No preview links, no IDs, no authors or emails, no logs."
- src: index.html#s10
- status: done

The numbers pop on "eight" and the HUD turns to FIELDS PER DEPLOY 8. Each named item is
struck on its word (preview, links, IDs, authors, logs); the three not named (env vars,
creator usernames, private repo names) strike together after "logs".

## Frame 11: One more yes (1:17.8 to 1:27.5)

- scene: FIG. 7 · ONE MORE YES · src/lib/activity.ts:159-175. Plate "check": one deploy's
  meta (sha and branch shown, the message "needs one more yes"), the question PUBLIC?,
  api.github.com (GET /repos/{org}/{repo}, headers: Accept and User-Agent only), SHOWN and
  HIDDEN, and SHOW_PRIVATE_COMMIT_MESSAGES=true skips the question · off by default
- duration: 9.71
- transition_in: cut
- voiceover: "A commit message needs one more yes. GitHub, asked with no login, must call the repo public. Any error hides it."
- src: index.html#s11
- status: done

The message row is underlined on "yes"; the request draws on "asked" and NO TOKEN shows on
"no login"; the yes path (200, private: false) on "public"; the failure paths (404 · RATE
LIMIT · NETWORK ERROR, any failure fails closed) on "error"; HIDDEN is ringed on "hides".

## Frame 12: None on the page (1:27.5 to 1:35.3)

- scene: FIG. 8 · THE PROOF · LOCAL RUN. Terminal card, title LOCAL RUN · :47521 THE
  STAND-IN API, MADE UP · :47522 THE PAGE, with the three real commands and outputs
- duration: 7.75
- transition_in: cut
- voiceover: "In our local run, every made-up deploy carries an email address. The page shows zero."
- src: index.html#s12
- status: done

The first command types on "local"; 165 counts up on "email" (THE API · 85 DEPLOYS: 85
CREATORS, 80 COMMIT AUTHORS); the page's two commands type on "address" and "page"; both
zeros are underlined on "zero" and the HUD turns to EMAILS ON THE PAGE 0.

## Frame 13: Close (1:35.3 to 1:49.0)

- scene: dawn; the F01 rig returns (gate plate and page); then the name, the repository's
  own description, the address github.com/quirq-ai/vercel-activity, MADE BY QuirqAI
- duration: 13.71
- transition_in: cut
- voiceover: "A private Vercel account, two short lists, one public page. vercel-activity: our workspace's deploys, and nothing more."
- src: index.html#s13
- status: done

The cabinet is ringed on "private", the walls on "two", the page on "public". On
"vercel-activity" the rig falls back to a ghost and the name draws and fills; the
description lands on "workspace's"; the address on "deploys"; the credit settles after the
line; three seconds of stillness while the music resolves.
