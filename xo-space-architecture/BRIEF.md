---
workflow: explainer-film
flow: automation
storyboard: yes
message: "So how does the screen know? Nobody told it. The watcher looks, once a second, and writes down what it sees."
destination: embed
aspect: 1920x1080
language: en
audience: people who let AI agents work in a few projects at once and wonder how one screen can keep up; no code knowledge assumed
length: 209s
angle: an agent starts work in a tea shop's folder, nobody reports it, and a screen shows it all the same
voice: kokoro:af_bella@0.85
---

## Intent

One film on the idea under the article XO Space: the architecture (quirq.xyz/xo-space-architecture),
which calls the app "a small operating system" for a folder of projects: your projects can have what
your computer has, one list of everything at work, and nothing has to report in. Looking beats being
told. It is not a tour of the article, or of XO Space.

User direction for the batch, verbatim: "just like how we created videos for projects I want to
make individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

1. **Question.** You start an agent in a new folder and open a screen. The folder, the agent and its
   changes are all there. Nobody told the screen. How does it know?
2. An operating system knows what's running **because** it starts everything itself. **But** this screen didn't
   start the agent. You did. Each agent could ring a bell, **but** who'd notice the one that forgot?
3. **So** nobody rings. One small part of the app, the watcher, looks around once a second. It goes
   through the folders, finds a new one, and writes that down.
4. **But** a folder can't say who's at work in it. The agent can: it keeps a log for itself, and the
   folder's name says where.
5. **But** a log only gets longer. **So** the watcher leaves a bookmark, and goes on from there.
6. **But** the log holds your words and your files. **So** the watcher's notes are short: when, what was
   done, and to which file.
7. **So** the screen has nobody to ask. It reads the notes. Your projects have the list your computer has,
   like a small operating system of their own.
8. **But** most looks find nothing, and they aren't free. A bell costs nothing until it rings. **So** why
   look?
9. **So** switch the whole app off. The agent works on and makes five more changes. A bell would have
   rung with nobody there.
10. **But** the log is still there. **So** when the app is back, its first look finds all five, each with
    its own time.
11. **But** it sees only what's in a log, and only in the folders it goes through.
12. **Answer.** Nobody told the screen. The watcher looks, once a second, and writes down what it sees.

Chapters: the question, A look around, The notes, Lights out (night), the answer.

## Assets

- The article: .src/writings/xo-space-architecture/, read in full.
- The code: XO Space 2.3.0 (github.com/quirq-ai/xo-space, MIT), its newest release.
- The lab: lab/run.sh runs a copy of it on this Mac beside Claude Code, and tells neither about the
  other. lab/out.txt is its output, and assets/captures/ has the real page by day and after the night.
- The quality reference: the Innernet field guide film, and the Git film in this series.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- The picture is a town square. Each project is a shop, ten of them round the square, and the tea shop
  is the new one. In the middle stands a small round hut with a lens on its roof that turns once a
  second: the watcher. Some towns have one, a camera obscura: nobody tells its table what the town is
  doing. Inside the tea shop the agent works at a desk by the window and keeps its log.
- Night falls on chapter III: the hut is shut and dark, and one window in the square is still lit.
- The tea shop is on screen from the first frame to the last. The page is XO Space's own, in "linen",
  one of the looks it comes with, which sits well on paper.
- The HUD counter is CHANGES NOTED, the agent's changes the watcher has written down in the lab: 0
  until the page first shows the files, 3 by day, still 3 all night, 8 once it's back. The badge is TOLD BY NOBODY.

## Notes

- Four words are new, each shown before it is named: watcher, log, bookmark, notes. The code calls
  them watcher, transcript, offset and timeline; the screen says so once, small.
- The square, the shops and the menu are made up: EXAMPLE. The folders, files, times and sizes are the
  lab's: LOCAL RUN.
- The model behind Claude Code is a stand-in that hands out the next job. The agent, its log and
  everything XO Space does are real. The screen says so.
- "The screen" is XO Space's Activity page, the one page drawn from the notes alone. Costs, chats,
  to-dos and the list of projects come from other places: never say that everything in the app comes
  from the watcher.
- Checked against the other films. The bookmark is a mark in the margin, not a ribbon: kafka and pubsub
  have ribbons. The watcher is a hut with a lens, not a night round with a lantern (harbor, kafka) and
  not a tower (j-space, what-compression-keeps).
- Do not explain how one app talks to many agents (agent-control-plane), what XO Space shows (xo-space)
  or what a session is (claude-code-session): they are films of their own.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
