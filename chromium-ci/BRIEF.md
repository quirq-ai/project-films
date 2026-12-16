---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "A change gets into Chrome by passing the rules that travel with the code, and a good one leaves a new rule behind."
destination: embed
aspect: 1920x1080
language: en
audience: anyone who uses a browser and has wondered how it gets changed; no need to know code
length: ~220s
angle: one small real fix, followed from a proposal to the Chrome on your computer, and back to how the mistake got in
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film of the writings batch: one film for each topic of github.com/sharmasuraj0123/writings.
It tells the main idea of "CI/CD and releases", a chapter of the Chromium series, from start to
finish, so it has to stand on its own for someone who will not read the articles. It plays on
qtube and on YouTube.

The question it opens with: how does one change get into Chrome? The answer it ends with: it
passes the rules that travel with the code, and a good one leaves a new rule behind.

The example is real: change 8767157, "Don't show caret in disabled text controls", 7 November
2026. If you clicked in a greyed-out box on some pages, a cursor blinked there as if you could
type. The film follows the fix from the proposal to main, to the release branch, to the Chrome on
this Mac, where the same click now shows nothing. Every number about it is from Chromium's own
public records.

Parts: the open; I, Checked (who agrees, what is tested, and three tests that failed); II,
Released (how a release is made, and the rules that come along); III, Missed (how the mistake had
got in), at night; the close at dawn.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

1. **Question.** Click in a greyed-out box and a cursor blinks, as if you could type. It is a small
   mistake in Chrome, and someone has a fix. How does one change get into Chrome?
2. **But** nobody can simply put it in, because everyone shares one copy of the code, main, and
   about nine hundred changes go in every day.
3. **So** it starts as a proposal and has to pass rules, and the rules are files in that same copy.
4. **So** people can read them: one lists who may approve, and the author still needs a second
   person.
5. **But** people can't try every kind of computer, so other files describe jobs for machines. Each
   job takes its own copy of main with the fix in it, and reads in that copy what to test. So the
   rules travel with the code.
6. **So** six days of testing are over in sixty-seven minutes.
7. **But** three tests failed. So the machine takes the fix out and tries again: it still fails, so
   the fix is not to blame. The other two fail at random. Then the second person says yes, and the
   fix is in main.
8. **But** main is not the Chrome you use: it never holds still. So every two weeks a snapshot of
   it is set aside, and the fix made it in by two days.
9. **Because** the rules are files, they came too. One of them now says "release", so most of the
   jobs switch off. A few weeks later the box is quiet.
10. **But** then how did the mistake get in? The same way, with an earlier change, because no test
    checked for it. Rules only catch what somebody thought to write down.
11. **So** the fix brought its own test. It is in main now, and every later change there must pass it.
12. **Answer.** A change passes the rules that travel with the code, and a good one leaves a new
    rule behind.

## Assets

- The articles: .src/writings/chromium/ and .src/writings/chromium/ci-cd-and-releases/, read in full.
- The lab, on this Mac: `node lab/run.mjs` clicks in the greyed-out box in three versions of Chrome
  that are already here, and does the fix's own test by hand. Output: lab/out.txt, lab/shots/.
- The records: `python3 -I lab/records.py` reads Chromium's public pages about this one change,
  without signing in, and prints no names. Output: lab/records.txt, lab/records.json, lab/source/.
- The quality reference: the Innernet field guide film, and git/ from this batch.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III.
- The look: one travelling trunk, standing open. "Trunk" is what Chromium called main for years, and
  a trunk is what you pack when things must travel together. Its parts are the parts of the idea: the
  code in folded sheets at the left; at the right a list of names (who may approve), a rack of
  tickets (the jobs) and a row of cards (the tests); and a tag on the handle that says what this copy
  is. The fix is one lime sheet. Each job unpacks its own small copy of the trunk; the release is a
  second trunk with another tag and a thin rack; at night the row of cards shows a gap the shape of a
  greyed-out box; and in the last frame the gap holds a lime card.

## Notes

- HUD counter: the time since the proposal, in hours until the fix is in main (0, 1, 3) and in days
  from the snapshot on (2, 31, 39). It was going to be the number of the change in main, but an exact
  number leads to one change and its people. For the same reason frames 09 and 11 show minutes and
  hours since the proposal, and no time of day or date.
- HUD badge: IN YOUR CHROME, STILL BLINKING, until the release goes out in frame 15; then QUIET. It
  keeps the viewer's own computer in the story: a fix in main has not reached anyone yet.
- Names in the voice: main, release branch. Nothing else is named. "Job" is said for a builder,
  "proposal" for a change list, "copy" for a checkout, "cursor" for a caret, "fail at random" for
  flaky. The screen shows the real words once, small. A branch is never called a copy: the git film
  says it is one tiny file that holds a name, so here it is a snapshot set aside.
- People are "the author" and "a second person". No names, addresses or pictures from the review.
- The neighbours: blink tells how a page becomes a picture, and how many of its files are tests;
  chromium-deps tells what Chrome is put together from. This film starts with a finished fix.
- No version numbers in the voice. No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
