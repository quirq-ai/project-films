---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "library keeps GitHub projects in one public repo, one branch each named owner/repo: an exact copy of the upstream tree, or a pointer when a copy is not allowed, kept by one tool on main."
destination: embed
aspect: 1920x1080
language: en
audience: developers who know git and GitHub (a branch, a commit, a tree, a shallow fetch) and want to keep copies of the projects they rely on
length: ~90s  # sized with SKILL.md's rule: about 177 words, 10 voiced frames, 2 cards
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

A film for quirq-ai/library, one of the quirq-ai repos batch (SERIES.md, 11 Dec 2026). It
plays on qtube with the rest of the series. The repo is a tool with no screen, so every frame
is an engraved plate or a typeset terminal card; the cards copy real output character for
character.

- **Open.** A bookcase plate: one repository, a branch (a book) per project, main for the
  tool and the index, attic for the retired. Then the name and the README's own line.
- **I · Exact copies** (paper, about 36 s): a branch is named owner/repo; a copy is the
  upstream tree committed unchanged (a LOCAL RUN shows the tree id); no open license, or too
  big, means a pointer; a likely secret or a workflow stops the copy (LOCAL RUN).
- **II · Over time** (night, about 32 s): update appends a child commit only when upstream
  moved and merges your own commits in; retire squashes onto attic; and what is on GitHub
  today, read live without signing in: two branches and an empty index.
- **Close** at dawn: the bookcase returns as a ghost under the name, the README line, the
  repo, MADE BY QuirqAI.

User direction, verbatim: "Make one narrated explainer film: film id `library`, about the
GitHub repository quirq-ai/library." and, for this film: "Terminal cards and plates. For
branch counts `git ls-remote` is enough; date every count on screen (UTC). A LOCAL RUN of
the repo's own tool is fine if it needs no account: run it on a scratch clone with HOME set
to a scratch folder, never against the requester's own repositories, and never push. If the
tool would write to GitHub, show that step as an EXAMPLE card instead. Show only what is
public on GitHub, and name no private repository."

## Assets

- The repo: github.com/quirq-ai/library (public, Apache-2.0), cloned shallow into
  `.src/library` by `scripts/new-film.mjs`. That clone is the default branch
  `claude/project-thread-152nwx` at 4e0cce2, whose tree (3226f7f) is the same tree as `main`
  at 39b1c59 (FACTS.md). No logo, no site, no screenshots: the name is typeset.
- Real output: a LOCAL RUN of `./library` from a scratch clone of `main`, with a new HOME,
  made-up upstream projects (the repo's own test names), a bare origin in the scratch folder,
  only `--dry-run`, and outbound network denied. Live reads of GitHub without a login:
  `git ls-remote` and the README's index.
- Quality reference: the Innernet field guide film (`_reference/innernet-contact.png`) and
  the series' Book and XO Launchpad CLI films (terminal cards).

## Customizations

- Paper look, Bella at 0.85, chapter II at night (the series allows one natural dusk; here
  it is the passing of time: updates, merges, the attic).
- HUD counter off: no number on screen really changes during the film. No badge.
- Music: open, rise into I, pluck under I (hands-on), dusk into II, night under II, dawn and
  resolve for the close.
- No step of the tool that writes to GitHub was run, so none is shown as real output; the
  writes were only ever dry runs.

## Notes

- Hook in the first 2 seconds, show the real thing, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
- Nothing pushed anywhere: the only thing the tool wrote was its dry runs' unreferenced
  commit objects inside the scratch checkout. No account, token or connector used.
