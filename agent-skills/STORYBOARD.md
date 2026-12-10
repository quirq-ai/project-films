---
format: 1920x1080
duration: 102.229
message: "agent-skills holds skills: folders that let an agent do a whole job from one prompt. Today it holds one, explainer-film, which turns a plain request into ten steps and a finished film."
arc: Hook (one prompt) → Promise (the name) → I (what a skill is) → II (one skill, start to finish) → Close (callback to the prompt)
audience: developers who use a coding agent such as Claude Code and want to use, or write, a skill
mode: automation
---

# AGENT-SKILLS · A field guide in plates

**Message.** agent-skills is a public repository of skills. A skill is a folder: a SKILL.md
that says what it does, when to use it and the steps, and whatever it needs beside it. An
agent sees only each skill's description until a request calls for the rest. So far there is
one skill, explainer-film, and the film follows it from the prompt through its ten steps to
what comes out.

**The spine.** One surveyor frame throughout: the HUD (AGENT-SKILLS · FIELD GUIDE, the
chapter line), the ruler along the bottom (~/agent-skills, I, II, fin), numbered
figures (FIG. 1 to 8). Two running devices: the rail of ten steps (drawn under the prompt in
F01, the stepper at the top of every frame in chapter II, lit up to the step in hand, a
ghost under the close), and the running index, a true number for each stretch: SKILLS 1
(counted on main, 11 Dec 2026), FILES 1 to 65 as the skill's folder opens, STEP 1 to 10 as
the run goes, FILMS 42 on qtube (live), and SKILLS 1 again at the close. No badge.

**Brand.** Paper theme: warm paper ground, ink lines, one accent (the link blue) for what the
line names: the lit steps, callouts, the struck mishearing, the gate's 0 ERRORS. Chapter II
falls at night (the run, under the hood) and dawn returns for the close. Display serif for the
name and numerals, italic serif for callouts, JetBrains Mono for paths, prompts and labels.
GitHub's and qtube's own UI appear only inside mounts, as captured. Credit: MADE BY QuirqAI
with the q mark.

**Bans.** No mocked or redrawn UI: GitHub and qtube only as captured, signed out. No Claude Code
screen (it needs an account): the prompt is the README's own example on a card marked
EXAMPLE. Nothing from the local working copy of the skill: only `main` speaks for the skill,
so no "local", no Kokoro, no score library as features of the skill (the film's own sound is
the series' choice). The self-reference is said once, in F12, and nowhere else. No decorative
glow, gradient text, or em or en dashes in anything the film writes.

**Truthfulness.** Real, live on 11 Dec 2026 (10 Dec, about 20:16 UTC), signed out: the
repository page (F04), SKILL.md on GitHub (F06), qtube's home page (F12). Real text: the
README's prompt (F01) and its two commands (F06), the skill's step names, file names and
counts (F05, F08 to F11), the hearing check's output format (F10). Illustrative: the plates are
drawings of what SKILL.md describes (the browser, the ledger, the storyboard panels, the
waveform, the layer stack, the gate, the film frame); F10's mishearing is the reference film's
own (references/craft.md:66-68), not one heard here; the prompt in F01 is typed for the film,
never sent to an agent.

**Seams.** Cuts are the engine's chroma spike; F01 to F02 is a cross (the prompt stays as a
ghost behind the name); F08 to F09 is a pan (the stepper stays, the stations slide on). Dusk
into chapter II (F07), dawn into the close (F13).

## Locked

Timing from the real narration (`node src/film.mjs`, Kokoro Bella at 0.85):

    01  0:00.0    7.82s  The prompt
    02  0:07.8    7.03s  agent-skills
    03  0:14.8    2.60s  Chapter I
    04  0:17.4    8.40s  One skill so far
    05  0:25.8    8.89s  Inside a skill
    06  0:34.7    9.06s  Read first
    07  0:43.8    2.60s  Chapter II
    08  0:46.4    9.45s  Steps 1 to 4
    09  0:55.8    9.16s  Steps 5 to 8
    10  1:05.0    9.50s  Checked, then heard
    11  1:14.5    8.98s  Steps 9 and 10
    12  1:23.5    7.19s  On qtube
    13  1:30.7   11.56s  Close
    total 1:42.2 (102.229s)

## Frame 1: The prompt (0:00.0 to 0:07.8)

- scene: a prompt card, EXAMPLE · THE README'S OWN PROMPT; "make an explainer film for this
  repo" types on; under it the rail of ten steps with a small engraved glyph each, ending in a
  film frame
- duration: 7.82
- transition_in: open
- voiceover: "Make an explainer film for this repo. One plain sentence, and an agent does the whole job."
- src: index.html#s01
- status: built

The card is up within 0.1 s and the prompt types from 0.3 s with keys, as the narrator says
it. "sentence" underlines the typed line; on "agent" a leader drops from the card to the rail;
the rail engraves left to right on "does the whole job", glyphs then numerals then labels, and
the film frame lands on "job". SKILLS counts 0 to 1. Must not be a chat UI: one card, one line.

## Frame 2: agent-skills (0:07.8 to 0:14.8)

- scene: the prompt and rail recede to a ghost; the name rises letter by letter; the README's
  line; the address pill; the two chapter names
- duration: 7.03
- transition_in: cross
- voiceover: "This is agent-skills: skills that let an agent do a whole job from one prompt."
- src: index.html#s02
- status: built

"agent-skills" rises letter by letter on its word (the outline draw is kept for the close); the line "Skills that let an agent do a whole
job from one prompt." rises on "skills"; github.com/quirq-ai/agent-skills on "agent"; the
chapter names I · WHAT A SKILL IS and II · START TO FINISH settle after "prompt".

## Frame 3: Chapter I, What a skill is (0:14.8 to 0:17.4)

- scene: chapter card, a folder · a SKILL.md · what it needs
- duration: 2.60
- transition_in: leak
- voiceover: none
- src: index.html#s03
- status: built

## Frame 4: One skill so far (0:17.4 to 0:25.8)

- scene: FIG. 1, the live repository page (branch main, the file list, the README and its table
  of skills); a caption block: 1, SKILL, explainer-film, counted on main, 11 Dec 2026
- duration: 8.40
- transition_in: chroma
- voiceover: "So far the repository holds one skill, explainer-film, in a folder of its own under skills."
- src: index.html#s04
- status: built

The mount rises at once; the caption block lands on "one"; the table's single row is ringed on
"one skill" (label: one skill, so far); the skills/explainer-film row on "folder" (a folder of
its own); the `skills/` of that row's path is underlined on "skills" (under skills/).

## Frame 5: Inside a skill (0:25.8 to 0:34.7)

- scene: FIG. 2, the anatomy plate: the folder skills/explainer-film/, SKILL.md as an engraved
  page (frontmatter, title, ten numbered steps), and beside it template/ (src 14, scripts 12,
  assets 5, of 41 files), references/ (craft.md and two example films, 22 files),
  ASSETS.md; SKILL.md · 164 LINES under the page; beside it: whatever it needs
- duration: 8.89
- transition_in: chroma
- voiceover: "Inside, SKILL.md says what it does, when to use it, and the steps. Beside it sits whatever it needs."
- src: index.html#s05
- status: built

The folder and page engrave first, the page with its frontmatter legible; FILES shows 1 on
"SKILL.md";
brackets land on "does" (WHAT IT DOES), "when" (WHEN TO USE IT) and "steps" (THE STEPS);
template/ draws on "Beside" (FILES 42), references/ on "whatever" (64), ASSETS.md on "needs"
(65), with ticks. Must not read as a file browser: it is a drawing of one folder.

## Frame 6: Read first (0:34.7 to 0:43.8)

- scene: FIG. 3, the README's two commands on a code card; the live SKILL.md page on GitHub,
  its frontmatter shown as a table (name, description) above the body; the docs' source line
- duration: 9.06
- transition_in: chroma
- voiceover: "Linked into Claude Code, a skill puts only its description in front of the agent, until a request calls for the rest."
- src: index.html#s06
- status: built

The commands type as the frame opens and `~/.claude/skills/` underlines on "Code"; the name
row is ringed on "skill" (named like its folder); the description on "description" (the
description: in context from the start); a bracket takes the body on "request" (the rest,
when a request calls for it); the docs' source line settles on "agent".

## Frame 7: Chapter II, Start to finish (0:43.8 to 0:46.4)

- scene: chapter card at dusk, one prompt · ten steps · a film
- duration: 2.60
- transition_in: dusk
- voiceover: none
- src: index.html#s07
- status: built

## Frame 8: Steps 1 to 4 (0:46.4 to 0:55.8)

- scene: FIG. 4, the stepper (ten steps) at the top; the plan plate: 1 read the product (a
  browser in a viewfinder, assets/captures/ at 2x), 2 BRIEF.md, 3 FACTS.md (fact, value,
  checked in), 4 STORYBOARD.md and src/film.mjs (frame panels)
- duration: 9.45
- transition_in: chroma
- voiceover: "Asked for a film, the agent works through ten steps. It reads the product, then writes the brief, facts and storyboard."
- src: index.html#s08
- status: built

The prompt node engraves at once and the line of ten steps grows from it, step by step,
landing on "ten steps"; each station draws and its step lights (STEP 1 to 4, ticks) on
"reads", "brief", "facts", "storyboard".

## Frame 9: Steps 5 to 8 (0:55.8 to 1:05.0)

- scene: FIG. 5, the stepper; the make plate: 5 the script and its voice (lines to a waveform,
  voice.mjs, stt-check.mjs), 6 a plate in five layers, 7 scene modules on a timeline, 8 the
  music bed swelling at the cards and the eight sound marks
- duration: 9.16
- transition_in: pan
- voiceover: "Then it voices the script, engraves the plates, builds each scene, and scores a music bed that swells on the turns."
- src: index.html#s09
- status: built

The stations slide on from the right as the camera pans; steps light on "voices",
"engraves", "builds", "scores" (STEP 5 to 8); the swells draw in the accent on "swells".

## Frame 10: Checked, then heard (1:05.0 to 1:14.5)

- scene: FIG. 6, steps 3 and 5 lit on the stepper; the hearing plate: a line of
  src/script.mjs traced to a row of FACTS.md (path:line); the take, the check's transcript
  with "innerpedia" heard as "inopedia", the respelling "Innerr-pedia" in SAY, a re-take,
  all clean
- duration: 9.50
- transition_in: chroma
- voiceover: "Every line must trace to the facts, and each take is transcribed back: an agent cannot listen, but it can read."
- src: index.html#s10
- status: built

The script card draws on "line", the ledger on "trace", and its row lights on "facts"; the
take's waveform on "take"; the transcript on "transcribed"; the mishearing is struck on
"back"; the respelling and the loop back on "cannot"; all clean seals on "read". Then the
frame holds still for half a second.

## Frame 11: Steps 9 and 10 (1:14.5 to 1:23.5)

- scene: FIG. 7, the stepper; the ship plate: the gate (npm run check: runtime, layout, motion,
  contrast, 0 ERRORS), renders/master.mp4 at 1920x1080 with burned-in captions, deliver.mjs
  and its three outputs (web copy H.264 CRF 24 at -16 LUFS, WebVTT captions, poster JPEG)
- duration: 8.98
- transition_in: chroma
- voiceover: "A gate checks layout, motion and contrast. Then the render: the film, a web copy, captions and a poster."
- src: index.html#s11
- status: built

Step 9 lights on "gate", its checks tick on their words and 0 ERRORS seals after "contrast";
step 10 on "render" (STEP 10, every step lit); the master on "film", then the web copy, the
captions and the poster each on its word.

## Frame 12: On qtube (1:23.5 to 1:30.7)

- scene: FIG. 8, qtube's live home page (Films about what quirq builds, 42 narrated explainers,
  68 minutes in all, the first rows of films); FILMS 42
- duration: 7.19
- transition_in: chroma
- voiceover: "The forty-two films on qtube came from a working copy of this skill. So did this one."
- src: index.html#s12
- status: built

The page rises; "42 narrated explainers ... 68 minutes in all" is ringed on "forty-two"; the
grid is bracketed on "working copy" (made with a working copy of explainer-film); THIS FILM
TOO lands on "one". The only frame that says the series was made with the skill.

## Frame 13: Close (1:30.7 to 1:42.2)

- scene: dawn; the prompt and its rail, every step lit, as a ghost; the address; the name; the
  README's line; the credit
- duration: 11.56
- transition_in: dawn
- voiceover: "One folder teaches it. One prompt starts it. agent-skills: a whole job, from one prompt."
- src: index.html#s13
- status: built

The address pill arrives on "folder"; the ghost prompt brightens on "prompt"; "agent-skills"
draws as an outline and fills on its word, and the ghost prompt gives way to it; the README's
line rises on "whole"; MADE BY QuirqAI
settles after the last word; then stillness while the music resolves.
