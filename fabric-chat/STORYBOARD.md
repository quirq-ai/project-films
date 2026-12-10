---
format: 1920x1080
duration: 119.576
message: "Fabric Chat is a Slack-style team chat where every message is a transaction on a Hyperledger Fabric ledger: each company runs its own node, a shared workspace is kept by every company on it, and the app shows the steps, blocks and hashes behind each message."
arc: Hook → Promise → I (each company) → II (its own server) → III (under the hood) → Close (callback to the hook)
audience: builders and technical buyers who know what a team chat is and have heard of blockchains, but have not seen Fabric's endorse, order and commit flow
mode: automation
---

# Fabric Chat · A field guide in plates

**Message.** Fabric Chat is team chat whose database is a Hyperledger Fabric ledger. Each
company runs its own node (a certificate authority, a peer holding the ledger, an orderer),
a workspace is one ledger kept in full by every company on it, and a company left off holds
nothing. Off the sandbox, a company starts its own server from a three-file template with
one command, and two companies set up apart share a workspace by swapping public cards.
Every message is signed, endorsed, ordered into a block and checked by every peer, and the
app shows those steps, the chain of block hashes and, in a private channel, the hash an
outside company holds instead of the words.

**The spine.** One surveyor frame throughout: the HUD (FABRIC CHAT · FIELD GUIDE, the chapter
line), the ruler along the bottom with ticks for I, II, III and fin, and numbered figures
(FIG. 1 to 10). The running counter is COMMONS · BLOCKS: the Commons ledger's length in the
sandbox, counting up to 11 in the hook (blocks 0 to 10, as the app's Blocks and Network tabs
show) and ticking to 12 in F06 on the block Alice's offer lands in (block 11). The hook's
#general view returns as a ghost behind the name (F02) and the close (F16). Chapters I and II
are paper; chapter III, the part that runs out of sight, is night.

**Brand.** The series' paper theme: warm paper ground, ink lines, one accent (the link blue)
for what matters on each frame: the underlines and rings on the screens, the ledger in each
peer (F04), the Commons copies (F05), the checks that ran (F10), the commit step (F12), the
links between blocks (F14). Display serif for the wordmark, italic serif for callouts,
JetBrains Mono for labels. Fabric Chat's own UI (its dark sidebar, a colour per company)
appears only inside mounts, as the project captured it. Credit: MADE BY QuirqAI with the
quirq mark.

**Bans.** No mocked or redrawn product UI: every screen is one of the project's own
screenshots, and the template card (F08) and the run log (F10) are typeset cards, set as
cards, holding real names and real log lines. No decorative glow, no gradient text. No em or
en dashes in anything this film writes. No email address, token or private data on screen:
`company-people.png` (an invite link, example emails) is not used, and the run log excerpt
carries no paths, tokens or links. No running of the product (it needs Fabric and Docker).

**Truthfulness.** Screens: there was no live capture. F01, F02's ghost, F06, F08, F09, F13,
F15 and F16's ghost are the project's own screenshots (`docs/screens/*.png` at f73414b,
2160x1350, all made-up test data), shown at no more than one source pixel per screen pixel;
the six quirq-orbit shots are smaller copies of the same files (FACTS.md). Labels in the
frames say SCREENSHOT or name the view, never LIVE. Plates (F04, F05, F12, F14) are drawings
of how it works; their names, host names, hashes, block counts and timings are the real ones
from the screenshots and the code, and the drawn chains are diagrams (F05's Deal room chain
carries no count; F12's timings are labelled "not to scale"). F10 is an excerpt of the real
log of publish run 43455643656 (13 Nov 2026); "…" marks what is left out. "Release 0.3.0" is
the product's own term for the version its template names and the three images it
published; there is no GitHub Release or tag (checked with gh, 10 Dec 2026), and the film
never shows one. The product's screens show hyphens in host and collection names
(orderer0.ord-aster, AsterMSP-BirchMSP) and "·" separators; those are the product's own.

**Seams.** Cuts are the engine's chroma spike; F01 to F02 is a cross dissolve (the #general
view stays and fades behind the name). Into chapter III the light drops to dusk on its card
(F11), F12 to F15 run at night, and dawn returns for the close (F16). Music: the open under
F01 and F02, a swell into each card (rise, lift, dusk), a body per chapter (pulse for I,
pluck for II, night for III), the predawn build under F15, and dawn into the resolve under
the close.

## Frame 1: Block ten (0:00.0 to 0:08.2)

- scene: the sandbox's #general as Aster Labs' peer holds it (`chat.png`): Alice's 07:30 PM
  "The Friday delivery slot is confirmed" with its receipt, the Blocks panel's Block 10 beside
  it; the view starts close and eases back; SCREENSHOT · THE SANDBOX · #general
- duration: 8.23
- transition_in: open
- voiceover: "This message was endorsed by two companies, ordered into block ten, and committed in about a second."
- src: index.html#s01
- status: rendered

COMMONS · BLOCKS counts up to 11 with ticks; on "endorsed" the receipt's "endorsed by Aster
Labs and Cedar Works in 9 ms" is underlined; on "block" "block 10" is ringed in the message
and the panel's Block 10 card is ringed; on "committed" "committed in 1.03 s" is underlined.
Must not be a tour of the app: one message and its receipt.

## Frame 2: This is Fabric Chat (0:08.2 to 0:17.3)

- scene: the #general view sinks to a ghost; the name "Fabric Chat" draws and fills; the
  README's first line as the dek; two tabs for the two ways it runs
- duration: 9.09
- transition_in: cross
- voiceover: "This is Fabric Chat: Slack-style team chat where every message is a transaction on a Hyperledger Fabric ledger."
- src: index.html#s02
- status: rendered

The name draws on "Fabric"; the dek ("A Slack-style team chat where the database is a
Hyperledger Fabric 2.5 ledger.", README.md:3) lands on "Slack-style"; tab I (the sandbox:
three companies, one laptop) on "transaction", tab II (a company's own server) on
"Hyperledger".

## Frame 3: Chapter I, Each company (0:17.3 to 0:19.9)

- scene: chapter card, its own node · one shared ledger
- duration: 2.60
- transition_in: cut
- voiceover: none (the swell)
- src: index.html#s03
- status: rendered

## Frame 4: A node each (0:19.9 to 0:29.2)

- scene: FIG. 1, the nodes plate: Aster Labs, Birch & Co and Cedar Works as three columns,
  each its own node, with the real host names from the Network tab
- duration: 9.24
- transition_in: cut
- voiceover: "Three made-up companies each run their own node: a certificate authority, a peer holding the ledger, an orderer."
- src: index.html#s04
- status: rendered

The frames, names and chaincode engrave as the line opens; the CAs and each company's two
people draw on "certificate", the peers and their CouchDB on "peer", the ledger inside each
peer in the accent on "ledger", the orderers and their Raft links on "orderer".

## Frame 5: One ledger (0:29.2 to 0:37.0)

- scene: FIG. 2, the ledgers plate: the two workspaces (Commons, Deal room) as rows, the
  three companies' peers as columns
- duration: 7.86
- transition_in: cut
- voiceover: "A workspace is one ledger. Every company on it keeps a full copy; one left off gets nothing."
- src: index.html#s05
- status: rendered

The grid, the row names and the peers engrave as the line opens; the three Commons copies
(11 blocks, newest c15c81…a9b2, as the Network tab shows) draw in the accent on "Every"; the
Deal room copies at Aster and Birch on "full"; Cedar's empty dashed slot on "left" and
NOTHING, "not even that it exists", on "nothing".

## Frame 6: Side by side (0:37.0 to 0:44.9)

- scene: FIG. 3, the side-by-side view (`side-by-side.png`): Alice and Bob in #pricing,
  Carol in #general, each pane named by its company's peer
- duration: 7.85
- transition_in: cut
- voiceover: "Each pane talks only to its own company's peer. Alice's offer reaches Bob through the ledger."
- src: index.html#s06
- status: rendered

The peer labels rise under the panes on "peer"; Alice's 07:30 PM offer is ringed in her pane
on "offer" and in Bob's on "Bob"; on "ledger" "block 11" is underlined in both and the
counter ticks from 11 to 12. The view's own header (its Back button and one-line
explanation) is cropped out.

## Frame 7: Chapter II, Its own server (0:44.9 to 0:47.5)

- scene: chapter card, a template · a card · a release
- duration: 2.60
- transition_in: cut
- voiceover: none (the swell)
- src: index.html#s07
- status: rendered

## Frame 8: Its own server (0:47.5 to 0:56.4)

- scene: FIG. 4, Dune Freight's sign-in page (`company-sign-in.png`) on the left; the
  template as a card on the right: quirq-ai/fabric-chat-node, TEMPLATE, PUBLIC · MIT, its
  three files with the template README's descriptions, `$ ./chat up`
- duration: 8.91
- transition_in: cut
- voiceover: "Off the sandbox, a company copies a three-file template, runs one command, and has its own server."
- src: index.html#s08
- status: rendered

The card slides in on "copies"; the files rise on "three-file"; the command types on "runs"
(keys); the note (about 25 seconds, its own root key and certificate authority, a one-time
link for the first administrator) on "command"; on "own" the page's footer ("Dune Freight
runs this chat on its own Hyperledger Fabric 2.5.16 node...") is ringed.

## Frame 9: Swap cards (0:56.4 to 1:04.7)

- scene: FIG. 5, Harbor Co's view of the "Harbor and Dune" workspace (`companies-chat.png`);
  below it, the two companies' cards and the swap
- duration: 8.33
- transition_in: cut
- voiceover: "Two companies set up apart share a workspace by swapping public cards. Nothing secret changes hands."
- src: index.html#s09
- status: rendered

Hana's "Our companies were set up separately." is ringed on "apart"; the workspace and its
"Kept by both companies" on "workspace"; the two cards (its name, its root certificate,
where its nodes are: README.md:167) draw on "swapping", the swap arrows on "public" and "a
public card each" on "cards"; on "Nothing" Dana's "All that crossed was a card each and one
block." is ringed and "no private key" lands on "secret".

## Frame 10: Release 0.3.0 (1:04.7 to 1:14.2)

- scene: FIG. 6, an excerpt of the publish run's log (publish-images.yml · run 43455643656 ·
  ubuntu-latest), set dim; RELEASE 0.3.0 beside it
- duration: 9.53
- transition_in: cut
- voiceover: "Release 0.3.0 is three public images. A fresh machine ran eighty-six checks on them first."
- src: index.html#s10
- status: rendered

The pill stamps on "Release"; the three "Sending ghcr.io/quirq-ai/fabric-chat-…:0.3.0" lines
light up and are bracketed on "three" ("three public images"); the throwaway company's launch
lights on "fresh" ("a throwaway company, on a fresh runner"); three real "ok" checks on
"ran"; "86 checks passed, 0 failed." lights and is underlined on "eighty-six"; on "first" an
arrow runs from the tally to the images ("and only then sent").

## Frame 11: Chapter III, Under the hood (1:14.2 to 1:16.8)

- scene: chapter card, sign · endorse · order · commit; the light drops to night
- duration: 2.60
- transition_in: cut (dusk)
- voiceover: none (the swell)
- src: index.html#s11
- status: rendered

## Frame 12: Press Send (1:16.8 to 1:24.7)

- scene: FIG. 7, the send plate: four stations on one line (sign, endorse, order, check and
  commit), the hook's timings under them
- duration: 7.84
- transition_in: cut
- voiceover: "Press Send: it is signed, endorsed by peers, ordered into a block, and checked by every peer."
- src: index.html#s12
- status: rendered

The message card draws on "Press"; SIGN (the author's own key, CN=alice · AsterMSP) on
"signed"; ENDORSE (more than half must endorse; Aster Labs and Cedar Works) on "endorsed";
ORDER (the Raft orderers, batch timeout 1 s) on "ordered"; CHECK AND COMMIT in the accent on
"checked"; on the closing "peer" the hook's receipt as timings, labelled "not to scale".

## Frame 13: The panel (1:24.7 to 1:32.5)

- scene: FIG. 8, the app's "Under the hood" panel for Alice's #pricing message
  (`private.png`), cropped to its four steps; the caption block: 4 STEPS, One message
- duration: 7.80
- transition_in: cut
- voiceover: "The app's panel follows one message: Alice's certificate, both peers, block seven, the verdict."
- src: index.html#s13
- status: rendered

The caption block rises on "panel"; "Alice Ahn posted a message." is ringed on "message";
CN=alice on "certificate", the two endorsing peers on "peers", "into block 7, as transaction
7 of 8" on "seven", VALID on "verdict", each with its label on the right.

## Frame 14: The chain (1:32.5 to 1:40.5)

- scene: FIG. 9, the chain plate: Commons blocks 7 to 10 with their real hashes and previous
  hashes, and what a block's hash is made of
- duration: 7.97
- transition_in: cut
- voiceover: "Each block names the hash of the one before it. Alter an old block, and every later hash changes."
- src: index.html#s14
- status: rendered

The cards engrave; the links (each block's previous tied to the hash before it) draw in the
accent on "names"; block 8's data is hatched out (ALTERED) on "Alter"; the hashes of blocks 8,
9 and 10 are struck through on "every", "later" and "hash", and the links break.

## Frame 15: Only a hash (1:40.5 to 1:47.7)

- scene: FIG. 10, two crops of the panel: Alice's #pricing message as Aster Labs' peer holds
  it (`private.png`, "Who holds this message") and Bianca's #pricing message as Cedar Works'
  peer holds it (`outsider.png`, "What the block records")
- duration: 7.29
- transition_in: cut
- voiceover: "In a private channel, only its companies keep the words. Cedar's peer gets just a hash."
- src: index.html#s15
- status: rendered

Aster Labs and Birch & Co are ringed on "companies" ("only its companies keep the words");
Cedar Works' row is ringed on "Cedar's" and the right crop arrives; on "hash" the block's two
writes (hash of key, hash of value) are ringed ("Cedar's peer: a hash, no words").

## Frame 16: Close (1:47.7 to 1:59.6)

- scene: dawn; the hook's #general view returns as a ghost with its receipt underlined; the
  repository's address, the name, the tagline, the credit
- duration: 11.83
- transition_in: cut (dawn)
- voiceover: "Every message a transaction, every company its own node. Fabric Chat: team chat on a shared ledger."
- src: index.html#s16
- status: rendered

github.com/quirq-ai/fabric-chat arrives on "message"; the name draws its outline on "Fabric"
and fills; "Team chat on a shared ledger." lands on "team"; MADE BY QuirqAI with the q mark
settles after the line, and the frame holds still while the music resolves.
