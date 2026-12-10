# project-films

Narrated explainer films for quirq projects, one folder per film, in the look and sound of
the Innernet field guide film. Watch them on qtube: https://tube.quirq.dev

Every film is made with the explainer-film skill (quirq-ai/agent-skills,
`skills/explainer-film/`), with all sound made locally: the narrator is Kokoro Bella, and the
music and sound marks are the Innernet film's own. This repo holds 60 finished films: 41 from the
first set, and 19 made on 11 Dec 2026 for quirq-ai repositories that had no film. Those 19 are
not on qtube yet.

| Path | What it is |
| --- | --- |
| `SERIES.md` | the brief every film follows |
| `projects.json` | every project, its sources, notes and suggested length |
| `STATUS.md` | each film's state, length and checks |
| `scripts/new-film.mjs <id>` | sets up `<id>/` from the skill's template and clones the project's repo read only into `<id>/.src/` |
| `scripts/shoot.mjs` | captures 3D and interactive apps (GPU on, clicks, drags, short recordings) |
| `scripts/verify.sh <id>` | the check run on each finished film: lengths, loudness, dashes, hearing check |
| `scripts/watch.mjs` | a local screening page for every film in `out/` |
| `<id>/` | one film's sources: brief, facts, storyboard, script, scenes, plates, captures, narration and music plan |
| `_reference/innernet-contact.png` | the bar: one frame every 6 s of the Innernet film |
| `_portfolio/img/` | real screens taken from the portfolio where no live app exists |

Delivered films (web MP4, WebVTT captions, poster) go to `out/<id>/`, which is not in git:
qtube serves them. Renders, previews, `node_modules` and each film's clone of its project are
not in git either. `npm install` restores the fonts, GSAP and the grain texture.

Two things are kept out of this public repo: the quirq-voice film's folder (it is about a
private repository, and its notes and captures come from it) and the qtube film's research
notes, `tube/FACTS.md` (they cite the site's private source). Both films are on qtube.

To rebuild one film from its sources:

```bash
cd <id> && npm install
node scripts/voice.mjs && node scripts/stt-check.mjs
node assets/audio/music/bed.mjs build
./scripts/finish.sh && npm run check
npm run render -- --quality delivery -o renders/master.mp4
node scripts/deliver.mjs renders/master.mp4 --to ../out/<id>
```
