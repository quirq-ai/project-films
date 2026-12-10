---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "agent-skills holds skills: folders that let an agent do a whole job from one prompt. Today it holds one, explainer-film, which turns a plain request into ten steps and a finished film."
destination: embed
aspect: 1920x1080
language: en
audience: developers who use a coding agent such as Claude Code and want to use, or write, a skill; they know what a repository, a prompt and a README are
length: ~100s  # the series' 60 to 120 s, sized by the content (one skill, followed through)
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs (the series' fixed voice)
---

## Intent

A field guide to the public repository quirq-ai/agent-skills, for the series in
`project-films/` (the quirq-ai repos batch of 11 Dec 2026). It plays on its own and
embedded, like the other films of the series.

- **Open.** The README's own example prompt, "make an explainer film for this repo", typed
  out, and the ten steps it sets off drawn as a rail under it. Then the name and the README's
  one-line promise.
- **Chapter I, What a skill is** (paper). The repository as it is on 11 Dec 2026: one skill
  so far. What sits in a skill's folder (SKILL.md and whatever it needs). How an agent finds
  it: the description up front, the rest only when a request calls for it.
- **Chapter II, Start to finish** (night). explainer-film followed through: what SKILL.md
  tells the agent to do (ten steps), the two truth rules (the facts file and the hearing
  check), the gate and what comes out. Once, and only once: the films on qtube, this one
  included, came from a working copy of this skill.
- **Close** (dawn). The prompt and its rail come back as a ghost; the name, the README's line,
  the address, MADE BY QuirqAI.

User direction, verbatim: "Make one narrated explainer film: film id `agent-skills`, about
the GitHub repository quirq-ai/agent-skills. ... Show the range of skills in the repository
(count them in your clone and date the count), then follow one or two through: the prompt,
what SKILL.md tells the agent to do, and what comes out." And: "One of these skills,
explainer-film, is how this whole series is made, and qtube (https://tube.quirq.dev) shows
its output. But the series used a local working copy with uncommitted changes ... read your
clone of the default branch, and say only what the default branch supports. A film about a
skill that makes films can say so once; do not make it the whole film."

## Assets

- Brand truth: the series' paper theme and palette (SERIES.md); the repository has no brand
  of its own. Credit MADE BY QuirqAI with the q mark (repo under github.com/quirq-ai).
- The real thing: the clone of `main` at 4e2b006 in `.src/agent-skills/` (unshallowed to
  read its four commits), and its public pages on GitHub, captured signed out on
  11 Dec 2026. qtube (https://tube.quirq.dev), captured live the same day, for what comes out.
- Quality reference: the Innernet field guide film (`_reference/innernet-contact.png`) and
  Book (`book/`), the series' finished film.

## Customizations

- Voice Kokoro Bella (`af_bella`) at 0.85, the Innernet score fitted by `bed.mjs`, the shipped
  sound marks: the series' fixed, fully local sound. The default branch's skill uses
  ElevenLabs for these; the film never says the skill runs locally.
- Two chapters; chapter II falls at night (the run, under the hood), dawn for the close.

## Notes

- Hook in the first 2 seconds, show the real thing, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory. Only the default branch (`main`) speaks for
  the skill; the working copy under `ClaudeWorkspace/quirq/agent-skills` was never opened
  (new-film.mjs copied its template, which is how this series is made).
- Tool without a screen: frames are plates and code cards, plus the real screens that
  honestly exist (the repository and SKILL.md on GitHub, qtube). The prompt is an example
  (the README's own), labelled EXAMPLE; Claude Code is never run (no accounts).
