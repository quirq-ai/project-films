---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "The claude-code container runs Claude Code with Remote Control on: you sign in once with your own Claude subscription, then drive the session from claude.ai/code or the Claude app, with no API key."
destination: embed
aspect: 1920x1080
language: en
audience: builders who want a Claude Code session running somewhere other than their laptop (a server, a Launchpad app) and know what Docker and a container log are
length: ~94s  # projects.json suggests 60; the repo has five mechanisms worth a frame each (see Intent)
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film in the quirq-ai repos batch of project-films (SERIES.md), played on qtube. The
repo has no live site, so its frames are plates, code cards, terminal cards and a LOCAL RUN of
its one screen, the connect page.

- **Open.** The container, engraved, with the path out to a browser and a phone; the name
  and the README's promise.
- **I · Sign in once** (build · connect · drive): the Dockerfile as a code card, the README's
  run and the CONNECT link in the logs, the connect page (LOCAL RUN), and the Remote Control
  path as a plate beside the page's "Remote Control is on".
- **II · Inside the box** (at night): why a long-lived token will not do, how the CONNECT
  link keeps its token out of requests (with the page's own refusal), and the entry script
  as a code card: restarts with backoff, and a sign-in kept on the volume.
- **Close.** The container returns; the name, the README's line, Docker or Launchpad, MADE BY
  QuirqAI.

60 s was the suggestion; at about 94 s each of the five mechanisms gets one frame and nothing
is padded. Two chapters, as SERIES.md asks for that length.

User direction, verbatim: "Make one narrated explainer film: film id `claude-code`, about the
GitHub repository quirq-ai/claude-code (the claude-code container)." and "For this film:
Never sign in, never start a Claude Code session, never run the container with anyone's
account, and never show anyone's account or a claude.ai page. Film its Dockerfile and entry
script as code cards and the Remote Control path as a plate. Building the image is optional
and needs no account. [...] Claude and Claude Code are Anthropic's names: use them only as the
README does, and show no Anthropic or Claude logo."

## Assets

- Brand: none of its own (a container). The series look: `THEME = "paper"`, the paper palette.
  The connect page's own colours appear only inside the captures.
- The real product: the shallow clone at `2b7fda8` (`.src/claude-code/`); its connect page from
  a LOCAL RUN of that commit with a stand-in `claude` (FACTS.md says exactly how). No image was
  built: the brief made it optional, and nothing the film says needs it.
- The quality reference: the Innernet field guide film (`_reference/innernet-contact.png`) and
  Book (`book/`), plus the batch's terminal-card films (launchpad, xo-claude-plugin).

## Customizations

- Voice Kokoro Bella (`af_bella`) at 0.85; the Innernet score fitted by `bed.mjs`; the shipped
  sound marks. Nothing from a cloud service.
- HUD: the counter SIGN-INS (0, then 1 when the code goes back, and still 1 after a restart);
  the badge SUBSCRIPTION · 0 API KEYS for the whole film.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
- No Anthropic or Claude logo anywhere; the browser and phone on the plates are plain line
  drawings with mono labels, not anyone's interface. No claude.ai page is shown.
