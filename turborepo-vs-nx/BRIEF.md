---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Turborepo trusts your lists. Nx goes and looks."
destination: embed
aspect: 1920x1080
language: en
audience: anyone who has met one of these names, or works beside people who use them; no need to know what a build is
length: 213s
angle: one shop of twelve parts, built by both tools, and the same tax change made three times
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film of the writings batch: one film for each topic of github.com/sharmasuraj0123/writings.
It tells the main idea of "Turborepo and Nx" from start to finish, so it has to stand on its own
for someone who will not read the article. It plays on qtube and on YouTube.

The question it opens with: two tools make the same promise, so which one do you need? The answer it
ends with: both remember the work; Turborepo trusts your lists, Nx goes and looks. So choose by
your lists. If they can tell the whole story, Turborepo is enough. If they can't, you want Nx.

The example: an online shop made of twelve parts. The tax goes from 20 percent to 21, one number in
one part, and a lamp in the shop's window has to go from 120 to 121. The film makes that same change
three times: once with everything written down right, once with a line missing from a list, once
with a word missing from a setting. The price on the lamp is the proof every time, and it is
still there in the last frame.

Parts: the open; I, Only what it touches; II, Who draws the map; III, Wrong, and green (night); the
close at dawn.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

1. **Question.** Two tools make the same promise: change one file, and only what it touches is built
   again. Which one do you need?
2. **Because** a big project is many parts, most of them made from others, one changed number can matter
   far from where it is written. Here: twelve parts, and the tax goes up.
3. **So** both tools build everything once and keep a copy of it. If nothing changes, nothing is built
   again.
4. **But** the tax did change, and it reaches six of the twelve parts. Both tools build those six, take
   the other six from memory, and the lamp costs 121. Both keep the promise, **so** the promise is not
   what tells them apart.
5. **But** to know which six, a tool needs a map of which part uses which. Who draws it?
6. Turborepo draws it from the list every part carries of what it uses. Nx starts from the same lists,
   **but** with its JavaScript plugin it also opens the code and looks.
7. **So** they part ways when a list is wrong. Someone works on the price, uses the tax, and forgets the
   list. Everything still works, **so** nobody notices.
8. **Then** the tax goes up. Nothing on Turborepo's map uses it, **so** one part is built, eleven come
   from memory, it reports success, and the lamp still costs 120. Nx found the tax in the code: six
   built, 121.
9. **But** looking is not enough, **because** both tools also believe their settings. Tell Nx that a
   part changes only when its own files do, and it ends the same way: one built, eleven from memory,
   success, 120.
10. **And** the wrong answer comes faster than the right one, **because** five parts were skipped that
    should have been built. (The surprise, measured.)
11. **So** a green check speaks for what ran, not for what was skipped. Try it once: change something
    at the bottom, and see if the top is built again. (The honest limit, and what to do about it.)
12. **Answer.** Choose by your lists. If they tell the whole story, Turborepo is small, quick and
    enough. If nobody can keep them true, or half of the project is Java, which Turborepo can't read, Nx
    is the one you need, **but** there is more of it to learn. Both remember the work. Turborepo trusts
    your lists. Nx goes and looks.

## Why the lead's first answer changed

It was: "One remembers work. The other understands the project." Both remember work, and both have a
map of the project. What differs is where the map comes from, and that is also what tells a viewer which
one they need. The example is the lead's (twelve packages, built by both, then one file changed), with a
shop around it, so that "wrong" is a price anyone can read.

## Assets

- The article: .src/writings/turborepo-vs-nx/, read in full, with its benchmark scripts (_bench/).
- The lab: `lab/run.sh` builds the twelve-part shop with both tools on this Mac, from copies that were
  already here, with a scratch HOME and the network closed. lab/out.txt is its output, and every number
  on screen that is not labelled otherwise comes from it.
- Both tools' own docs, source and release notes, read on the web at the newest tags (v2.11.15, 24.1.1).
- The quality reference: the Innernet field guide film, and git/ from this batch.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III, when a run that looks perfect is wrong: one lit window, eleven dark ones,
  and a green check over all of it. Dawn comes back with the choice.
- One drawing, all the way through: **a hill town of twelve workshops.** The four at the foot (tax,
  money, colors, dates) use nothing. The paths go up from what is made to who uses it. At the top
  stands the shop, with the lamp and its price tag in the window. A workshop that is built again has
  smoke and a lit window; one that is taken from memory stays dark and puts out its last copy.
- Over the town lies **the map**, a thin sheet with the same twelve marks. Its lines are the tool's
  belief: ink for what the lists say, a second ink for what Nx found by looking. The path from tax to
  price is on the ground in every frame. Whether it is on the sheet is the whole film.
- The lists are small boards on the workshop doors, with the real package.json lines on them. The code
  is on the bench inside, seen through the window: that is where Nx looks.

## Notes

- HUD counter: BUILT n, FROM MEMORY n, always adding up to 12: 12 and 0; 0 and 12; 6 and 6; 5 and 7 (frame 12); then 1 and
  11 (frame 13), 6 and 6 (14), 1 and 11 (17), 6 and 6 in the close. HUD badge: 12 PARTS, 1 CHANGE.
- "The price" is one of the twelve parts. The number on the tag is always "the lamp costs".
- Names in the voice: Turborepo, Nx, and two languages, JavaScript and Java. Shown only: npm, pnpm, package.json, inputs, ^, Ultracache, turbo
  boundaries, cache.
- The neighbour: chromium-deps tells of a shared shelf of finished pieces, each named by what goes in.
  This film never asks how a finished piece is found again, has no shelf, jar or name in it, and says
  "a copy" and "from memory". It asks how a tool knows what a change reaches, and what happens
  when it is wrong.
- Be fair: same shop, same change, same two at a time for both; each tool is shown being wrong once, and
  each tool's own guard is on screen. Times are one small shop, on one Mac, on one day, and say so.
- No version numbers in the voice. No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
