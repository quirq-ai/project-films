---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "A game's timer is one number on one row. Nothing runs while you are gone, so the wait is for you."
destination: embed
aspect: 1920x1080
language: en
audience: people who have played a phone game with a build timer, or have watched somebody check one
length: 174.6s
angle: one tower on one castle, tapped at nine and ready at five, with the game's server switched off in between
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film for the writings topic "Game timers" (one article: "Nothing Runs While You're Gone"). It has
to stand on its own for someone who will never read the article. It plays on qtube and on YouTube.

The question it opens with: your castle needs eight hours. What is running while you are gone?

The answer it ends with: nothing. A timer is one number on one row. And the same number calls you back.

The one example: one tower on one castle. You tap at 09:00:00 on 16 December 2026, and it is ready at
17:00:00. As a computer keeps it, that moment is the number 1797433200. The film follows that number
from the tap to the finished tower: on the row, on a dial, through a switched-off server, on a phone.

Five parts: the open; I, One number; II, Switched off, at night; III, Who the wait is for; the close.

The turn is in frame 13. If nothing runs, nothing needs the eight hours. Eight seconds, eight hours and
eight years are the same work for the server, so the wait can only be there for the player. The film
does not need to guess at anybody's motives to say it: it follows from the count.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

1. **Question.** You tap, your castle starts a tower, it needs eight hours, you leave. What is running
   while you are gone?
2. **Because** the screen was counting down, it feels as if something must still be counting.
3. **But** the tap did one thing: the server looked at the clock, added eight hours, and wrote one
   number on your castle's row.
4. **So** when you come back it compares two numbers, the clock and your row. A sundial works the same
   way: nothing in it moves, and it is right whenever you look.
5. Is one number enough? Switch the server off for the eight hours. The kind that counts still has eight hours
   to go. The kind with the number has the tower finished, at five on the dot. (The surprise, measured.)
6. **So** at five, nothing happened. Only the answer changed, for whoever asks next.
7. **But** some things cannot wait to be asked, like telling everyone that a contest is over. Those need
   a real alarm: one for each contest, not one for each castle. (The limit.)
8. The count: 28,800 looks at your castle against two, and two for any wait. **So** the server does not
   need the wait. The eight hours are for you. (The turn.)
9. **So** the same number goes to your phone, which rings at five by itself. It has a name: play by
   appointment.
10. Does it bring people back? A little: nineteen in a hundred against eighteen, in one public test.
11. Is it fair? Ask what you lose by staying away. The tower just waits. Games that take something back
    now get a higher age label in most of Europe.
12. **Answer.** Nothing. A timer is one number on one row. And the same number calls you back.

## Assets

- The article: .src/writings/game-timers/ (read in full, with its ten figures and _compute.py). It is
  open about what it is: "Inferred from shipped behaviour and public talks, not from anyone's source
  tree". Nothing in the film rests on how a real game is built inside.
- The lab: lab/run.sh, a made-up game server of ours in one short Python file (lab/castle.py), seven
  made-up castles, two ways to keep a timer. What it printed is lab/out.txt. lab/real.sh does the same
  with eight real hours: tapped at 09:00:00 (UTC+2) on 16 Dec 2026, then switched off.
- Primary sources for the rest, read 16 Dec 2026: PEGI, Supercell's own posts, a public data set counted
  again, a 2013 paper on game design, Apple's and Android's documentation, a museum's cannon dial.
- The quality reference: the Git film (the bar, not the shapes) and the Innernet field guide.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter II, while both servers are off. Day returns on chapter III.

## Notes

- Our own castle, drawn for this film: a gatehouse, a keep, one finished tower, and one stump inside a
  scaffold with nobody on it. No game's art, look, names or logos. The example is never a real game.
- Two instruments carry the film. The hourglass is what you imagine: it only works while it stands and
  runs, and switched off it lies on its side. The sundial is what there is: no moving part, a pin at V,
  and right again the moment the light is back. The sundial hangs on the castle's own wall.
- The pin on the dial, the number on the row and the number on the phone are one number. It is drawn the
  same way in all three places and looks the same in frames 04 to 17.
- Frame 10 is a real old instrument: a cannon dial. A lens lights the fuse of a small cannon at noon,
  for everybody at once. It is the sundial with an alarm added, which is exactly the exception.
- The corner counts LOOKS AT YOUR CASTLE by the server that keeps only the number, as the lab counts them:
  1 after the tap, 2 after the return. In 07, in 08 before the server is on again, and in 12 it says 1,
  because the return has not happened yet, and so that it never seems to count the other server. The
  badge: BUILDERS AT WORK, 0.
- The clock was moved by eight hours while the servers were off (a server that is off cannot tell), and
  the screen says so in 07. A run with eight real hours was started as well (lab/real/); it had no answer
  when the film was made, so it is not in the film and not in the repository.
- The number 1797433200 is the hero: the same letters, size and colour on the row (04), on the pin (05), on
  the server (07 to 09, 14) and on the phone (14). In 17 all three show it at the same moment.
- What we only imagine is dashed, and 02 says so. The date is never near the sundial, because on
  16 December the sun has set by five in much of that time zone.
- What is known and what is an opinion never share a style. Frame 15 is a count, with its limits on
  screen (one game, one test, a wait that can also be paid past). Frame 16 is a test that the article
  proposes, named as its opinion, next to a rule that is a fact.
- Real names appear as plain text, and only for facts read at their own source: PEGI, the puzzle game of
  the test, and one game that halved its waits in November 2026. None of them is said in the voice.
- "Brings you back" became "calls you back". The number does call: the phone rings. Whether you come is
  up to you, and the one public test found only a small effect.
- Other films in the series already have three clocks on a wall, an arc of thirty moons, a square with
  ten shops, a market hall, a hill town and a departures board. None of them is used here.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
