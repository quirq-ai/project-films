# project-films

Narrated explainer films for quirq projects, one folder per film, in the look and sound of
the Innernet field guide film. Watch them on qtube: https://tube.quirq.dev

Every film is made with the explainer-film skill (quirq-ai/agent-skills,
`skills/explainer-film/`), with all sound made locally: the narrator is Kokoro Bella, and the
music and sound marks are the Innernet film's own. This repo holds 104 finished films: 41 from the
first set, 19 made on 11 Dec 2026 for quirq-ai repositories that had no film, xo-docs and
xo-swim from the local quirq folder batch of 11 to 12 Dec, and 42 made on 16 Dec, one for each
topic of the writings on https://www.quirq.xyz. Every finished film is on qtube.

| Path | What it is |
| --- | --- |
| `SERIES.md` | the brief every film follows |
| `projects.json` | every project, its sources, notes and suggested length |
| `writings.json` | every topic of the writings, with its articles |
| `STATUS.md` | each film's state, length and checks |
| `scripts/new-film.mjs <id>` | sets up `<id>/` from the skill's template and clones the project's repo read only into `<id>/.src/` |
| `scripts/shoot.mjs` | captures 3D and interactive apps (GPU on, clicks, drags, short recordings) |
| `scripts/verify.sh <id>` | the check run on each finished film: lengths, loudness, dashes, hearing check |
| `scripts/watch.mjs` | a local screening page for every film in `out/` |
| `scripts/scene-lint.mjs`, `text-times.mjs`, `sounds.mjs`, `flashes.py` | more checks: words and ids that don't match, text that is up too briefly to read, words with two sounds, flashes |
| `scripts/render.sh <id> <poster second>` | renders films one after another, when several are made at once |
| `scripts/youtube.mjs` | writes a writings film's YouTube title, description, chapters and tags to `out/<id>/youtube.txt` |
| `<id>/` | one film's sources: brief, facts, storyboard, script, scenes, plates, captures, narration and music plan |
| `_reference/innernet-contact.png` | the bar: one frame every 6 s of the Innernet film |
| `_portfolio/img/` | real screens taken from the portfolio where no live app exists |

Delivered films (web MP4, WebVTT captions, poster) go to `out/<id>/`, which is not in git:
qtube serves them. Renders, previews, `node_modules` and each film's clone of its project are
not in git either. `npm install` restores the fonts, GSAP and the grain texture.

Some things are kept out of this public repo: the folders of the films about private
repositories (quirq voice, and XO Swarm, Agents Hub, quirq agency, Scorsese and XO Coder
templates from the local quirq folder batch), because their notes and captures come from
those repositories, and the qtube film's research notes, `tube/FACTS.md` (they cite the
site's private source). The films themselves are on qtube.

To rebuild one film from its sources:

```bash
cd <id> && npm install
node scripts/voice.mjs && node scripts/stt-check.mjs
node assets/audio/music/bed.mjs build
./scripts/finish.sh && npm run check
npm run render -- --quality delivery -o renders/master.mp4
node scripts/deliver.mjs renders/master.mp4 --to ../out/<id>
```
