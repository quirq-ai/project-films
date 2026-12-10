---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "XO Cowork API is the one local service behind XO Space: a router for every job, one skill name spelled two ways for two agents, two IDs per conversation, and a browser sign-in whose token never leaves its memory."
destination: embed
aspect: 1920x1080
language: en
audience: developers who use or build on XO Space and want to know what the service under it does; they know what a coding agent and an HTTP API are, not this codebase
length: ~90s  # projects.json target 90; the script came to 1:42, inside the series' 60 to 120 s
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film in the quirq project-films series (SERIES.md): XO Cowork API, the local FastAPI
service that XO Space's front end talks to. It has no UI and no live URL, so the real screens
are its own interactive docs page (FastAPI /docs) captured from a scratch run on this machine,
and typeset cards of real output from that run. Everything else is engraved plates drawn from
the code.

- Open (0:00 to 0:16): the real /docs page, 155 paths counted; the name and its three
  promises (what it owns, how it briefs each agent, how it knows you).
- Chapter I, The routers (0:16 to 0:56): one process on port 5002 by default, ten of its 33
  routers; the /api route list in the docs, top to bottom; what a fresh copy answers; how
  one agent_type becomes /code-writer for Claude Code and $code-writer for Codex, shown as
  each adapter's real argv.
- Chapter II, The names (0:56 to 1:29, night): two IDs per conversation and the session
  index that pairs them; Claude Code is handed its ID, Codex reports one; the browser
  sign-in with a poll token; the safe view of the auth state, captured live.
- Close (1:29 to 1:42): the name, the line, the repo URL, dated counts, MADE BY QuirqAI.

The film must agree with the xo-space film (this service's front end) and not repeat it:
that film covers the Space UI, agents on one screen, todos and cost; this one stays under
the hood (routers, skill spelling, session IDs, sign-in).

User direction, verbatim: "You are making one narrated explainer film: project `xo-cowork-api` (XO Cowork API: the local control plane for AI coding agents; the service XO Space talks to)."

## Assets

- Brand: the series "paper" theme (Innernet field guide look), chapter II at night. The XO
  mark (two chevron pairs) drawn as line art on the close; QuirqAI q mark in the credit.
- The real product: a scratch copy of the repo (read only clone `.src/xo-cowork-api` at
  70d288d, copied to the scratchpad) run on 127.0.0.1:47391 with an empty HOME, no secrets,
  outbound HTTP pointed at a dead local proxy. Captured: /docs (top, files group, route list,
  the GET /xo-auth/state try-out). Typeset: five read-only requests, both adapters' argv,
  the session index from the scratch run.
- Quality reference: the Innernet field guide (`_reference/innernet-contact.png`), and the
  finished films in this series (xo-space, fabric-chat, instants) for terminal and log cards.

## Customizations

- Voice Kokoro af_bella at 0.85 (series default). Music: the Innernet field guide score,
  local, cut to the frame timing (src/music.mjs). Sound effects local.
- Ends on the repo URL with "MADE BY QuirqAI" and the q mark (quirq-ai repo rule).

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory. The README is out of date; FACTS.md follows
  the code and lists where they differ.
- Never touch the user's working checkout (`ClaudeWorkspace/quirq/xo-cowork-api`) or any copy
  of the service already running here; never use its ports, data or keys.
