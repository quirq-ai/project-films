---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Git carries your work, gh only asks, and GitHub makes the pull request and keeps it."
destination: embed
aspect: 1920x1080
language: en
audience: people who type gh pr create, or have an agent that does, and have never asked who does what
length: ~200s
angle: one drawing, offered to a shared bird guide, from the first keystroke to the merge
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film of the writings batch: one film for each topic of github.com/sharmasuraj0123/writings.
It tells the main idea of "Anatomy of GitHub CLI" (who owns the result of a command) through one
pull request, and has to stand on its own for someone who will not read the article. It plays on
qtube and on YouTube.

The question it opens with: you type gh pr create, and a moment later there's a pull request on
GitHub. Who made it? The answer it ends with: GitHub did. Git carried your work there. And gh? It
asked.

Five parts: the open; I, The railway (Git carries the work); II, The telegraph (gh can only ask),
at night; III, The page (GitHub keeps it); the close.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

1. Question: you type one command, and a pull request appears on GitHub. Who made it?
2. Your work starts in one place only: a heron you drew, saved with Git on your computer.
3. To get it into the shared guide you make an offer: a pull request.
4. So two different things must reach GitHub, the work and the offer, and each has its own line:
   Git carries work, gh carries messages.
5. But gh knows nothing about your project, so it asks Git, and learns that the heron was never sent.
6. Because gh does not carry work, it starts Git once more, and Git takes the branch over.
7. But a branch at GitHub is not an offer, and Git cannot make one. Only GitHub can.
8. So all that is left for gh is to ask: one short message that names two branches.
9. GitHub opens number seven and sends back its address. We looked for a copy on our side and found
   none.
10. Because the answer is all that gh ever knows, losing it makes gh report a failure although the
    page is there. So look before you ask again: gh does that itself for a pull request, and did not
    for a bug report.
11. And because the page is at GitHub and names a branch, it lives on without gh: a friend writes on
    it, Git alone updates it, GitHub merges it.
12. Answer: GitHub made it. Git carried your work there. And gh asked.

## Assets

- The article: .src/writings/gh-cli/ (and .sources/text/gh-cli.txt), read in full.
- The lab: lab/run.sh runs the real gh and the real Git against a made-up GitHub on this Mac;
  lab/out.txt is its output.
- The drawing: lab/draw.mjs makes the heron, with short legs and with long ones. The same lines are
  for the plates.
- The quality reference: the Innernet field guide film, and git/.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter II, the telegraph, and it is morning again for chapter III.

## Notes

- The picture: two stations, your computer and GitHub. A railway runs between them, and a telegraph
  wire beside it. `main` is the main line, `heron` a branch line. The pull request is notice number
  7 on the board in GitHub's hall. The heron itself is on screen from the second frame to the last.
- git/ has a cabinet of drawers and git-worktrees/ has desks. No cabinets, drawers or desks here.
- The HUD counter is the number of messages gh has sent in the lab's one run: 0, then 5 questions,
  then the sixth, which asks. It stands still through chapter III: nothing there needs gh. In 12 and
  13, which show other runs, it counts the answers we lost instead: 0, 1, 2.
- Everything that looks like output is the lab's real output, marked OUR RUN, A MADE-UP GITHUB ON
  THIS MAC. What was tried with a cut line was tried on that stand-in only, and the voice says so.
  What only the real GitHub does (frames 15 to 17) comes from its documentation and is
  drawn, not shown as a run. No GitHub logo.
- "Page" always means the pull request. "Offer" is used until the name is given, and for what it is.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
