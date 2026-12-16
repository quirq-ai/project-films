---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "One program, one database, and every start and every stop is a row that somebody picks up."
destination: embed
aspect: 1920x1080
language: en
audience: people who have pressed a button and got a computer in the cloud, and never asked who built it; no knowledge of Coder, databases or Terraform needed
length: 219s
angle: one workspace, my-ws, followed through one day, from the press of the button to the stop in the evening
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film for the topic "Coder" of github.com/sharmasuraj0123/writings (six articles on the
open source project coder/coder). It stands on its own for someone who will not read them. It
plays on qtube and on YouTube. Coder is another company's project, not ours: the film explains
an idea with it and does not sell or rate it.

The question it opens with: you press Create workspace, and a little later a computer is ready.
What happened in between? The answer it ends with: one program, one database, and every start
and every stop is a row that somebody picks up.

Five parts: the open; Morning (a row, and who takes it); Day (a workspace that calls home);
Evening (nobody is counting), at night; the close at dawn.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

The lead's answer said "every step". The film itself shows a step that is not a row (what you
type in the terminal), so the last line says what is exactly true, and what the viewer has just
watched twice: every start and every stop.

## The chain

1. **Question.** You press Create workspace, and a little later a computer is ready. What
   happened in between?
2. **Because** the answer comes before anything is built, something must remember the wish: the
   program writes three rows (the workspace, its first build, a job) and answers "created".
3. **But** a row can't do work, **so** three workers wait inside the same program and a bell
   wakes them. The bell may fail: the row is still there, and they look every 30 seconds.
4. **So** one of them asks for the oldest job nobody has started, and its name goes on the row
   in the same step.
5. **But** big teams run many workers, and several ask at once. **So** each one skips a row that
   somebody already holds. Measured: 12 asking at once, 300 jobs, none taken twice; without that
   rule, about five workers a job.
6. **So** one worker opens the template and Terraform builds it: one container, one disk. The
   result goes back into the rows, with a time to stop.
7. **But** nobody can reach into the new workspace, **so** it gets a copy of the same program
   from the server, starts it, and calls home.
8. **So** now you can open a terminal in it, with that program again. The server checks,
   introduces and steps aside. What you type there is the one thing here that is never a row.
9. **But** you go home, and nothing in the workspace is counting. The stop time is a cell in the
   database, and it moved ahead while you stayed connected.
10. **So** once a minute the server asks the database whose time is up. At 18:28 it is my-ws.
11. **But** nothing is turned off yet: the server writes two more rows, build 2, stop, and a job,
    and a worker picks it up as in the morning. The viewer can see this coming, which is the point.
12. **But** the rows are all the server knows. Put last night's copy back, and my-ws runs on with
    nobody to stop it. **Answer:** one program, one database, and every start and every stop is a
    row that somebody picks up.

## Assets

- The articles: .src/writings/coder/ (the front page and six parts), read in full.
- The source and the docs of coder/coder at v2.37.8 (the articles' pin) and v2.40.2 (the newest
  release on the day), read as raw files on the web.
- The lab: lab/run.sh runs Coder's own table definitions and queries in a plain Postgres on this
  Mac; lab/out.txt is its output.
- The quality reference: the Innernet field guide film and the Git film.

## What ran, and what did not

- Nothing ran for the essays: no Coder server was started for them. None was started for this
  film either: the copy of `coder` on this Mac is the small build without the server, and the
  film downloads nothing.
- What did run here: Coder's 127 tables and its own query texts, in a plain Postgres, with a
  made-up person, template and workspace and a made-up clock. Our loops stand in for the workers.
- So each frame's fig line says which it is: FROM THE SOURCE, RUN ON THIS MAC (Coder's tables and
  queries, no Coder server), or EXAMPLE (the day's times and the template's eight hours).

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on Evening.
- The HUD counter is BUILDS: 0, then 1 when the first rows are written, then 2 when the stop is
  written. It is Coder's own `build_number` for my-ws.
- The badge is 1 PROGRAM, 1 DATABASE: the same program is the server, its workers, the part
  inside the workspace and the command on the laptop.

## Notes

- Coder's own words (provisioner daemon, pubsub, SKIP LOCKED, agent, deadline) appear on screen
  next to the thing, never in the voice. The voice names four things: Coder, my-ws, the template,
  Terraform.
- "The program" until the workspace has its own copy; after that, "the server" for the copy that
  holds the database.
- The workers are part of that same program, so the voice never says "the program builds nothing"
  or "the server doesn't turn it off". It says "nothing is built" and "nothing is turned off yet".
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
