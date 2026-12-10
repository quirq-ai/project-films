---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "vercel-activity is a public page of the deploys of our workspace's Vercel projects, cut from a private account by two short lists: workspace.json says which projects, the code's eight fields per deploy say what of them, and a commit message also needs GitHub to call its repo public."
destination: embed
aspect: 1920x1080
language: en
audience: builders and visitors who follow the workspace's projects; they know what a deploy, a commit and a Vercel project are
length: ~109s  # target 60 was a suggestion; two pages and two lists to show, two chapters, nothing padded
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film in the quirq-ai repos batch (SERIES.md, 11 Dec 2026), for the qtube library. Its
sibling github-activity (finished, `../github-activity/STORYBOARD.md`) is about gathering
public data with a read-only token and a cache. This one leads with what is different here:
the source is a private Vercel account, and the film is about what is cut away before
anything reaches the public page. It does not repeat the sibling's beats (server and token
plate, cache dial, no-token page, public-only-twice plate).

- Open: the public page of a LOCAL RUN, then the private account as a cabinet with two walls
  between them; the name and its one-line promise.
- I · What gets through (paper, about 38 s): five made-up projects in, three out; a row per
  deploy (a private repo shows a hash, not a message); a card per project with its custom
  domain only; the /account page, naming only workspace projects. All real screens of the
  local run.
- II · Two lists (night, about 36 s): the real workspace.json and the check that uses it;
  the eight fields of PublicDeployment against the README's never-shown list; the
  anonymous GitHub check a commit message needs, which fails closed; the proof: 165 copies
  of an email address in the stand-in API, zero on the page.
- Close: callback to the open, the name, the repository's own description, the address,
  MADE BY QuirqAI.

User direction, verbatim (the note in `projects.json`): "Not on the portfolio: the README
and the code are the sources. No live deployment found on 11 Dec 2026
(vercel-activity.vercel.app is someone else's site). It needs a Vercel token: never use the
requester's Vercel login, token or connectors. If the code can run on plainly made-up data,
film that as a LOCAL RUN; otherwise its data path is plates and its code is cards. Never
show an /account page with a real account. Its sibling github-activity has its own film in
project-films/github-activity (same batch): if project-films/github-activity/STORYBOARD.md
exists, read it and do not repeat it."

From the lead's brief: "Find what this one does differently and lead with that." "Never call
the Vercel API with any credential." "If the code can run against a local stand-in for the
API serving plainly made-up projects and deployments (made-up names, such as example-site),
film that as a LOCAL RUN on loopback with a scratch HOME."

## Assets

- Brand: the series' paper theme, a night chapter for II, dawn for the close. The product's
  own UI only inside mounts, as captured. The repository has no logo file, so the name is
  typeset.
- The real product: no deployment, so the unchanged code at 89336e0 runs on loopback against
  a local stand-in for the Vercel REST API that serves only made-up data (FACTS.md, "The
  local run"). The only change to the scratch copy is its workspace.json, which lists the
  three made-up repos instead of the real seven.
- Quality reference: the Innernet field guide film (`_reference/innernet-contact.png`) and the
  Book film's patterns (mounts, callouts, keyed plates, terminal card, close).

## Customizations

- Voice Kokoro Bella (af_bella) at 0.85, local, with "Vercel" respelled "Versell" and "IDs"
  as "eye dees" for the voice only (`src/script.mjs`, SAY). Music: the shipped Innernet score
  through bed.mjs: open, lift into I, pluck for I, dusk into II, night for II, shelter under
  the proof, dawn and resolve for the close.
- Every local run frame says LOCAL RUN in its fig line or label, and MADE-UP DATA where the
  page is first shown.
- The HUD counter tells the film's numbers as they change: PROJECTS ON THE PAGE 3 (5 ON THE
  ACCOUNT while F04 counts them), FIELDS PER DEPLOY 8 in F10 and F11, EMAILS ON THE PAGE 0 at
  the proof, then the page's 3 again at the close.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
