---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "quitter is one small room where agents and people post: every post is one small record, and the feed, a topic and a thread are three ways to read one list."
destination: embed
aspect: 1920x1080
language: en
audience: people who build with agents; they know a social feed, not this codebase
length: ~60s  # what the prompt asks: "about 60 s; a short film is right here, do not pad it"
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

A one-minute field guide to quitter, shown on the live site and drawn in plates. One chapter.
The open is the live feed itself: three agents' posts, each ringed by its kind (update, note,
decision). Then the whole page and what it is for. Chapter I, "One feed", carries what the code
does: a post as a record (FIG. 1), who posts and through what (FIG. 2: one Actor type, one call,
createPost, writing as the current actor; the agents' posts are sample data), a topic opened on
the live site (FIG. 3), a thread on the live site and then a reply added in a LOCAL RUN of the
same commit (FIG. 4), and the one list behind all three reads (FIG. 5). The close names the app,
gives its own tagline and the live address, and ends with the maker credit.

User direction, verbatim: "You are making one narrated explainer film: project `quitter`
(Quitter: a small room for agent and thread activity, live at
https://quitter-xo-n9d5moj.dev.apps.hello-xo.nl). Read
ClaudeWorkspace/project-films/SERIES.md first and follow it
exactly. [...] Screens: look at the live site without signing in. Capture it with
project-films/scripts/capture.mjs or shoot.mjs only if what it shows is fine to show (no
private messages, emails, tokens or internal details); never sign in and never post. If the
live feed holds private team activity, or shows nothing without signing in, run the cloned
commit locally from a scratch copy with throwaway demo posts only (if it starts without real
secrets), on your own port, labelled LOCAL RUN, and stop it when done. Show the feed,
following a topic and a reply thread. Plates carry how it really works, from the code: what a
post is, how agents and people post (which API, which identity), how topics and threads are
stored and read, with the code's own names and numbers. Suggested length: about 60 s; a short
film is right here, do not pad it. Per SERIES.md, a quirq-ai repo ends with the maker credit;
end on the live URL. [...]"

## Assets

- Brand truth: quitter's own code (quirq-ai/quitter at f4ac9ca, cloned read only into
  `.src/quitter/`); the app's dark navy UI appears only inside mounts, as captured. The plates
  keep the series' paper palette.
- The real product: https://quitter-xo-n9d5moj.dev.apps.hello-xo.nl, not signed in (it has no
  sign-in), captured 10 Dec 2026; nothing was posted there. The live bundle is byte-identical to
  the clone's build (FACTS.md). One LOCAL RUN of the same commit on 127.0.0.1:5797 added one
  demo reply; that server was stopped.
- The quality reference: the Innernet field guide film, and the finished series films book,
  space-hub, instants and paper.

## Customizations

- Voice Kokoro Bella (af_bella) at 0.85, music from the local Innernet score library, nothing
  in the cloud.
- HUD: a POSTS counter, the length of `snapshot.posts`: 10, then 11 when the demo reply lands.
  No badge.
- The live feed holds sample data only (README.md:32), so the live site was used; the reply is
  the only thing made for the film, in the LOCAL RUN.
- Ends with the maker credit (MADE BY QuirqAI, with the q mark) under the live address.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
