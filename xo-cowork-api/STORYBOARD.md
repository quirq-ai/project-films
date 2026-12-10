---
format: 1920x1080
duration: 102.1
message: "XO Cowork API is the one local service behind XO Space: a router for every job, one skill name spelled two ways for two agents, two IDs per conversation, and a browser sign-in whose token never leaves its memory."
arc: Hook → Promise → I → II → Close (callback to the hook)
audience: developers who use or build on XO Space; they know coding agents and HTTP APIs, not this codebase
mode: collaborative
---

# XO COWORK API · A field guide in plates

**Message.** XO Space is the screen; this is the service under it. One FastAPI process on
port 5002 owns the jobs (sessions, chat, agents, files, memory, secrets, search), briefs each
coding agent in its own spelling (`/code-writer` for Claude Code, `$code-writer` for Codex),
keeps two IDs per conversation (its own and the agent's), and learns who you are through a
browser sign-in whose token it never hands back.

**The spine.** Plates and captures in one surveyor frame: the HUD "XO COWORK API · FIELD
GUIDE" with the chapter line under it, FIG. numbers 1 to 9 in order, the ruler with stations
/docs, I, II, fin and a marker that walks the film. No running counter (nothing in this film
counts up as it goes). The hook's docs page returns on the close as a small drawn window.

**Brand.** Series "paper" theme: warm paper ground, ink line work, one blue accent for
names, keys and underlines; chapter II at night. Newsreader display and italic notes,
JetBrains Mono for code (ligatures off so `==` stays two characters). The XO mark as line
art on the close, QuirqAI q mark in the credit.

**Bans.** No mock UI: the only UI on screen is the service's own /docs page, captured live;
cards of output are typeset as terminal cards and say where they came from; plates are
diagrams. No decorative glow, no gradient text, no em or en dashes, nothing private (the
scratch path is elided to "…/xo-projects/main", the health body to "…").

**Truthfulness.** Real: the /docs captures (open, fig. 2, fig. 9), the five responses in
fig. 3, both argv in fig. 5 and the session index in fig. 7 (all from the scratch run on
10 Dec 2026, typeset verbatim apart from the marked elisions), every number and name.
Illustrative: the plates (fig. 1, 4, 6, 8) are drawings of the code's own names and paths;
fig. 1 shows ten of 33 routers and says so; the request body on fig. 4 is sample text and is
labelled "SAMPLE TEXT, MADE UP"; fig. 6's front-end box shows what `/api/chat/prompt` would
answer, with the IDs from fig. 7 (no prompt was sent); the XO SPACE chip and arrow (open,
close) and the close's small docs window are drawn, not captured.

**Seams.** Cuts on the engine's defaults (no custom seams). The chapter cards carry the
turns: paper into chapter I, dusk into chapter II (night), dawn into the close.

## Frame 1: The docs page (0:00 to 0:08)

- scene: the real /docs page of a scratch run (Swagger UI, XO Cowork API 1.0.0, the auth
  group first), an XO SPACE chip ("its front end") with a drawn arrow to it; the count block
  rises to 155 PATHS, "in its own docs page", "175 operations, from a local run on 10 Dec 2026"
- duration: 8.4
- transition_in: cut
- voiceover: "Behind XO Space runs one local service, and its docs list over a hundred and fifty routes."
- src: index.html#s01
- status: done

The arrow lands as "local service" is said; an underline marks the page title, a bracket the
auth routes; the count runs on "list" and lands on "routes". Not a mock: the page is a capture.

## Frame 2: The name (0:08 to 0:16)

- scene: kicker "ONE LOCAL SERVICE · FASTAPI", the name in display type, three cards: WHAT
  IT OWNS `/api/*`, HOW IT BRIEFS EACH AGENT `/code-writer  $code-writer`, HOW IT KNOWS YOU `/xo-auth`
- duration: 8.0
- transition_in: cut
- voiceover: "This is XO Cowork API: what it owns, how it briefs each agent, and how it knows you."
- src: index.html#s02
- status: done

Each card rises on its own word (owns, briefs, knows). The promise the two chapters keep.

## Frame 3: Chapter I card (0:16 to 0:19)

- scene: CHAPTER I, "The routers", gloss "a door for every job"
- duration: 2.6
- transition_in: cut
- voiceover: none
- src: index.html#s03
- status: done

## Frame 4: The routers (0:19 to 0:26)

- scene: plate fig. 1 "ONE PROCESS, A ROUTER FOR EVERY JOB · TEN SHOWN": the server box
  (xo-cowork-api, FASTAPI · VERSION 1.0.0, 5002, PORT, BY DEFAULT, "one process, 33 routers")
  and a bus to ten rows (router, prefix, what it owns), the last "+ agent /api/remote-control"
- duration: 7.3
- transition_in: cut
- voiceover: "By default it listens on port five thousand and two, with a router for every job."
- src: index.html#s04
- status: done

The port lands on "five", its label on "two"; the rows draw down the bus from "router" to
"job". Every row's note is a code fact (FACTS.md, fig. 1).

## Frame 5: The route list (0:26 to 0:33)

- scene: the real route list from /docs, mounted and panned; a bracket and a big label track
  each group as it is named: sessions, chat, agents, files, memory, secrets, search; kicker
  "ITS /API ROUTES, TOP TO BOTTOM"; fig. 2 "THE ROUTE LIST · LOCAL RUN, 10 DEC 2026"
- duration: 6.8
- transition_in: cut
- voiceover: "Sessions and chat come first, then agents, files, memory, secrets and search."
- src: index.html#s05
- status: done

The camera and bracket move 0.42 s ahead of each word so the group is in place when named.

## Frame 6: A fresh copy (0:33 to 0:41)

- scene: terminal card "a fresh copy · empty home folder · 10 Dec 2026", five requests and
  their real answers; brackets with notes: "no sessions yet", "stubbed memory and search",
  "nothing outside home" (/etc is refused); fig. 3
- duration: 8.1
- transition_in: cut
- voiceover: "A fresh copy answers plainly: no sessions, stubbed memory and search, nothing outside home."
- src: index.html#s06
- status: done

Lines type in; each answer's key value is underlined as the narration names it.

## Frame 7: Skills (0:41 to 0:48)

- scene: plate fig. 4 "SKILLS · ONE NAME, TWO SPELLINGS": POST /api/chat/prompt with
  "agent_type": "Code_Writer" (SAMPLE TEXT, MADE UP), SPELL THE NAME (.lower(), "_" becomes
  "-", "the same rule for both agents"), the code-writer pill, a fork to CLAUDE CODE
  (/code-writer, looked up in its manifest's skills map, .claude/skills/code-writer/) and
  CODEX ($code-writer, a dollar sign then the name, .agents/skills/code-writer/)
- duration: 6.9
- transition_in: cut
- voiceover: "Ask for a skill, say code writer, and it spells it a different way for each agent."
- src: index.html#s07
- status: done

Request on "Ask", agent_type underline on "code", rule and pill on "spells", fork on "way",
Claude Code on "each", Codex on "agent".

## Frame 8: Two command lines (0:48 to 0:56)

- scene: terminal card "each adapter's own _build_cmd · nothing started · 10 Dec 2026": the
  claude and codex argv; leaders to "Claude Code: /code-writer" and "Codex: $code-writer"
  ("the prompt starts with the skill"); note "both run in your project folder --add-dir · -C"; fig. 5
- duration: 8.3
- transition_in: cut
- voiceover: "Claude Code gets slash code-writer, Codex gets dollar code-writer, both inside your project folder."
- src: index.html#s08
- status: done

The prefixes underline on "slash" and "dollar", the folder arguments on "project folder".

## Frame 9: Chapter II card (0:56 to 0:59)

- scene: CHAPTER II, "The names", gloss "which conversation, and who is asking"; dusk
- duration: 2.6
- transition_in: cut
- voiceover: none
- src: index.html#s09
- status: done

## Frame 10: Two IDs (0:59 to 1:06)

- scene: plate fig. 6 "TWO IDS FOR ONE CONVERSATION": sessionslist.json in the middle (key,
  sessionId, nativeSessionId, backend; "metadata only: no messages in this file"); XO'S SIDE
  front end box ("session_id", "XO's own ID: a fresh uuid4") linked to sessionId; THE AGENT'S
  SIDE boxes CLAUDE CODE (~/.claude/projects/, one .jsonl file per session) and CODEX
  (~/.codex/sessions/, its rollout files) linked to nativeSessionId, "the conversation itself"
- duration: 7.3
- transition_in: cut
- voiceover: "Each conversation has two IDs: XO's own, and the one the agent keeps."
- src: index.html#s10
- status: done

Index on "conversation", its two rows on "two", XO's side on "XO's", the agent's side on "agent".

## Frame 11: The index (1:06 to 1:13)

- scene: terminal card titled "~/xo-projects/main/.xo/sessions/sessionslist.json": the two
  real entries; brackets "Claude Code: handed its ID up front" (passed as --session-id when it
  starts) and "Codex: empty until its first event" (filled in from thread.started); fig. 7
- duration: 7.0
- transition_in: cut
- voiceover: "Claude Code is handed its ID up front; Codex reports one in its first event."
- src: index.html#s11
- status: done

Claude's entry lights first and its nativeSessionId underlines; Codex's empty "" underlines
on "first event".

## Frame 12: Sign-in (1:13 to 1:21)

- scene: plate fig. 8 "WHO IS ASKING · THE BROWSER SIGN-IN": lanes FRONT END, XO COWORK API,
  XO PLATFORM (api-swarm-beta.xo.builders); start, the browser sign-in arc, status polling
  "until you finish", consume, access_token back to auth_state IN MEMORY, and "{ success,
  user_id, ... } and no token" to the front end
- duration: 7.9
- transition_in: cut
- voiceover: "To learn who you are, it starts a browser sign-in and trades a poll token for an access token."
- src: index.html#s12
- status: done

Each step draws on its words (starts, browser, sign-in, trades, poll, token, access token).

## Frame 13: The safe view (1:21 to 1:29)

- scene: the real Swagger try-out of GET /xo-auth/state on the scratch run, panned from the
  route's "safe view" docstring to the 200 response; labels "a safe view" (its docstring says
  so), "whether it has one" ("authenticated": false), "never the token" (no field carries it);
  note "THE TOKEN kept in memory, in auth_state"; fig. 9
- duration: 8.1
- transition_in: cut
- voiceover: "That token stays in its memory. Ask for its state, and you learn whether it has one, never the token."
- src: index.html#s13
- status: done

The pan lands on "whether" and the response body is boxed; "never the token" gets its
leader on "never".

## Frame 14: Close (1:29 to 1:42)

- scene: the XO mark and "Cowork API" drawn then filled, the line "The local control plane
  for AI coding agents.", the small docs window and the XO SPACE chip with its arrow (the
  hook, returned), the repo pill github.com/quirq-ai/xo-cowork-api, "155 PATHS · 175
  OPERATIONS · 10 STARS · 10 DEC 2026", MADE BY QuirqAI with the q mark; dawn
- duration: 13.1
- transition_in: cut
- voiceover: "XO Cowork API: the local control plane for AI coding agents, and the service behind XO Space."
- src: index.html#s14
- status: done

Holds 2.8 s after the last word on the finished card, ending on the repo URL and the credit.
