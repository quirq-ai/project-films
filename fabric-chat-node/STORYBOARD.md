---
format: 1920x1080
duration: 90.5
message: "Fabric Chat node is the template a company copies to run its own Fabric Chat server: it fills in one file, the chat command starts every part of its own Hyperledger Fabric node in order with every key kept on the server, and the node stays closed until the company opens three ports and swaps cards with another company, whose invitation its node checks before it joins."
arc: Hook → Promise → I → II → Close (callback to the hook)
audience: builders and IT people at a company that has heard of Fabric Chat and wants to know what standing up its own server takes
mode: collaborative
---

# FABRIC CHAT NODE · A field guide in plates

**Message.** One company copies a GitHub template of three files, fills in one of them, and
runs one command. Docker starts the parts of its own Hyperledger Fabric node in order, every
key stays in the server's volumes, and the node is closed until the company opens it. Then
two administrators swap cards, and the invited node joins only if the workspace's first
block says what the cards say.

**The spine.** The series' surveyor frame: HUD top right, the ruler across the bottom with
the stations fabric-chat-node, I, II, fin. The running index counts the template's FILES
(3, then 5 when ./chat up writes two more) in chapter I and the node's NODE PORTS (0 as it
comes, 3 once node.address is set) in chapter II. Plates are engraved line drawings drawn on
layer by layer; the parts the narrator names arrive on their words.

**Brand.** The series' paper theme: warm paper, ink, one accent (the link blue). Instrument
Serif for the name and numerals, Newsreader italics for notes, JetBrains Mono for labels and
the file.

**Bans.** No fake UI: the only screens are GitHub's own page, captured live and signed out.
No real company names, certificates or keys. No account names on screen (the capture's
commit row and contributors panel are cropped out). No em or en dashes anywhere.

**Truthfulness.** Real: the two README crops (live on GitHub, 11 Dec 2026) and company.json
(the template's own file at bde14c3, character for character, including its made-up example
Aster Labs, aster.example and Alice Ahn). Diagrams: the four plates (start order, volumes,
ports, invitation) draw what the README, chat and compose.yaml say, with the template's
example names; Example Co is made up. Nothing was run: no image was pulled, no node started.

**Seams.** Chroma spikes on most cuts, a soft cross into the name (02), a light leak into
chapter I, the dusk turn on the chapter II card and the dawn turn into the close.

## Frame 1: Three files (0:00 to 0:08)

- scene: the template's README on GitHub, live and signed out, cropped to its heading, first
  lines, the three-file table and the "Nothing secret" paragraph; the source line reads
  LIVE · github.com/quirq-ai/fabric-chat-node · 11 DEC 2026
- duration: 8.19
- transition_in: cut
- voiceover: "Three files and Docker give a company its own Fabric Chat server, and none of the three holds a secret."
- src: index.html#s01
- status: built

The view eases back from tight while FILES counts to 3. The table is bracketed on "Three"
(the three files), "three files, and Docker." is underlined on "Docker", the "Nothing secret"
paragraph is ringed on "secret" (nothing secret in the folder).

## Frame 2: This is Fabric Chat node (0:08 to 0:17)

- scene: the README sinks to a ghost; the name draws on and fills; the repository's own
  description; two tabs, one per chapter
- duration: 9.02
- transition_in: cross
- voiceover: "This is Fabric Chat node: a template a company uses to stand up its own node, and share workspaces with others."
- src: index.html#s02
- status: built

Name on "Fabric", dek "The template a company copies to run its own Fabric Chat server." on
"template", tab I "Stand up its own node" on "stand", tab II "Share a workspace with others"
on "share".

## Frame 3: Chapter I, Stand it up (0:17 to 0:20)

- scene: chapter card, gloss "one file · one command · its own keys"
- duration: 2.6
- transition_in: leak
- voiceover: none
- src: index.html#s03
- status: built

## Frame 4: One file (0:20 to 0:29)

- scene: FIG. 1, company.json as the template ships it, set as a file card
- duration: 9.50
- transition_in: chroma
- voiceover: "A company fills in one file. Its ID and its node's names go into every certificate, so they can never change."
- src: index.html#s04
- status: built

On "ID" the other settings step back and the ID is underlined (the company's ID: a domain it
owns). On "names" the peer and orderer names are underlined and bracketed (the names other
nodes reach it by). On "certificate" a plaque: every certificate and record carries them. On
"never" three padlocks click shut: so they never change, ./chat up refuses.

## Frame 5: In order (0:29 to 0:39)

- scene: FIG. 2, the start-order plate: the folder, the arrow ./chat up, the rail of seven
  stations (one-shot steps hollow, parts that stay up shaded), and what each step makes
- duration: 9.30
- transition_in: chroma
- voiceover: "The chat command writes two more files, then starts each part in turn: a root key, certificates, a ledger, the app."
- src: index.html#s05
- status: built

.env and compose.generated.yaml arrive on "two" and FILES ticks to 5. A ROOT KEY on "root",
CERTIFICATES on "certificates", A LEDGER on "ledger", THE APP on "app", each with its
stations' notes.

## Frame 6: Kept on the server (0:39 to 0:48)

- scene: FIG. 3, the server's eleven Docker volumes beside the folder of five files
- duration: 9.43
- transition_in: chroma
- voiceover: "Every key and password is made on the server and kept in Docker volumes. The folder holds settings, nothing secret."
- src: index.html#s06
- status: built

The five keys land in ca, node, data, app and proxy on "kept". On "settings" the folder's
note: settings, nothing secret, except a backup you ask for, locked with a passphrase; the
crossed key draws on "nothing".

## Frame 7: Chapter II, Share a workspace (0:48 to 0:51)

- scene: chapter card at dusk, gloss "three ports · two cards · one first block"
- duration: 2.6
- transition_in: dusk
- voiceover: none
- src: index.html#s07
- status: built

## Frame 8: Closed, then open (0:51 to 1:00)

- scene: FIG. 4, the ports plate: Aster Labs' server with the ports ./chat never opens, the
  node's peer and orderer, a wall marked CLOSED, other companies' servers
- duration: 9.40
- transition_in: chroma
- voiceover: "As it comes, the node is closed to every other server. Point three names to it, and one setting opens three ports."
- src: index.html#s08
- status: built

NODE PORTS reads 0. The three names arrive on "names", the setting
`"node": { "address": "0.0.0.0" }` on "setting"; on "opens" the wall falls back, 7051, 7050
and 7055 draw in the accent and NODE PORTS counts to 3.

## Frame 9: The invitation (1:00 to 1:10)

- scene: FIG. 5, the invitation plate: Aster Labs (starts the workspace) and Example Co (is
  invited), each with an administrator and a node
- duration: 10.38
- transition_in: chroma
- voiceover: "Administrators swap cards and compare fingerprints. Then the invited node joins only if the first block matches the cards."
- src: index.html#s09
- status: built

1 swap cards on "swap", 2 compare fingerprints by phone on "fingerprints", 3 the invitation
on "invited", 4 its node works the first block out from the cards on "first", the match in
the accent on "matches" (these companies, each with one vote, and no others), 5 joins on the
last "cards".

## Frame 10: Not yet (1:10 to 1:19)

- scene: FIG. 6, the README's "What to know before relying on it" and "Not built yet", live
  on GitHub
- duration: 8.67
- transition_in: chroma
- voiceover: "So far it has run on stand-in machines, not two real servers, and a company cannot yet leave a workspace."
- src: index.html#s10
- status: built

The stand-in bullet is ringed on "stand-in" (not yet on two real servers); "Leaving a shared
workspace, or adding a company to one." is underlined on "leave" (not built yet).

## Frame 11: Close (1:19 to 1:30)

- scene: dawn; the opening README returns with its callouts under "Three files, Docker",
  then sinks to a ghost; the repository's address; the name; the README's heading as the
  tagline; MADE BY QuirqAI
- duration: 11.40
- transition_in: dawn
- voiceover: "Three files, Docker, and a node of its own. Fabric Chat node: your company's Fabric Chat server."
- src: index.html#s11
- status: built

Address on "node", name on "Fabric", tagline "Your company's Fabric Chat server." on "your",
the credit after the line, then a held still while the music resolves.
