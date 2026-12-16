---
workflow: explainer-film
flow: automation
storyboard: yes
message: "So how do you keep two people and three agents on the same page? Put everyone who's watching in one room, and keep the truth in one place. The room is a mirror, never a second pen."
destination: embed
aspect: 1920x1080
language: en
audience: people who watch work on a shared screen, with others or with AI agents, and have seen two copies of it disagree; no code knowledge assumed
length: ~205s
angle: two real screens give two answers about one poster; a shared room makes everyone agree; then everyone agrees on something wrong
voice: kokoro:af_bella@0.85
---

## Intent

One film on the idea under the article Liveblocks, read for XO Space (quirq.xyz/liveblocks-for-xo-space),
a reading note that proposes a live room for each project. Showing everyone the same thing at the same
moment is the easy half. The hard half is that what they see must not become a second version of the
truth, because the people believe the screen and the agents go by the file. It is not a tour of
Liveblocks, of the article, or of XO Space.

**The article is a proposal.** Nothing in it has been built. The voice says so when the room first
appears. What is only proposed is drawn dashed as well as blue, from the first time it's on screen, and a
key, BUILT and PROPOSED, comes in when the hall first draws itself and stays in every frame after that.

User direction for the batch, verbatim: "just like how we created videos for projects I want to
make individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

1. **Question.** Three agents work through one list of jobs, and two people watch it. One screen says the
   poster is done. The other, at the same moment, says it isn't. How do you keep all five on the same
   page?
2. The list isn't confused, **because** it's one small file that all three agents go by, and only one program
   holds the pen: XO Space.
3. **But** a screen shows a copy, from the last time it asked, and each one asks every thirty seconds by its
   own clock. **So** two screens give two answers, for ten seconds on average.
4. They could ask every second, **but** nearly every answer would be: nothing new. **So** turn it round. Put
   everyone who's watching in one room, and when the file changes, say so once.
5. **But** XO Space has no such room. It's only a proposal, **so** we built a small one to try it. On its wall
   hangs a board with the list on it. It turns, and everyone sees it together.
6. **But** now there are two lists, the file and the board. The poster has the wrong date, **so** Nina turns the
   board back to waiting.
7. Everyone in the room agrees. **But** nobody starts, **because** the agents go by the file, and the file says
   done. A room can make people agree. It can't make them right.
8. **So** there's one rule: only XO Space writes on the board, and only what the file says. The board is a
   mirror.
9. **But** people still have something to say. **So** they leave a note. XO Space takes it to the agent, the
   agent starts again, the file changes, and then the board. Now all five are on the same page.
10. **But** the room is rented. A copy of the list leaves your computer, and two people who watch all day could
    use up a month of free minutes between Monday and Thursday.
11. **So** the room goes dark. **But** nothing is lost, **because** the truth was never in there.
12. **Answer.** Put everyone who's watching in one room, and keep the truth in one place. The room is a mirror,
    never a second pen.

Chapters: the question, The room, Two lists, Closing time (night), the answer.

## Assets

- The article: .src/writings/liveblocks-for-xo-space/, read in full, figures too.
- The code: XO Space 2.3.0 (github.com/quirq-ai/xo-space, MIT), its newest release, and its main branch.
- Liveblocks' own documentation and prices, read on 16 December 2026.
- The lab: lab/run.sh runs XO Space 2.3.0 on this Mac with two real windows on its own page, and a small
  room of our own with ten seats. lab/out.txt is its output. assets/captures/ has the two screens at the
  same second, with two answers.
- The quality reference: the Innernet field guide film, and the Git film in this series.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- The picture is one sheet, the night market's own building cut open from the side, that fills up as the film
  goes. In the middle, a small office: one book, and one pen on a chain. To its left, the workshop, where
  three agents work from the book, each a desk lamp that is lit while it works. To its right, at first, only
  open ground and two screens, each with its own clock. Then a hall draws itself there. On its wall hangs a
  board of six wooden slats, one for each job, on a pin at each end. A slat has three painted sides, WAITING,
  IN PROGRESS and DONE, and it can be turned: by a person with a pole, or by a wire from the pen.
- Solid ink is what is built: the office, the book, the pen, the workshop, the screens. Dashed and blue is what
  is only proposed: the hall, the board, the pole, the wire, the notes. Blue alone would not say it, because
  blue is the accent of the whole series.
- The poster's row is on screen from the first frame to the last: on two real screens, in the book, on the
  board. Its slat turns only when the voice says so.
- Nina turns the board with a long pole. A note is a slip of paper that goes in at the office window.
- Night falls on chapter III: the hall goes dark, and the lamps in the office and the workshop stay lit.
- The free minutes are a string of lamps from Monday to Thursday, eight a day, true to scale: one lamp is an
  hour for two people, and the twenty-fifth goes out on Thursday.
- The HUD's counter asks the film's question in its own words: ON THE SAME PAGE, OUT OF 5. It counts, of Nina,
  Tom and the three agents, how many have the poster as the file has it: 4 while Nina's screen is behind, 5
  when the board turns, 3 after Nina turns it back, 5 again when the board is a mirror, and 3 for a moment
  while the file is ahead of the board. It changes on the word, never before. The badge is
  THE FILE · ONE PEN.

## Notes

- Four words are new, each shown before it is named: XO Space, room, mirror, Liveblocks.
- The night market, its six jobs, Nina and Tom are made up, and the first frame says so. The pages, times
  and counts are the lab's: LOCAL RUN. Two windows stand in for two people, and three small programs for
  the agents. The room is our own. Liveblocks was not run, and the screen says so (15).
- XO Space 2.3.0 is made for one person on one computer, with no sign-in. Its chats and terminals already
  stream; the list of jobs does not. Both go on screen, small.
- Never say that the agents watch the board. They go by the file and ask XO Space to change it. In the
  proposal they are only named in the room, as at work.
- Not explained here, because they are films of their own: the watcher and its notes
  (xo-space-architecture), how one app talks to many agents (agent-control-plane), passing one message to
  many listeners (pubsub), two programs saving over each other (where-the-json-lives).
- Checked against the other films: "What the parser hears" has the series' flap board, in an airport, so
  there are no flaps here and no station. XO Space architecture has ten shop fronts on a square, so there
  are none here either. Blink has a long workshop cut open, with a saw-tooth roof, and its camera moves from
  room to room. This building is seen whole, with three small glass houses on a flat roof, and half of it is
  only proposed. No other film has slats on pins.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
