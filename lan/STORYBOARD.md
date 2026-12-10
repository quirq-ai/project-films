---
format: 1920x1080
duration: 109.397
message: "lan gives developers private networks: create one, invite a teammate, and share a local port or a read-only folder peer to peer, with identity checked at the server, in Headscale's policy and at every peer."
arc: Hook → Promise → I (make a network) → II (share) → III (who gets in) → Close (callback to the hook)
audience: developers who share work in progress with teammates; they know localhost, ports and what a VPN is
mode: automation
---

# lan · A field guide in plates

**Message.** lan is two Go programs and one JSON file beside Headscale. One command makes a
network and an invite good for one person for a day; joining spends the invite and gets a
five minute key from Headscale; `lan up` runs WireGuard inside the program, so a teammate's
localhost reaches your dev server or your folder peer to peer, and nothing is exposed.
Identity is checked by the server, by Headscale's one group per network, and by each peer on
every connection; a kick bites in about a second.

**The spine.** One surveyor frame throughout: the HUD (LAN · FIELD GUIDE, the chapter line),
the ruler along the bottom with ticks for I, II, III and fin, numbered figures (FIG. 1 to 6)
on the plates and a LOCAL RUN line on every terminal frame. The running counter is the
network's MEMBERS (2 in the hook, 1 after the create, 2 when bob joins, 1 when he is kicked),
with two honest detours: COMMANDS 7 on the title (the seven names in `lan help`) and E2E ·
PASSED counting to 17 at the end (the project's own test). The opening's two terminals
return as a ghost under the close.

**Brand.** Paper theme: warm paper ground, ink lines, one accent (the link blue) for what
matters on each frame: the private link on the title, the callouts, the five minute key, the
WireGuard node, the direct path, the 405, the peer's own check, the relay. Night for chapter
III, dawn back to paper for the close. Display serif for the wordmark and numerals, italic
serif for callouts, JetBrains Mono for terminals and labels. Credit: MADE BY QuirqAI with the
quirq mark.

**Bans.** No mocked product UI (lan has none). No decorative glow, no gradient text. No em or
en dashes in anything this film writes; `lan help` prints its name with a dash on its first
line, and that line is never shown (F02 shows only the seven command names). No keys, tokens
or private data: invite codes are cut short the README's way (`lan_koq7w3…`), the pre-auth
key, the dev tokens and the Headscale API key never appear, the HTTP Date headers are left
out as "…".

**Truthfulness.** Real output: every terminal card (F01, F04, F06, F08, F10, F13, and the
close's ghost) is text from the LOCAL RUN on this Mac on 11 Dec 2026 (10 Dec 21:45 UTC), read
from `localrun/` at build time; "…" marks lines left out. The policy in F06 is shown whole.
F02's command names come from a no-account `lan help`. F14's "passed 17, failed 0" is the
project's own `e2e/run.sh`, run from a scratch copy with its outside relay map swapped for a
loopback one (FACTS.md). Illustrative: the plates (F02, F05, F06, F08, F09, F12, F14) are
drawings of how it works, from the code; their values (68sd6m, 100.64.0.x, the hash prefix,
the ports) are the LOCAL RUN's. The run was two peers on one Mac; the plates draw them as two
machines, as lan is meant to be used. F06 is a composite: design-team's group and members are
the LOCAL RUN's, carol in other-team (100.64.0.3) and her refusal are from the e2e run, and
the plate says so. F14's server is the deploy as written in `deploy/` (Caddy, Headscale,
lan-server in Docker Compose); it was not deployed. Clerk login was not run (it needs an
account); F12 draws the token check from `server/auth.go`.

**Seams.** Cuts are the engine's chroma spike; F01 to F02 is a cross flicker. Into chapter
III the light drops to dusk (F11), its frames run at night, and dawn returns for the close
(F15). Music: open, a swell into each card (rise, lift, dusk), pluck under I, pulse under II,
night under III, predawn into the close, dawn and resolve.

## Frame 1: Hook (0:00.0 to 0:05.9)

- scene: two terminal cards, LOCAL RUN. Alice's `lan up --port web=3000 --dir assets=./build`
  (dim until her name), bob's `lan up --connect alice/web=8080 --connect alice/assets=8081`,
  then his `curl -s localhost:8080` typed at once; "hello from alice's dev server" comes back
  on "gets", underlined; a leader from bob's reply to alice's `web → :3000`, labelled "alice's
  port 3000, on bob's localhost:8080"
- duration: 5.87
- transition_in: open
- voiceover: "Bob types localhost, and gets the dev server Alice is running."
- src: index.html#s01
- status: done

## Frame 2: This is lan (0:05.9 to 0:14.9)

- scene: the link plate (alice and bob's laptops, the arch between them in the accent,
  WIREGUARD · DIRECT); the name "lan" typeset (outline, then ink) on "lan"; the dek on
  "private"; the seven commands of `lan help` as the HUD counts COMMANDS to 7; the chips
  "share a port" on "port" and "share a folder · read-only" on "folder"
- duration: 9.03
- transition_in: cross
- voiceover: "This is lan: private networks for developers. Share a port or a folder, with nothing exposed to the internet."
- src: index.html#s02
- status: done

## Frame 3: Chapter I card (0:14.9 to 0:17.5)

- scene: CHAPTER I · Make a network · create · invite · join
- duration: 2.60
- status: done

## Frame 4: Create (0:17.5 to 0:25.1)

- scene: `lan create design-team` (LOCAL RUN), its lines on the words; callouts "a network,
  its id, and alice its owner" and "the invite: 16 random bytes"; `lan networks` (a network of
  one, alice the owner); "(24h, single use)" underlined on "person"; the caption block 24
  HOURS · One invite · for one person, then it is spent, on "good"
- duration: 7.64
- voiceover: "It starts with one command. Alice gets a network, and an invite for one person, good for a day."
- src: index.html#s04
- status: done

## Frame 5: Join (0:25.1 to 0:34.7)

- scene: FIG. 1, the join plate (sequence: Bob, lan-server with state.json, Headscale):
  POST /join on "joins" (HUD MEMBERS 2), the SHA-256 and the invite row on "hash", used
  false → true on "used", CREATE USER and SET POLICY on "Headscale", the pre-auth key in the
  accent on "mint" (single use, expires in 5 minutes), the answer saved as net.json after
  "key"
- duration: 9.55
- voiceover: "Bob joins with the code. The server keeps only its hash, marks it used, and has Headscale mint a five minute key."
- src: index.html#s05
- status: done

## Frame 6: One group (0:34.7 to 0:42.1)

- scene: `headscale policy get` (LOCAL RUN, whole) beside FIG. 2, the groups plate:
  group:68sd6m underlined and its wall drawn on "group", the rule lit on "policy", the two
  members on "Members", accept and the link in the accent on "each other", carol in
  other-team refused on "else" (THE PROJECT'S E2E TEST)
- duration: 7.41
- voiceover: "Each network is one group in Headscale's policy. Members reach each other, and no one else."
- src: index.html#s06
- status: done (composite, see Truthfulness)

## Frame 7: Chapter II card (0:42.1 to 0:44.7)

- scene: CHAPTER II · Share · a port · a folder · peer to peer
- duration: 2.60
- status: done

## Frame 8: Go online (0:44.7 to 0:54.5)

- scene: alice's and bob's `lan up` (LOCAL RUN), rosters showing each other online, direct;
  FIG. 3, the process plate: the WireGuard node (tsnet 100.64.0.1) in the accent on
  "WireGuard", the manifest, shares and roster on "itself", root and a system VPN struck on
  "root" and "VPN", "neither is needed"
- duration: 9.85
- voiceover: "Then each of them runs lan up. WireGuard starts inside the program itself: no root, and no system VPN."
- src: index.html#s08
- status: done

## Frame 9: The path (0:54.5 to 1:02.8)

- scene: FIG. 4, the path plate: bob's 127.0.0.1:8080 (loopback only) and his connects on
  "local", the manifest lookup (GET /shares on :7000, web is on :7001) on "leads", the
  WireGuard tube on "tunnel", the direct path in the accent on "directly", the relay for when
  there is none on "can", alice's node, WhoIs and her shares on "machine", her dev server
  (127.0.0.1:3000) and the page bob got on "server"
- duration: 8.25
- voiceover: "Bob's local port leads through the tunnel, directly when it can, to Alice's machine and her dev server."
- src: index.html#s09
- status: done

## Frame 10: A folder (1:02.8 to 1:10.2)

- scene: bob's curls into alice/assets (LOCAL RUN): the listing and readme.txt bracketed on
  "read" (GET and HEAD: read); the PUT refused, "read-only share" underlined, 405 METHOD NOT
  ALLOWED · never written in the accent on "written"; the ../../etc/passwd climb answered 404
  NOT FOUND · nothing outside the folder on "nothing"
- duration: 7.38
- voiceover: "A shared folder can be read, but never written. Paths that try to climb out of it find nothing."
- src: index.html#s10
- status: done

## Frame 11: Chapter III card (1:10.2 to 1:12.8)

- scene: dusk; CHAPTER III · Who gets in · identity, checked at every door
- duration: 2.60
- status: done

## Frame 12: Three checks (1:12.8 to 1:23.1)

- scene: night; FIG. 5, three doors: LAN-SERVER (a Clerk token before any change, no token:
  401) on "server", HEADSCALE (one group per network, other networks unseen) on
  "Headscale's", EACH PEER (WhoIs every connection, if not 403 or closed) in the accent on
  "each"; the peer's door pulses on "connection"
- duration: 10.34
- voiceover: "Identity is checked three times: by the server before any change, by Headscale's policy, and by each peer on every connection."
- src: index.html#s12
- status: done

## Frame 13: Kick (1:23.1 to 1:31.4)

- scene: night, LOCAL RUN: `lan kick bob` → removed bob from design-team on "kicks" (HUD
  MEMBERS 1); bob's roster empties on "out", a leader from the kick to it; his curl gets
  nothing; the caption block 1.05 SECONDS · Access ends · from the kick to bob's first failed
  request, on "about"; his old code refused (invalid, used or expired) on "cannot"
- duration: 8.25
- voiceover: "When Alice kicks Bob out, his access ends in about a second, and his old invite cannot bring him back."
- src: index.html#s13
- status: done

## Frame 14: The stack (1:31.4 to 1:40.1)

- scene: night; FIG. 6, the deploy as written: two laptops running lan, one server (Docker
  Compose) with Caddy, lan-server and its state.json, Headscale and its own relay (the
  accent); the two Go programs on "programs", state.json on "JSON", Headscale's users, keys
  and policy on "Headscale", the relay on "relay", ONE SERVER on "server"; then the stamp
  "./e2e/run.sh passed 17, failed 0" (LOCAL RUN) as the HUD counts E2E · PASSED to 17
- duration: 8.74
- voiceover: "Underneath, two Go programs and one JSON file, beside Headscale and its own relay, on one server."
- src: index.html#s14
- status: done

## Frame 15: Close (1:40.1 to 1:49.4)

- scene: dawn; the opening's two terminals as a faint ghost; "lan" drawn (outline, then ink)
  on "lan"; "Your port, your folder, your team, and no one else." on its words;
  github.com/quirq-ai/lan; MADE BY QuirqAI with the quirq mark; a held still while the music
  resolves
- duration: 9.30
- voiceover: "That is lan. Your port, your folder, your team, and no one else."
- src: index.html#s15
- status: done
