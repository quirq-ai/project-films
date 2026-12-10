---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "galileo is the inspector of a space: it gives each app on a port and each file or folder on this machine an address of its own, and shows them one at a time under telescope, its bar."
destination: embed
aspect: 1920x1080
language: en
audience: people browsing the portfolio who know what a dev server and a folder are, but have not seen galileo; there is no live demo to click
length: ~65s  # projects.json suggests about 60 s; one chapter, sized with the SKILL.md formula
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One short film for the portfolio entry `galileo` ("The inspector of a space"). It shows what
the code at `main` (10b5507, the only branch) really is: galileo v0, a small local server with
no dependencies that keeps a list of sources (apps on ports, files and folders), gives each its
own hostname under `localhost`, and shows them one at a time under telescope's bar.

- **Open** (two frames): the real Sources page fills with the two kinds of source (an app on a
  port, a folder of files), then the name and its promise.
- **Chapter I, How it works** (four frames): the addresses (a plate of how a request is sorted
  by its Host), the frame and the bridge (a terminal card of real headers through galileo),
  the bar following a click, and the rule that galileo starts nothing (the waiting page).
- **Close**: the Sources page returns as a ghost under the name, the tagline, the repo address
  and the maker credit.

User direction, verbatim: "You are making one narrated explainer film: project `galileo`
(Galileo: the portfolio calls it "the inspector of a space", a small prototype with no live
demo and no screenshot). [...] Film what the code at the default branch's head really is and
does, and note in FACTS.md any difference from the portfolio's words. [...] Suggested length:
about 60 s; a short film is right here, do not pad it. Per SERIES.md, a quirq-ai repo ends with
the maker credit; end on the repo URL."

## Assets

- Brand truth: telescope's own look (dark ground, XO lime) appears only inside mounts, as
  captured. The film itself is the series' paper theme.
- The real product: no live URL. A LOCAL RUN of the cloned commit from a scratch copy
  (`git archive HEAD`), on ports 47410 (galileo) and 47411 (its sample app, Acme Notes), with
  HOME and the data folder in a scratch folder and a made-up `notes` folder as the only files.
  Captured 10 Dec 2026 with `../scripts/shoot.mjs` at 1440x900, 2x.
- Real command output from the same run (curl), typeset as a terminal card.
- The quality reference: the Innernet field guide film and this series' finished films.

## Customizations

- Voice Kokoro Bella at 0.85, paper look, music and marks from the shipped score (SERIES.md).
- Ends on github.com/quirq-ai/galileo and MADE BY QuirqAI with the q mark.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
