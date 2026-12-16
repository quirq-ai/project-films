---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "A container is an ordinary process that can see very little, and docker run is five programs passing it along."
destination: embed
aspect: 1920x1080
language: en
audience: people who use Docker, or have heard of it, and have never looked underneath
length: ~215s
angle: one command, docker run -it alpine sh, followed from Enter to exit
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film of the writings batch: one film for each topic of
github.com/sharmasuraj0123/writings. It tells the main idea of the Docker articles (a front
page and four parts) from start to finish, so it has to stand on its own for someone who will
not read them. It plays on qtube and on YouTube.

The question it opens with: what is a container, really? The answer it ends with: an ordinary
process that can see very little, and docker run is five programs, passing it along.

### The chain

1. **Question.** You type `docker run -it alpine sh`, and a moment later you seem to be inside a
   new computer. Docker calls it a container. What is a container, really?
2. It looks like one, **because** it has its own name, its own files and only two programs
   running. **But** ask how long it has been on, and it says over four days.
3. **So** look from outside. The machine underneath has over two hundred processes on its list,
   and one of them is your shell.
4. Inside it is process number one, outside the same process has another number. **So** there is
   no new computer. There is an ordinary process, and Linux shows it very little.
5. **But** somebody has to arrange that before the shell runs its first instruction. **So** go
   back to Enter: the docker you typed builds nothing, it only asks dockerd.
6. dockerd first only writes the container down. **But** nothing runs, **so** a second request
   says start.
7. **So** dockerd writes the list of what the shell may see, and passes it to containerd, which
   starts one small helper to stay with it. The helper calls runc.
8. runc starts a copy of itself. The copy asks Linux for its own views, trades the machine's
   files for Alpine's, and gives up most of its powers. **But** its new network is empty, **so**
   it waits at a gate while dockerd plugs in a cable.
9. The gate opens. **But** the copy does not start your shell: it turns into it. Same process,
   same number, a different program. (The surprise.)
10. **So** at your prompt only a tenth of a second has passed, **because** no new computer had to
    start. The one underneath had been on for four days. (The measured number.)
11. **But** that is also the limit. Every container there shares that one Linux, and Linux is
    the only wall between them. A separate computer is a stronger one.
12. Of the five programs, runc is gone, and the shell's parent is the helper, waiting. **So**
    `exit 7` shuts no computer down: a process ends, and the helper passes its 7 back up the
    line. **Answer:** an ordinary process that can see very little, passed along by five programs.

The parts: the open (what it looks like, and what it is); I, The relay (a request becomes a
record, then a list); II, The view, at night (the list becomes a process that can see very
little); III, On its own (who stays, what it costs, how it ends); the close.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## Assets

- The articles: .src/writings/docker/ (the front page and four parts), read in full, with
  every figure.
- The lab: lab/run.sh types the command into a real shell and watches it from both sides. Its
  output on this Mac is lab/out.txt. Every name, number and time on screen comes from there.
- The newest source: Docker Engine 29.10.2, containerd 2.4.3 and runc 1.6.0, read on the web.
- The quality reference: the Innernet field guide film, and the git film for care.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter II, inside Linux, where the view is made.

## Notes

- The voice names four new things: process, dockerd, containerd, runc. The shim is "a small
  helper" in the voice, with its real name on screen. Namespaces, capabilities, the fifo and
  pivot_root are labels only.
- "The machine underneath" is the Linux that runs the container. On a Linux computer that is the
  computer itself. On a Mac or a Windows PC it is the one small Linux that Docker Desktop runs.
  The lab is such a Mac, and the screen says so where the machine first appears.
- The HUD counter is the milliseconds since Enter in the traced run, then since exit. The badge
  is NEW COMPUTERS 0 STARTED, and stays true to the last frame.
- The lab's engine is 28.0.4. Where the newest one differs, the screen says so (a seventh
  private view, the clock).
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
