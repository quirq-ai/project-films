---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Executor is the sandbox an AI coding agent works in: one container per chat that dials out to its OpenAI Agents API session and runs the agent's shell commands in a workspace folder, as an unprivileged user."
destination: embed
aspect: 1920x1080
language: en
audience: builders who run AI coding agents and want to know where the agent's commands actually run; they know what a container, an env variable and a health check are
length: ~86s  # projects.json suggests 60; two chapters, sized by what the repo really has to show
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

The explainer film for quirq-ai/executor, one of the 19 quirq-ai repository films added to
the series on 11 Dec 2026 (project-films, SERIES.md). The repo is small (one commit, about 7
KB): a supervisor of about 100 lines, its config check, a Dockerfile and a Launchpad
template. An open (somewhere for the agent's commands to run; the name), two chapters and a
close:

- I "The box": how an executor fits (the Agents Hub opens a session, Launchpad starts the
  executor, the executor dials out to the session; a plate from the README's own diagram and
  steps), and what the image holds, with no keys in it (the repo's Dockerfile as a code card
  beside a LOCAL RUN of the tools in the image built from it);
- II "The supervisor", at night: who the agent's commands run as (the supervisor hands the
  workspace to the node user and starts exec-server as that user; a LOCAL RUN of that image
  with a stand-in for exec-server); the session values and the folder checked before use, a
  bad one stopping it with exit code 1 (a LOCAL RUN on this Mac); restarts with backoff, read
  off that run's own log and health probe.

User direction, verbatim: "Make one narrated explainer film: film id `executor`, about the
GitHub repository quirq-ai/executor (Executor)." and, for this film: "Name what uses it only
as this repo does, and never cite a private repository." "Never use an API key (OpenAI or
any other), never open a real session, and never connect to an outside service. Plates, and
code cards from the repo's own files. If the command-running part can be exercised locally
with no key and no outside connection (the repo's own tests, or a loopback stand-in), you may
film that as a LOCAL RUN with a scratch HOME and harmless made-up commands; otherwise label
any output card EXAMPLE." "OpenAI is another company's name: use it only as the README does,
and show no OpenAI logo."

## Assets

- Brand: the series' paper look (THEME "paper": warm paper, ink, one link blue), Instrument
  Serif and Newsreader, JetBrains Mono for labels and cards. The repo has no logo, so the
  name is typeset and drawn on, as Book's close does.
- The real product: the shallow clone in `.src/executor/` at 2cbd2cf (13 Nov 2026), read
  only. It has no screen and no live site, so its frames are plates, code cards typeset from
  its own files, and terminal cards of LOCAL RUNs (FACTS.md "Local runs").
- The quality reference: the Innernet field guide film (`_reference/innernet-contact.png`)
  and the series' Book film.

## Customizations

- Voice Kokoro Bella (`af_bella`) at 0.85, the series default. Music: the Innernet score
  fitted by `bed.mjs`; sound marks from the template.
- HUD counter RESTARTS: the `restarts` count the executor's own health probe reported
  during the LOCAL RUN; it ticks up in the restarts frame. Badge: AGENT · UID 1000, the
  through-line (every command the agent runs is uid 1000's), its padlock shutting on the
  hand-over beat.
- Credit: MADE BY QuirqAI with the q mark (a quirq-ai repository, not a fork).

## Notes

- Hook in the first 2 seconds, specific not generic, every line held long enough to read,
  narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy or file this film writes.
- Facts come from FACTS.md, never from memory. No key, no session, no outside connection:
  the container runs used `--network none` and a stand-in for exec-server.
