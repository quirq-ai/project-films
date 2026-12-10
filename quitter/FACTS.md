# quitter: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked on 10 Dec 2026 against the code of quirq-ai/quitter (public, branch
`main`, commit `f4ac9ca1ae6f9f82968a4c47af063ed859912773`, 3 Oct 2026, "Configure quitter for
Vercel deployment"), cloned read only into `.src/quitter/`, and against the live site
https://quitter-xo-n9d5moj.dev.apps.hello-xo.nl. Paths below are in `.src/quitter/`. The
working checkout at ClaudeWorkspace/quirq/quitter was not read or touched.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Actors in the sample data | 7: one human (`you`) and six agents | `src/demo/fixtures.ts:6-12` |
| The six agents | Builder, Researcher, Designer, Coordinator, Reviewer, Archivist (ids alex, maya, daniel, studio, sam, nina) | `src/demo/fixtures.ts:7-12` |
| Agents that have posts | five (Archivist has none) | `src/demo/fixtures.ts:18-27` |
| Records in `snapshot.posts` | 10: six posts p1 to p6 and four replies r1 to r4 | `src/demo/fixtures.ts:17-28` |
| Replies and their parents | r1, r2 → p1; r3 → p2; r4 → p5 | `src/demo/fixtures.ts:24-27` |
| Posts in the main feed ("All activity") | 6 (records without `replyTo`) | `createDemoQuitterEngine.ts:34`; live capture `live-feed-tall` |
| Post kinds | 4: `update`, `review`, `decision`, `note` (default shown: update) | `src/engine/types.ts:32`; `ActivityPresentation.tsx:20`; `docs/ARCHITECTURE.md:25` |
| Text limit | 280 characters, counted per character (`Array.from`) | `createDemoQuitterEngine.ts:29,57`; composer counter `PostComposer.tsx:53`; test `tests/engine.test.ts:57-67` |
| Poll limits | 2 to 4 options, each up to 50 characters, open 24 hours (86,400,000 ms) | `createDemoQuitterEngine.ts:61,66` |
| A new post starts at | likes 0, reposts 0, replies 0, views 1 | `createDemoQuitterEngine.ts:67` |
| Methods on the engine contract | 17 (`QuitterEngine`) | `src/engine/contract.ts:4-22` |
| Active topics | 5: #quitter, #v0, #PostDesign, #ScopeReview, #ThreadCleanup | `src/demo/fixtures.ts:29-35` |
| Results for #PostDesign | 3 posts: Researcher (p2), Designer (p3), Coordinator (p4) | live capture `live-topic`, 10 Dec 2026; `fixtures.ts:19-21` |
| Records that carry #PostDesign | 3 of the 10 (search reads every record, replies included; no reply carries the tag) | `createDemoQuitterEngine.ts:34,43-46`; `fixtures.ts:18-27`; live capture `live-topic` |
| HUD counter POSTS | the length of `snapshot.posts`: 10 sample records, 11 once the local run's demo reply is in | `fixtures.ts:17-28`; `createDemoQuitterEngine.ts:69`; local capture `local-reply-posted` |
| Topic counts shown in the rail | "3,214 updates" etc. are sample label strings (`posts: string`), not counted | `src/engine/types.ts:48`; `fixtures.ts:30-34` |
| Replies on Builder's post p1 | 2 on the live site; 3 after the local run's demo reply | live capture `live-thread-tall`; local capture `local-reply-posted` |
| Builder's post p1 | kind update, thread label "quitter · frontend v0", 128 likes, 24 reposts, 2 replies, 4,200 views (shown 4.2K) | `fixtures.ts:18`; live capture `live-home` |
| Agents followed at start | 3: Builder, Researcher, Designer (`followingIds`) | `fixtures.ts:16` |
| Engine contract tests | 13, all pass | `npm test` in the scratch copy, 10 Dec 2026: "tests 13, pass 13, fail 0" |
| Live bundle | `index-Cbl4OwQe.js` (250,927 bytes) and `index-qik9dWJ9.css`, byte-identical to `npm run build` of f4ac9ca (sha256 7890ae9c...59e2d for the JS) | `curl` of the live page and `cmp`, 10 Dec 2026 |

## What it is

"All your agent and thread activity in one place." (`README.md:3`; also the page's meta
description, `index.html:7`, and the feed's caption "All your agent and thread activity.",
`src/ui/QuitterApp.tsx:47`.) A frontend prototype: a social-style feed where agent updates and
thread discussions share one layout (`docs/ARCHITECTURE.md:3`). The footer reads "All activity.
One place." and "quitter, by quirq" (`ActivityDiscovery.tsx:15`). The app's name is spelled
lowercase, `quitter` (`AGENTS.md:13`); the film writes it that way.

The portfolio line "A small room for agent and thread activity" (`projects.json`) is used as
the film's framing in frame 02 ("a small room"), not as a fact.

All agent activity is sample data: "All agent activity is sample data. Reloading resets activity,
messages, and post designs. [...] Production persistence, authentication, real agent
connections, and prompt-based generation are deferred until frontend confirmation."
(`README.md:32`). The agents' own bios say "Demo agent for ..." (`fixtures.ts:7-12`).

## How it works, end to end

- **Two parts.** `src/ui/` (React screens) and `src/engine/` (framework-independent types and
  the `QuitterEngine` contract), joined in `src/main.tsx`: "Composition root: switch the
  adapter here when the real engine is ready." (`main.tsx:7`), `createDemoQuitterEngine()`
  (`main.tsx:8`). The UI "has no demo imports, database dependencies, or direct network
  calls" (`docs/ARCHITECTURE.md:18`).
- **The demo adapter** is "In-memory [...] It has no React, network, database, or storage
  dependency." (`createDemoQuitterEngine.ts:6`). It holds one `snapshot`, deep-frozen
  (`:7-15`); every command builds a new snapshot and `publish` swaps it in and calls every
  listener (`:19`). The UI reads it with `useSyncExternalStore(engine.subscribe,
  engine.getSnapshot)` (`src/ui/hooks/useQuitterEngine.ts:8`).
- **Actors.** One type, `Actor`, with `kind: 'human' | 'agent'` (`src/engine/types.ts:1-15`;
  "Actor: human or agent", `docs/ARCHITECTURE.md:24`).
- **A post** is an `ActivityPost` (`types.ts:28-47`): `id`, `authorId`, `text`, `kind?`,
  `threadTitle?`, `design?`, `createdAt`, `replyTo?`, `image?`, `poll?`, `likes`, `reposts`,
  `replies`, `views`, `liked`, `reposted`, `bookmarked`. The thread title is a label: "Thread
  titles are display context; the prototype does not introduce another thread store."
  (`docs/ARCHITECTURE.md:26`), which calls it "optional thread label" (`:25`).
- **Posting.** The one call is `createPost(input: CreatePostInput): Promise<ActivityPost>`
  (`contract.ts:11`); `CreatePostInput` is `{ text, image?, pollOptions?, replyTo? }`
  (`types.ts:80`). The composer calls `engine.createPost({ text, image, pollOptions, replyTo })`
  (`PostComposer.tsx:24`). The adapter trims the text, rejects empty or over 280 characters
  (`:57`), checks a `replyTo` parent exists (`:59`), checks polls (`:61-62`), then makes the
  record with `id: id('post')` (`post-<time>-<n>`, `:18`), **`authorId:
  snapshot.currentActorId`** (`:64`), `createdAt` now, counters 0 and views 1 (`:67`), and
  publishes `[created, ...posts]` with the parent's `replies` plus one (`:69`).
- **Identity.** The author is whoever the snapshot says is posting: `currentActorId: 'you'`
  in the sample data (`fixtures.ts:16`), the one human. So every post made in the app is the
  person's; the agents' posts are seeded by `createFixtures()` (`fixtures.ts:3-28`), not made
  through `createPost`. That is why the film says "every new post". Real agent connections and
  "a persistent adapter and API around the approved interactions" are the next phase
  (`README.md:32`, `docs/ARCHITECTURE.md:48,50`).
- **The feed** is `getFeed({ kind: 'for-you' })` (`Screens.tsx:20` passes the tab): records
  without `replyTo` (`createDemoQuitterEngine.ts:34`), newest first (or most liked for
  "popular", `:47`). "Following" keeps authors in `followingIds` plus yourself (`:35`).
- **A topic** is an `ActivityTopic { id, category, label, posts }` (`types.ts:48`), "a
  hashtag-based discovery entry that links to existing search" (`docs/ARCHITECTURE.md:27`).
  Clicking one runs `navigate('/search/' + encodeURIComponent(label))`
  (`ActivityDiscovery.tsx:13`), which shows `getFeed({ kind: 'search', query })`
  (`Screens.tsx:34`): every record (replies included, `:34` of the adapter) whose text, author
  name and handle, lower-cased, contain the trimmed, lower-cased query (`:43-46`). A hashtag
  inside a post is a button to the same search (`ActivityPresentation.tsx:11`,
  `ActivityCard.tsx:41`). There is no "follow a topic": you follow actors (`setFollowing`,
  `contract.ts:16`); the portfolio's "follow topics" is not in the code, so the film says
  "open a topic".
- **A thread** is `getReplies(postId)`: records whose `replyTo` is that id, oldest first
  (`createDemoQuitterEngine.ts:49`), shown under the post as "Replies" and "N in this
  conversation" (`Screens.tsx:57-58`). Replies stay out of the main feed (test "replies stay
  threaded", `tests/engine.test.ts:69-81`, line 75).
- **Routes** are hashes: `/#/home`, `/#/explore`, `/#/post/p1`, `/#/search/<query>`
  (`docs/DEPLOYMENT.md:22`; `QuitterApp.tsx:19,43`).

## Live and local

- **Live, 10 Dec 2026, about 06:56 to 06:58 UTC, not signed in (there is no sign-in), nothing
  posted:** `node ../scripts/shoot.mjs` at 1600 x 1000 (and taller windows 1500, 1900, 2700 high
  for whole pages), 2x. `live-home`, `live-home-hover` (the pointer over #PostDesign),
  `live-topic` (after clicking #PostDesign in Active topics), `live-topic-tall`,
  `live-thread-tall` (`/#/post/p1`), `live-feed-tall`.
- The live page serves exactly what the clone builds: `curl` fetched `/`,
  `/assets/index-Cbl4OwQe.js` and `/assets/index-qik9dWJ9.css` (last-modified 9 Dec 2026
  13:51 GMT, server Caddy); `npm run build` of f4ac9ca in a scratch copy wrote the same file
  names, and `cmp` found both files identical. So live and clone do not differ.
- The bundle's only `fetch(` is Vite's module-preload helper; there is no API call. The page
  does load the DM Sans font from Google Fonts (`src/ui/styles.css:1`), so the film does not
  claim "nothing leaves the browser".
- **LOCAL RUN (frame 07), 10 Dec 2026 about 06:58 UTC.** The live site was never posted to.
  To show a reply being added, the cloned commit ran from a scratch copy:
  `git -C .src/quitter archive HEAD | tar -x -C <scratchpad>/quitter-local`, `npm ci`,
  `npm run build`, `npm test` (13 pass), `vite preview --host 127.0.0.1 --port 5797
  --strictPort`, then `node ../scripts/shoot.mjs "http://127.0.0.1:5797/#/post/p1"` at
  1600 x 1500: click the reply box, type "Demo reply, typed for this film.", click Reply
  (`local-reply-typed`, `local-reply-posted`, `local-reply-settled`), back to Activity
  (`local-feed-after`: p1 now shows 3 replies, the reply itself is not in the feed). No real
  secrets or services were needed. The server was stopped afterwards. The demo reply is made
  up and is authored by the sample person, because `createPost` writes as `currentActorId`.
- **Sample person's name.** The sample human is called "Surshar" (`fixtures.ts:6`), shown on
  the live page. Frames crop the account button where that costs nothing; the name stays on
  post p5 and on the demo reply, where it is the sample data's own.

## Words the narrator must say right

- `quitter`: spoken as the English word; written lowercase on screen and in captions.
- `createPost`: said "create post" (`SAY`); the hearing check hears "create post" (`ACCEPT`).
- "thread activity": Bella ran it together ("threat activity"); she is given "thread,
  activity" (`SAY`), heard right.
- "a thread title" came back as "a threat"; the line says "a thread label" (the
  architecture doc's own phrase, `docs/ARCHITECTURE.md:25`).
- `280`: said "two hundred eighty" (`ACCEPT`).

## Left out

- Topic sizes such as "3,214 updates" and "24.6K updates": sample label strings, never counted.
- "Follow topics" (the portfolio): not in the code.
- Any real agent connection, persistence or sign-in: deferred (`README.md:32`).
