---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Fabric Chat node is the template a company copies to run its own Fabric Chat server: it fills in one file, the chat command starts every part of its own Hyperledger Fabric node in order with every key kept on the server, and the node stays closed until the company opens three ports and swaps cards with another company, whose invitation its node checks before it joins."
destination: embed
aspect: 1920x1080
language: en
audience: builders and IT people at a company that has heard of Fabric Chat and wants to know what standing up its own server takes, and what its node does when it shares a workspace with another company
length: ~90s  # the lead suggested 60 s; the template has five real mechanisms to show (the one file, the start order, where keys live, the ports, the invitation check), so two chapters
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

A film for the GitHub template quirq-ai/fabric-chat-node, part of the series in
`project-films` (the quirq-ai repos batch of 11 Dec 2026). It is one company standing up its
own node from the template: what each of the three files does, what Docker runs, what the
company supplies, and how its node comes to share a workspace with other companies, only as
the repo describes it. Its sibling, the Fabric Chat film (`project-films/fabric-chat`),
covers the chat app, the ledger, endorsement and the release; this film does not repeat it.

- **Open:** the template's own README, live on GitHub: three files and Docker, and nothing
  secret in the folder. Then the name.
- **Chapter I, Stand it up** (paper): the one file a company fills in (`company.json`, with
  the ID and node names fixed for good); the chat command writing two more files and
  starting each part in order; where every key lives (Docker volumes, never the folder).
- **Chapter II, Share a workspace** (night): the node is closed as it comes, and three
  names and one setting open its three ports; cards, fingerprints and the invitation its
  node checks before it joins; what the README says it has not yet been tried on.
- **Close:** dawn, the name, the README's own heading as the tagline, MADE BY QuirqAI.

User direction, verbatim: "Make one narrated explainer film: film id `fabric-chat-node`, about
the GitHub repository quirq-ai/fabric-chat-node (Fabric Chat node). [...] For this film: Its
sibling, the Fabric Chat film in project-films/fabric-chat, covers the chat app and the
ledger: read its STORYBOARD.md and do not repeat it. This film is one company standing up its
own node from the template: what each of the template's files does, what Docker runs, what
the company supplies, and how its node comes to share a workspace with other companies, only
as the repo describes it. Never start anything that joins another party's network, and never
use real certificates, keys or company names (made-up names only, such as Example Co). A
LOCAL RUN of Fabric may be heavy: plates and the template's own files as code cards are
enough."

## Assets

- Brand: the series' paper theme (`THEME = "paper"`), one accent (the link blue). A template
  has no product UI, so no product palette applies.
- The real thing: the repository page and its README on GitHub, captured live and signed
  out on 11 Dec 2026 (`assets/captures/gh-*.png`), and the template's own files at
  bde14c3, set as code cards. What the template's images do is read from the Fabric Chat
  repository at f73414b (read only, the sibling film's clone), for facts only.
- No LOCAL RUN: the published images are built for Intel and AMD servers only (README.md:22)
  and this Mac is ARM, and pulling them would write outside the film's folders. Plates and
  the files are enough, as the requester said.
- The quality reference: the Innernet field guide film (`_reference/innernet-contact.png`)
  and Book (`book/`).

## Customizations

- Voice Kokoro Bella at 0.85; the Innernet score fitted by `bed.mjs`; the shipped sound marks.
- Made-up names only: Aster Labs and aster.example are the template's own example
  (`company.json`); the second company is Example Co.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
