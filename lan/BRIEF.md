---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "lan gives developers private networks: create one, invite a teammate, and share a local port or a read-only folder peer to peer, with identity checked at the server, in Headscale's policy and at every peer."
destination: embed
aspect: 1920x1080
language: en
audience: developers who share work in progress with teammates; they know localhost, ports and what a VPN is, and may have heard of WireGuard or Tailscale
length: ~109s  # the series asks 60 to 120 s; the entry suggests 90 s; three chapters of mechanism (make, share, who gets in) take the rest
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One narrated explainer for lan (quirq-ai/lan, Go), a film in the project-films series, the
quirq-ai repos batch of 11 Dec 2026. There is no live site: the screens are the CLI's own
output from a LOCAL RUN of a server and two peers on this Mac (loopback, made-up names, no
account), and the path between peers is drawn as plates. Three chapters between an open and
a close:

- **Open.** The hook: the README's own example run for real, bob's `curl localhost:8080`
  answered by alice's dev server. Then the name, its promise and its seven commands.
- **I · Make a network** (create · invite · join): `lan create` and its one-day, one-person
  invite; the join, step by step (the hash, the used mark, the Headscale user, the policy,
  the five minute key); the policy Headscale holds, one group per network.
- **II · Share** (a port · a folder · peer to peer): `lan up` with WireGuard inside the
  program; the path from bob's local port to alice's dev server, direct or through the
  relay; the folder that can be read and never written.
- **III · Who gets in** (identity, checked at every door), at night: the three checks; the
  kick and how fast it bites; what runs underneath, and the project's own test passing.
- **Close.** Dawn, the opening's two terminals as a ghost, the name drawn, the tagline on
  its words, the repository, the credit.

User direction, verbatim: "Make one narrated explainer film: film id `lan`, about the GitHub
repository quirq-ai/lan." "Film the CLI as a terminal (real output of commands that need no
account) and the path between peers as plates: how a network is made, how a teammate joins,
how a port or a folder is shared, and where identity is checked."

## Assets

- Brand truth: the series look (`THEME = "paper"`); lan has no visual identity of its own
  (no UI, `DESIGN.md:3`), so the wordmark is set in the series display serif, lowercase as
  the project writes it.
- The real product: the clone `.src/lan` (quirq-ai/lan at `cd99993`), built here. No-account
  output (`lan help`, `lan up` and `lan create` with an empty HOME) and a LOCAL RUN of
  Headscale v0.29.5, lan-server and two `lan` peers on 127.0.0.1 (FACTS.md, outputs in
  `localrun/`). The project's own `e2e/run.sh`, run from a scratch copy with its outside
  relay map swapped for a loopback one: passed 17, failed 0.
- The quality reference: the Innernet field guide film (engraved plates, HUD, ruler,
  chapter cards, chromatic cuts, grain), `_reference/innernet-contact.png`.

## Customizations

- Voice Kokoro Bella (`af_bella`) at 0.85, the series default. Music: the shipped Innernet
  score, re-fitted: open, rise into I, pluck under I (hands on), lift into II, pulse under II
  (the path), dusk into III, night under III, predawn, then dawn and resolve.
- HUD counter: MEMBERS (2 in the hook, 1 after the create, 2 on "joins", 1 on "kicks"),
  COMMANDS 7 on the title, E2E · PASSED counting to 17 at the end.

## Notes

- Hook in the first 2 seconds, real output only on terminal cards, labelled LOCAL RUN.
- No em or en dashes in any on-screen copy; `lan help`'s first line (the product's own
  dash) is left off screen.
- Facts come from FACTS.md, never from memory.
