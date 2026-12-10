---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Fabric Chat is a Slack-style team chat where every message is a transaction on a Hyperledger Fabric ledger: each company runs its own node, a shared workspace is kept by every company on it, and the app shows the steps, blocks and hashes behind each message."
destination: embed
aspect: 1920x1080
language: en
audience: builders and technical buyers who know what a team chat is and have heard of blockchains, but have not seen Fabric's endorse, order and commit flow
length: ~120s  # 119.6 s as built; the series asks 60 to 120 s; projects.json suggests about 120 s; three chapters fit the material without padding
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One narrated explainer for Fabric Chat (quirq-ai/fabric-chat, version 0.3.0), part of the
project-films series. Three chapters between an open and a close:

- **Open.** The hook: a real message in the sandbox's #general with its receipt (endorsed by
  two companies, committed in about a second). Then the name and its promise: a Slack-style
  team chat where every message is a transaction on a Fabric ledger.
- **I · Each company** (its own node · one shared ledger): each company runs its own node (a
  plate), a workspace is one ledger kept in full by every company on it (a plate), and the
  side-by-side screen where Alice, Bob and Carol each talk to their own company's peer.
- **II · Its own server** (a template · a card · a release): a company on its own server
  with real sign-in, two companies set up apart sharing a workspace, and version 0.3.0:
  three public images that a clean machine checked 86 ways before they shipped.
- **III · Under the hood** (sign · endorse · order · commit), at night, because it is the
  part of the product that runs out of sight: the four steps of a transaction (a plate),
  the app's own "Under the hood" panel showing them for one message, the chain of block
  hashes (a plate with the real hashes), and a private channel where an outside company
  holds only a hash.
- **Close.** Dawn, the open's chat returns as a ghost, the name, the tagline, the credit.

User direction, verbatim: "You are making one narrated explainer film: project `fabric-chat`
(Fabric Chat: a Slack-style team chat where every message is a transaction on a Hyperledger
Fabric ledger)." "Suggested length: about 120 s. There is no live URL, and running it needs
Hyperledger Fabric and Docker, so do not try: the real screens are the six shots in
ClaudeWorkspace/quirq/quirq-orbit/assets/work/ (fabric-chat-shot1 to 6.jpg; check their
sizes and mount them where they stay sharp), plus any real screenshots in the repo. Plates
carry the mechanism: each company runs its own node, a shared workspace is kept by every
company on it, and a message becomes a transaction that is endorsed, ordered into a block
and hashed (the "under the hood" panel shows these). Check the release, the template repo
and the publish workflow's checks in the repo and with gh on the day before you put any of
them on screen."

## Assets

- Brand truth: the series look (`THEME = "paper"`, the paper palette) so the series reads as
  one set. Fabric Chat's own UI (a dark sidebar, a colour per company) shows only inside the
  mounted screens, as captured.
- The real product: no live URL and no local run (it needs Fabric and Docker). The screens
  are the project's own screenshots. The six quirq-orbit shots (1600x1000 JPEG) are
  downscaled copies of six of the repo's `docs/screens/*.png` (2160x1350; PSNR 35 to 39 dB
  against each, FACTS.md), so the film mounts the repo's larger PNGs at no more than one
  source pixel per screen pixel, where they stay sharp. Four more repo screenshots (a
  company on its own server) are used the same way.
- The quality reference: the Innernet field guide film (engraved plates, HUD, ruler,
  chapter cards, chromatic cuts, grain), `_reference/innernet-contact.png`, and Book.

## Customizations

- Voice Kokoro Bella (`af_bella`) at 0.85, the series default. Music: the shipped Innernet
  score fitted by `bed.mjs`. Sound marks: ticks on the block counter, keys on the terminal,
  a seal on the commit and on the chain, a page on the turns.
- The HUD counter is COMMONS · BLOCKS: the commons ledger held 11 blocks (0 to 10) in the
  repo's screenshots, and block 11 appears in the side-by-side screenshot, so it ticks to 12
  on that frame. No badge.
- Credit: MADE BY QuirqAI with the q mark (the repo is under github.com/quirq-ai).

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy we write. The screens are the product's own.
- Facts come from FACTS.md, never from memory.
