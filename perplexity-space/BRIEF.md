---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Code nobody trusts gets a small computer made just for it: little goes in, little gets out, and nothing is missed when it is gone."
destination: embed
aspect: 1920x1080
language: en
audience: people who use AI agents, or have heard that agents write and run code, and wonder where
length: ~218s
angle: one sandbox with one six-line program in it, asked for, used, asleep overnight, woken and deleted
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film of the writings batch: one film for each topic of
github.com/sharmasuraj0123/writings. It tells the main idea of the Perplexity SPACE articles (a
front page and four parts) from start to finish, so it has to stand on its own for someone who
will not read them. It plays on qtube and on YouTube.

The question it opens with: an AI agent has written a program that nobody has read. Where should
it run? The answer it ends with: in a small computer made just for it, where little goes in,
little gets out, and nothing is missed when it is gone.

### The chain

1. **Question.** You ask an AI agent to add up your receipts. It writes a program, six lines long,
   and wants to run it. Nobody has read those lines. Where should it run?
2. Not on your computer, **because** a program there can reach almost anything you can. A fenced
   corner is a weak wall, **because** it still shares one operating system with everything else.
   **So** give the program a computer of its own.
3. **But** nobody buys a computer for six lines of code. **So** this one is made of software. The
   system here is Perplexity's, called SPACE, and it calls such a computer a sandbox.
4. **So** the agent asks and one starts, with its own system, memory and disk, and none of your
   files. All it knows of yours is what the agent sends: two receipts, twelve and twenty.
5. **But** the third receipt is out on the web, and nothing leaves a sandbox by itself. **So** a
   gateway outside the wall makes the call, if the address is allowed.
6. **But** the website wants your password, and this program could steal it. **So** the gateway can
   add it on the way out. Eight comes back. The total is forty, kept in memory, not on the disk.
7. Then nobody calls, and an idle computer still uses up memory. **So** after six hours SPACE
   saves this one's memory and disk to files, and the computer is gone. (Night.)
8. **But** the next day brings one more receipt, two, and there is no computer to take it. **So** a
   row in a database answers: asleep, wake it first.
9. **So** the agent asks, and a new computer is filled with the old memory. A fresh start would say
   two. This one says forty-two. (The surprise, measured here: it was gone for half an hour, and by
   its own clock less than a hundredth of a second had passed.)
10. The job is done, **so** the sandbox is deleted: the row first, the files about an hour later.
    What lasts is what came out: forty-two.
11. **But** nobody ever did read those six lines. What if they had wanted out? Perplexity let twelve
    AI models try: none got through the wall, and seven found a way round the gateway when a few
    addresses were allowed. It fixed both ways round, **but** every address you allow is still a
    possible way out. (The honest limit.)
12. **Answer:** a small computer made just for it. Little goes in, little gets out, and nothing is
    missed when it is gone.

The parts: the open (why it needs a computer of its own); I, What goes in (almost nothing of
yours); II, What is left, at night (a row and a file, then the same total); III, What gets out (the
test); the close.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## Assets

- The articles: .src/writings/perplexity-space/ (the front page and four parts), read in full,
  with every figure.
- The source they read: github.com/perplexityai/SPACE, public (Apache-2.0, checked signed out on
  16 Dec 2026). Every claim was read again at that day's newest commit, 3a05903a.
- The test: Perplexity's "Escaping SPACE", Part I (23 Sep 2026) and Part II (11 Nov 2026). The
  articles (10 Dec 2026) do not mention it. Part II calls the first wall runs "weak evidence" and
  repeats them with twelve models told to attack the wall, so the film uses those.
- The lab: lab/run.sh, a small virtual computer on this Mac. Its output is lab/out.txt.
- The quality reference: the Innernet field guide film, and the git film for care.

## What ran, and what did not

- Ran here: a real virtual computer (QEMU with Apple's hypervisor, the Linux kernel Docker Desktop
  ships, a disk made from the public alpine image). It was started, given the program, put to sleep
  in a file, ended, and woken in a new one. It is a stand-in and the screen says so: LOCAL RUN, A
  SMALL VIRTUAL COMPUTER ON A MAC, NOT SPACE. A clean copy of the sleeping computer is kept in
  .hyperframes/scratch/asleep, so it can be woken again after a longer sleep (copy its a.* files over
  scratch/vm, then lab/run.sh wake).
- Did not run: SPACE itself. It needs Linux with KVM and Firecracker. What SPACE does is labelled
  FROM THE SOURCE, and the website and its password are labelled EXAMPLE.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter II, when the computer is gone and only its files are left.

## Notes

- The voice names three new things: SPACE, sandbox, gateway. Snapshot, Firecracker, microVM, the
  operation ids, the 409 and the egress rule are labels only.
- "Password" stands for any credential a request carries in a header, which is what SPACE's gateway
  can add. It is a setting, not the default, so the voice says "can".
- SPACE has two words that sound alike. Paused keeps the memory where it is. Suspended saves it and
  frees the computer. The idle rule suspends, so the voice says "saves this one's memory and disk
  to files", never "pauses".
- Coder's film is about the row and who picks it up. Here the row gets one sentence: it answers when
  there is no computer. Docker's film ends on "a separate computer is a stronger wall". This one
  starts there.
- What the voice leaves out goes on screen, small. Frame 12: 6 hours without access or commands.
  Frame 15: SPACE sets the clock right after a wake. Frame 18: 12 models, 3 tries each, up to 2
  hours, their own test, not a proof. Frame 19: before the fix, without hints; none allowed, 0 of 54
  runs, nine models. Frame 20: tried again after the fix with nine models.
- The HUD counter is the program's own total: 0, 12, 32, 40, the same 40 all night, 42. The badge is
  PASSWORDS INSIDE, NONE, and stays true to the last frame.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
