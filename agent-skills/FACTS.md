# agent-skills: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked on 11 Dec 2026 (IST; 10 Dec about 20:15 UTC) against the clone of the
default branch, the repository's public pages, Claude Code's public docs or the live qtube
site. Each fact names where it was checked. `.src/` paths are in
`.src/agent-skills/` (quirq-ai/agent-skills, branch `main`, commit 4e2b006 of
2026-10-07). Skill paths below are relative to `skills/explainer-film/`.

Only the default branch speaks for the skill. The local working copy under
`ClaudeWorkspace/quirq/agent-skills` (a feature branch with uncommitted changes) was never
opened or read for this film; `scripts/new-film.mjs` copied its template into this folder,
which is how every film of the series is set up.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Skills in the repository | 1: explainer-film (counted 11 Dec 2026) | `ls .src/agent-skills/skills` prints `explainer-film`; README.md:7-9 has one row; `curl -s https://api.github.com/repos/quirq-ai/agent-skills/contents/skills?ref=main` lists one dir, `explainer-film` |
| The default branch | `main`, 4 commits, newest 4e2b006 on 2026-10-07, first 1ad6108 on 2026-10-06 | `git log --format='%h %ad %s' --date=short main` after `git fetch --unshallow`; GitHub API `default_branch: main` |
| Visibility and licence | public; Apache-2.0 | GitHub API (no token): `private: False`, `license: apache-2.0`; README.md:29-31; `LICENSE` |
| Files in the skill's folder | 65 | `git ls-tree -r --name-only HEAD skills/explainer-film \| wc -l` |
| of which | SKILL.md 1, ASSETS.md 1, references/ 22, template/ 41 (its scripts/ 12, src/ 14) | `git ls-tree -r --name-only HEAD skills/explainer-film/<dir> \| wc -l` |
| SKILL.md | 164 lines | `wc -l SKILL.md`; GitHub's page shows "164 lines (145 loc) · 11.3 KB" |
| Steps in "The run" | 10, numbered 1 to 10 | SKILL.md:87-142 |
| Plate layers | 5: construction, main, detail, accent, labels | SKILL.md:117-118; references/craft.md:33-35; template/assets/plates/src/lib.mjs:4-9 |
| Plate size | 1600x1000 | references/craft.md:33; lib.mjs:18-19 |
| Sound marks | 8: pencil, bell, keys, whoosh, seal, page, tick, lock | SKILL.md:128-129; template/src/ENGINE.md:85 |
| The gate | `npm run check`: runtime, layout, motion, contrast; must pass with 0 errors | SKILL.md:133-134 |
| The film | 1 to 3 minutes, 1080p MP4 with captions | SKILL.md:3 (description) |
| The web copy | H.264 CRF 24, loudness -16 LUFS, -1.5 dBTP; WebVTT captions; poster JPEG | template/scripts/deliver.mjs:3-4, 33, 58-66; references/craft.md:86-88 |
| qtube | 42 films, 68 minutes in all (live, 11 Dec 2026) | https://tube.quirq.dev/ ("42 narrated explainers, one for each project, 68 minutes in all"); `/api/films.json` `count: 42`, durations sum to 4075.4 s |

## What it is

README.md:3-5: "Skills that let an agent do a whole job from one prompt. Each skill is a
folder under `skills/` with a `SKILL.md` (what it does, when to use it, the steps) and
whatever it needs beside it: templates, scripts, references."

The one skill, README.md:9: explainer-film, "A narrated 1 to 3 minute explainer film for a
product, repo or feature, in the engraved-plate style of the Innernet field guide and quirq
infra films". SKILL.md:8-11: "This skill turns one prompt ("make an explainer film for X")
into a finished film: a calm narrator, engraved diagrams that draw themselves on as the
narrator names them, real product screens, a running HUD, chapter cards, a music bed that
swells on the turns, burned-in captions, and a web copy with WebVTT captions and a poster."

## Frame by frame: each claim and where it was checked

**01 The prompt.** "make an explainer film for this repo" is the README's own example
(README.md:21, "Then ask for the job in plain words, for example ..."); shown as an EXAMPLE,
never typed into a real agent. "an agent does the whole job": README.md:3; SKILL.md:8. The
rail of ten steps under it uses SKILL.md's own step names (SKILL.md:87-142), shortened:
READ, BRIEF, FACTS, STORYBOARD, VOICE, PLATES, SCENES, MUSIC, GATE, RENDER.

**02 The name.** "Skills that let an agent do a whole job from one prompt": README.md:3.
Address: github.com/quirq-ai/agent-skills (README.md:17).

**04 One skill so far.** The live repository page (captured signed out,
`assets/captures/gh-repo@2x.png`): branch main, the folders `skills/explainer-film`,
`.gitignore`, `LICENSE`, `README.md`, the README's table with one row. The count, 1, is
dated on screen. "a folder of its own under skills": README.md:3-4, 25.

**05 Inside a skill.** "what it does, when to use it, the steps": README.md:4. "whatever it
needs beside it": README.md:4-5. Folder parts and counts: see the table. Labels:
- SKILL.md: frontmatter `name: explainer-film` and `description` (SKILL.md:1-4); the steps
  (SKILL.md:87-142); 164 lines.
- template/: "The engine from that film is in `template/`" (SKILL.md:14); 41 files, among
  them scripts/ (12: capture, chrome, contact, deliver, eleven, finish, frame,
  plate-preview, set-elevenlabs-key, setup, stt-check, voice) and src/ (14).
- references/: craft.md ("the craft lessons", SKILL.md:14) and two example films,
  examples/innernet (10 files) and examples/quirq-infra (11 files) (SKILL.md:15-17).
- ASSETS.md: "Third-party material a skill uses is listed in its own `ASSETS.md`"
  (README.md:31; ASSETS.md:1-5).
- The README's rules for a new skill (README.md:25-27): one folder per skill, named like its
  `name:`; keep SKILL.md short, depth in references/; never commit secrets (an API key comes
  from the user's environment or a gitignored `.env`).

**06 What the agent reads first.** The live SKILL.md page on GitHub (captured signed out,
`assets/captures/gh-skill-md@2x.png`) shows the frontmatter as a table: name, description;
the description ends "Use when asked for an explainer video, a product walkthrough film, "a
video like the Innernet one" or "a film like the quirq infra one"" (SKILL.md:3). The name
row's label, "named like its folder": README.md:25 ("One folder per skill, named like its
`name:` in `SKILL.md`"). Linking the
folder: README.md:13-18 ("Claude Code loads skills from `~/.claude/skills/` (every project)
or `.claude/skills/` (one project). Copy or link the skill's folder there"). How Claude Code
uses the description, from its public docs, https://code.claude.com/docs/en/skills, read
11 Dec 2026: "In a regular session, skill descriptions are loaded into context so Claude
knows what's available, but full skill content only loads when invoked"; the `description`
"helps Claude decide when to load the skill automatically"; personal skills in
`~/.claude/skills/` apply to "All your projects on this machine", project skills in
`.claude/skills/` to "Sessions in this repository".

**08 Steps 1 to 4.** SKILL.md:87-107. 1 Read the product: README, docs, brand, code;
capture real screens at 2x with `node scripts/capture.mjs <url> <name>`
(`assets/captures/`); never mock the product's UI. 2 Brief: `BRIEF.md`, the one-sentence
message, audience, chapters, the requester's words verbatim. 3 Facts: `FACTS.md`, every
number, name, path and claim, each with where it was checked (`path:line`, a command and its
output). 4 Storyboard: `STORYBOARD.md`, one block per frame, and `src/film.mjs`.

**09 Steps 5 to 8.** SKILL.md:108-132. 5 Script and voice: `src/script.mjs`, one line per
frame; `node scripts/voice.mjs`, then `node scripts/stt-check.mjs`. 6 Plates: one generator
per diagram in `assets/plates/src/`, five layers, one labelled idea per plate. 7 Scenes: one
module per frame in `src/scenes/`, following `src/ENGINE.md`; previewed with
`scripts/frame.mjs`. 8 Music and sound: the plan in `src/music.mjs`, sections pinned to the
cards and lines; `assets/audio/music/bed.mjs`; eight sound marks. "a music bed that swells
on the turns": SKILL.md:10.

**10 Checked, then heard.** "The script and every label are checked against this file, never
against memory" (SKILL.md:99-100); "Every line and label traces to `FACTS.md`; the hearing
check is clean" (SKILL.md:155). The plate is a drawing: a line of `src/script.mjs` traced
to a row of `FACTS.md` (`path:line`, SKILL.md:97-99); the check's output drawn in `main`'s own
format, `"said" heard as "heard"` in lower case, then "all clean"
(template/scripts/stt-check.mjs:43, 88, 91); the respelling in `SAY`
(template/src/script.mjs:13). Hearing it back: "Every word reported wrong
gets a `SAY` respelling and a re-take until the check is clean" (SKILL.md:110-112); "an
agent cannot listen" (SKILL.md:114, 130); "A reviewer that cannot listen can still read a
transcript" (references/craft.md:65). The example on the plate is the reference film's own:
"plain "Innerpedia" came back as "Inopedia"" and was respelled "Innerr-pedia"
(references/craft.md:66-68; template/src/script.mjs:12).

**11 Steps 9 and 10.** SKILL.md:133-142. 9 Gate: `./scripts/finish.sh`, then
`npm run check` (runtime, layout, motion, contrast) must pass with 0 errors. 10 Render and
deliver: `npm run render -- --quality delivery -o renders/master.mp4`, then
`node scripts/deliver.mjs renders/master.mp4 --to <folder>` for "the web copy, captions and
poster". deliver.mjs:33 encodes H.264 CRF 24 with `loudnorm=I=-16:TP=-1.5`; :58-60 writes
WebVTT; :66 a poster JPEG. "It never publishes anything" (SKILL.md:41-42).

**12 On qtube.** Live https://tube.quirq.dev/ (captured signed out,
`assets/captures/qtube-home@2x.png`): "Films about what quirq builds", "42 narrated
explainers, one for each project, 68 minutes in all"; `/api/films.json` gives each film a
video (MP4), captions (VTT) and a poster (JPG). "came from a working copy of this skill":
the requester's note for this film; `project-films/README.md:3-5` ("Made with the
explainer-film skill (`ClaudeWorkspace/quirq/agent-skills/skills/explainer-film/`)");
`scripts/new-film.mjs:15` copies the template from that working copy; all 42 qtube ids have
a folder in `project-films/` with `src/ENGINE.md` and `scripts/kokoro.mjs` (the Kokoro
voice script is not on `main`). "So did this one": this folder was made the same way on
11 Dec 2026. Said once, in this frame only.

**13 Close.** README.md:3 for the tagline; github.com/quirq-ai/agent-skills; MADE BY QuirqAI
with the q mark (SERIES.md: every repo under github.com/quirq-ai ends with it; the mark's
path is Book's close, `book/src/scenes/13-close.mjs`).

## Where main and this series differ (not said as the skill's)

Thirteen template files differ between `main` and the working copy that set up this folder
(`cmp` of `.src/.../template/*` against this folder): README.md, .gitignore, BRIEF.md,
AGENTS.md, scripts/set-elevenlabs-key.sh, scripts/voice.mjs, scripts/eleven.mjs,
scripts/stt-check.mjs, src/script.mjs, src/film.mjs, src/music.mjs,
assets/audio/music/bed.mjs, assets/audio/sfx/sfx.mjs; and the copy adds scripts/kokoro.mjs,
scripts/hear.mjs, scripts/hf.mjs, a score library and eight ready sound marks. On `main` the
voice (ElevenLabs "Lily", speed 0.96, template/src/script.mjs:7), the music bed, new sound
marks and the hearing check use the requester's own ElevenLabs key (SKILL.md:40-50;
ASSETS.md:14), and the default theme is `quirq` (SKILL.md:19-21). This film's narrator is
Kokoro Bella, local, because the series fixes it. So the film never names the voice, the
music service or "local" as features of the skill.

## Left out

- Stars, forks, open pull request #1, contributors: not part of the story; the open PR is
  superseded by #2 (commit f34b377's message) but still open.
- How Claude Code matches a request to a description in detail: the docs do not say more
  than "helps Claude decide when to load the skill automatically".
- Run times and render speeds in SKILL.md:144-151: measured on Linux containers, not here.

## Words the narrator must say right

- agent-skills: "agent skills" (the hyphen is silent).
- explainer-film: "explainer film".
- SKILL.md: "skill dot M D" if the voice slurs it (checked by the hearing check).
- qtube: "cue tube", as the tube film says it.
- Claude Code: the transcriber may write "clawed"; accept only that.
