# Fabric Chat: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked against the code (quirq-ai/fabric-chat at f73414b, 2026-11-13, "Record
the first start from the published images", read only in `.src/fabric-chat/`), its docs and
screenshots, and GitHub and ghcr.io on 10 Dec 2026 (UTC). Each fact names where it was
checked (`path:line` in `.src/fabric-chat/`, a command and its output, a URL). When this file
and a README disagree, this file follows the code. Nothing here was run: the product needs
Hyperledger Fabric and Docker, and the brief says not to try.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Version | 0.3.0 | `package.json:3`, `node-template/company.json` (`"release": "0.3.0"`), `node-template/README.md:5` ("These files belong to release 0.3.0 of Fabric Chat") |
| GitHub Release or git tag for 0.3.0 | none: `gh release list -R quirq-ai/fabric-chat` prints nothing and `gh api repos/quirq-ai/fabric-chat/tags --jq length` prints `0` (10 Dec 2026, 03:44 UTC). "Release 0.3.0" in the film means the version the template names and the three published images, as the product itself says (`node-template/README.md:5`) | command output |
| Published images | three, each with the one tag `0.3.0`, pullable without an account: `fabric-chat-app`, `fabric-chat-ctl`, `fabric-chat-chaincode` under `ghcr.io/quirq-ai/` | anonymous token from `https://ghcr.io/token?scope=repository:quirq-ai/<image>:pull`, then `GET /v2/quirq-ai/<image>/tags/list`, 10 Dec 2026: `{"tags":["0.3.0"]}` for all three; `.github/workflows/publish-images.yml:1-8` |
| Publish run | run 43455643656, "Publish the images", started by hand (`workflow_dispatch`) on main at 3e17434, 13 Nov 2026 15:44 UTC, success | `gh run list -R quirq-ai/fabric-chat --workflow publish-images.yml` (10 Dec 2026, 03:44 UTC) |
| Checks before publishing | 86 passed, 0 failed: "86 checks passed, 0 failed. Launch took 25 s." | that run's log (`gh run view 43455643656 --log`), step "Start one company step by step and walk through its first day" (`npm run test:company`, `publish-images.yml:54-55`), log line at 15:47:40Z |
| What the 86 checks ran on | a throwaway company, "Check & Sons (check.example)", launched from `node-template` with the three images built in the same run, on GitHub's hosted runner (`runs-on: ubuntu-latest`, `publish-images.yml:26`; every hosted-runner job starts on a fresh virtual machine) | run log 15:46:30Z ("Launching Check & Sons (check.example) from node-template"), 15:47:41Z ("The throwaway company is removed.") |
| Publishing waits for the checks | "Nothing is published unless every step before the last one passes" | `publish-images.yml:11-12`; steps at `:45-73` (check the code, build three images, test:company, `./chat up` from the template, sign in, publish) |
| Images built in that run | "Built fabric-chat-chaincode:0.3.0, fabric-chat-ctl:0.3.0, fabric-chat-app:0.3.0." | run log 15:46:30Z |
| Images sent to the registry | `ghcr.io/quirq-ai/fabric-chat-chaincode:0.3.0`, `-ctl:0.3.0`, `-app:0.3.0` | run log 15:48:04Z to 15:48:17Z |
| Template repository | `quirq-ai/fabric-chat-node`: a GitHub template (`isTemplate: true`), public, MIT. Description: "The template a company copies to run its own Fabric Chat server: company.json, the chat command and compose.yaml" | `gh repo view quirq-ai/fabric-chat-node --json isTemplate,visibility,licenseInfo,description` (10 Dec 2026, 03:44 UTC) |
| The template's files | "The template is three files: company.json, the chat command and compose.yaml" | `README.md:159`, `node-template/README.md:3,7-11` |
| One command to start | `./chat up` | `README.md:151` (table: "Started with `./chat up`"), `node-template/README.md:5` |
| First start | "about 25 seconds" once the images are on the machine | `README.md:144`, `node-template/README.md:49`; the publish run: "Up after 25 s." |
| Fabric version | 2.5.16 (CA 1.5.22, CouchDB 3.4.2) | `network.json:5-8`; the sign-in screen's footer says "Hyperledger Fabric 2.5.16 node" |
| Sandbox companies | three, made up: Aster Labs, Birch & Co, Cedar Works, two people each | `network.json:17-44`, `README.md:5`, `network.json:4` ("Every organisation, person, certificate and message in it is made up.") |
| Workspaces in the sandbox | two: Commons (`commons`, all three companies) and Deal room (`dealroom`, Aster and Birch) | `network.json:46-57`, `README.md:69` |
| Ordering | Raft (`etcdraft`), one orderer per company, batch timeout 1 s | `network.json:10-12`, `README.md:70` |
| Endorsement rule | "more than half of its companies must endorse it" (`MAJORITY Endorsement`) | `README.md:71`, `ctl/init.sh:179`, `network/generate.mjs:191` (`:190` for lifecycle) |
| Commons ledger length (HUD counter) | 11 blocks (0 to 10) in `chat.png` and `network.png`; Alice's offer is in block 11 in `side-by-side.png`, so 12 after it | `docs/screens/chat.png` ("11 blocks. Each one names the hash..."), `docs/screens/network.png` ("All 3 peers on this channel hold the same 11 blocks."), `docs/screens/side-by-side.png` (Alice's and Bob's #pricing panes: blocks 7, 8, 9 as in chat.png's Blocks tab, then block 11) |
| The hook's receipt | Alice Ahn, 07:30 PM, "The Friday delivery slot is confirmed. Thank you, all.", block 10, tx 33ce43…0c2f, "endorsed by Aster Labs and Cedar Works in 9 ms · ordered in 5 ms · committed in 1.03 s" | `docs/screens/chat.png`; the receipt line is built at `web/src/Conversation.tsx:326`, timed at `server/fabric.ts:230-286` (endorse, submit, getStatus; `commitMs` is from ordered to committed) |
| Repo | public, MIT, "A Slack-style team chat where every message is a transaction on a Hyperledger Fabric 2.5 ledger", 1 star (not used on screen) | `gh repo view quirq-ai/fabric-chat` (10 Dec 2026, 03:44 UTC) |

## What it is

"A Slack-style team chat where the database is a Hyperledger Fabric 2.5 ledger. It runs in two
ways" (`README.md:3`):

- "**The sandbox.** Three made-up companies each run their own nodes on one laptop, and every
  message is a transaction on the ledger they share." (`README.md:5`)
- "**A company's own server.** The same app for one real company: its own keys, its own
  certificate authority, real sign-in, and workspaces it shares with other companies that run
  their own." (`README.md:6`)

GitHub description: "A Slack-style team chat where every message is a transaction on a
Hyperledger Fabric 2.5 ledger." MIT licence.

## How it works, end to end

What each thing is on Fabric (`README.md:50-62`, also the in-app guide `web/src/Guide.tsx:12-15`):

- A company is an organisation: "It runs its own peer, its own orderer and its own
  certificate authority (CA)." (`README.md:54`). In the sandbox each company has "one peer (and
  its CouchDB state database), one orderer, one CA and one copy of the chaincode"
  (`README.md:68`). The chaincode runs as a service, one container per company (`README.md:276`).
  The film calls this set "its own node", as the product does ("Dune Freight runs this chat on
  its own Hyperledger Fabric 2.5.16 node", the sign-in screen).
- A person is "a certificate her company's CA signed, and the private key that goes with it.
  Every message she sends is signed with that key." (`README.md:55`)
- A workspace is "a channel: one ledger, held by the companies on it and by nobody else."
  (`README.md:56`). A company not on a workspace holds "nothing", and sees "Nothing at all, not
  even that the channel exists" (`README.md:96`, the Deal room row).
- Pressing Send is "a transaction: endorsed by peers, ordered into a block, then checked and
  applied by every peer on the channel." (`README.md:58`). The app talks only to its own
  peer's Gateway (`README.md:277`), and times the three stages it shows under each message:
  endorse, submit (ordered), commit (`server/fabric.ts:230-286`).
- A message arriving is a block event: "Each company's app watches the blocks its own peer
  commits. Nothing travels between companies except through the ledger." (`README.md:61`)
- The chain: "each block names the hash of the one before it" (`README.md:62`). A block's
  hash "is the SHA-256 of its header: its number, the previous block's hash and the hash of its
  own data ... changing any old block would change every hash after it" (`server/decode.ts:91-98`).
  The app's Blocks tab: "11 blocks. Each one names the hash of the block before it, so no
  earlier block can be changed without every later hash changing too." (`web/src/Ledger.tsx:132`)
- Private channels: "Records in a private data collection. Only the companies it names store
  the text. Everyone else on the channel gets a hash." (`README.md:57`). The details travel in
  the transient field, never as arguments (`README.md:286`, `server/chat.ts:61,76-77`), with a
  random salt so the hash does not give the text away (`server/chat.ts:76`).
- The "Under the hood" panel (`web/src/Ledger.tsx:33`) shows, for one message, the four steps
  "with the real names: whose certificate signed it, which peers endorsed it, which block it
  is in, and what every peer decided about it" (`README.md:79`).

Real values in the screenshots the film shows (all from `docs/screens/`, all test data):

- `private.png` (Alice's view, #pricing, "Kept by Aster Labs and Birch & Co only"): Alice's
  "Our floor for the Q1 renewal is 41 a unit. Cedar must not see this." in block 7, tx
  489417…a6dd. Panel: "1 · SIGNED by Alice Ahn of Aster Labs, at 07:29 PM, CN=alice ·
  OU=client · AsterMSP"; "2 · ENDORSED peer0.aster.chat.test Aster Labs, peer0.birch.chat.test
  Birch & Co"; "3 · ORDERED into block 7, as transaction 7 of 8, by this channel's orderers
  (orderer0.ord-aster, orderer0.ord-birch and orderer0.ord-cedar), which agree on one order using
  Raft"; "4 · CHECKED AND COMMITTED, VALID". "Who holds this message": Aster Labs and Birch & Co,
  "Its peer holds the text"; Cedar Works, "Its peer holds only the hash: proof of what was said,
  without the words."; hash on the ledger b1acda42623d…0213072a.
- `outsider.png` (Carol's view, Cedar Works): Bianca's private message in block 9, transaction
  1 of 3; "What the block records": Function chat.Post, Arguments AsterMSP-BirchMSP, "empty.
  The details travelled in the transient field: the endorsing peers saw them, and the block
  does not carry them."; 2 writes: hash of key df14e2d02c…88c25f, hash of value 53bf7b4673…b93bb9.
- `chat.png` Blocks tab: Block 10 hash c15c819b…63a9b2, previous 268083d7…57e95c; Block 9 hash
  268083d7…57e95c, previous 14b780f6…8a7f5b; Block 8 hash 14b780f6…8a7f5b, previous
  13ccb059…927353; Block 7 hash 13ccb059…927353. The chain plate (FIG. 9) uses exactly these.
- `side-by-side.png`: three panes (Alice in #pricing, Bob in #pricing, Carol in #general).
  Alice's 07:30 PM "We can meet you at 42 a unit. That is our final offer." is block 11 in both
  Alice's and Bob's panes, "endorsed by Aster Labs and Birch & Co in 11 ms · ordered in 5 ms ·
  committed in 1.03 s". The pane footers say "Only Aster Labs and Birch & Co store the text.
  Cedar Works gets a hash." Carol's pane does not show it. Its header: "Each pane is a
  different person, talking only to their own company's peer. Nothing passes between panes
  except through the ledger."
- `company-sign-in.png`: "Sign in to Dune Freight", Handle and Password, footer "Dune Freight
  runs this chat on its own Hyperledger Fabric 2.5.16 node. Every message is a transaction,
  signed with its author's own key."
- `companies-chat.png`: workspace "Harbor and Dune", "Kept by both companies", Hana Reyes
  (Harbor Co) "Hello Dune. Our companies were set up separately." block 7, "endorsed by Harbor
  Co and Dune Freight in 8 ms · ordered in 3 ms · committed in 1.02 s"; Dana Okafor (Dune
  Freight) "Hello Harbor. All that crossed was a card each and one block." block 8; 9 blocks.
- `network.png` (the Network tab, Commons): "All 3 peers on this channel hold the same 11
  blocks."; Aster Labs, Birch & Co and Cedar Works each "11 blocks · newest c15c81…a9b2";
  "Nobody copies the ledger from anybody else's database. Each peer gets the blocks from the
  orderers and checks every transaction itself. Equal hashes mean they all reached the same
  result." (`web/src/Ledger.tsx:577`). "The nodes" for Aster Labs: peer peer0.aster.chat.test,
  orderer orderer0.ord-aster.chat.test, CA ca.aster.chat.test, chaincode chat.aster.chat.test,
  database couchdb0.aster.chat.test. The same pattern names every company's nodes
  (`network/generate.mjs:35-46`; chaincode name "chat", `network.json:61`; domain "chat.test",
  `network.json:3`). FIG. 1 and FIG. 2 use these names; FIG. 2's note says the quote in fewer
  words.
- Transactions per block (FIG. 9): Block 10 holds 1 and Block 9 holds 3 (`chat.png` Blocks
  tab, the part the film shows), Block 8 holds 6 (the same tab, lower down), Block 7 holds 8
  (`private.png`: "into block 7, as transaction 7 of 8").

The template card (FIG. 4) and the run log (FIG. 6), set as cards:

- The template's files and what they are (`node-template/README.md:9-11`): `company.json`
  "The one file you fill in", `chat` "The command that starts the server and looks after it",
  `compose.yaml` "The list of what runs. You should not need to change it". The card's note
  follows `README.md:144`: "The first start takes about 25 seconds. It makes the company's
  root key on that machine, has the company's own certificate authority issue a certificate
  to each node, ... and prints a one-time link for the first administrator."
- The log lines on screen, from `gh run view 43455643656 --log` (`runs-on: ubuntu-latest`,
  `publish-images.yml:26`), 13 Nov 2026, UTC: 15:46:30 "Launching Check & Sons (check.example)
  from node-template in /tmp/…" (the path is left out); 15:46:54 "Up after 25 s."; 15:46:56 "ok
  a message is a committed transaction" and "ok the company's own peer endorsed it"; 15:47:02
  "ok the block carries a hash of the message, not its words"; 15:47:40 "86 checks passed, 0
  failed. Launch took 25 s."; 15:47:41 "The throwaway company is removed."; 15:48:04, 15:48:08
  and 15:48:12 "Sending ghcr.io/quirq-ai/fabric-chat-chaincode:0.3.0", "...-ctl:0.3.0" and
  "...-app:0.3.0". A "…" line in the film marks log lines left out.

A company on its own server (`README.md:126-171`, `docs/many-companies.md`):

- The template, `./chat up`, about 25 seconds, the company's own root key and CA, a one-time
  link for the first administrator, handles and passwords (`README.md:144`, `:149-157`).
- Two companies share a workspace in three steps, and "Nothing secret changes hands"
  (`README.md:165`): they swap cards ("a company's public face: its name, its root
  certificate and where its nodes are", `README.md:167`), one starts a workspace and sends the
  first block back as an invitation, the other checks that block and accepts (`README.md:168-169`).
  In the tests "18 public files and one block crossed between them, and no private key"
  (`docs/many-companies.md:35`).

## The screens: where they come from

No live capture was possible (no live URL; the product needs Fabric and Docker). Every
screen in the film is one of the project's own screenshots in `docs/screens/` at f73414b:
`chat.png`, `private.png`, `outsider.png` and `side-by-side.png` (committed in 192c4f7,
2026-11-12), `company-sign-in.png` and `companies-chat.png` (committed in 253005e,
2026-11-13). All are 2160x1350 PNG.

The six quirq-orbit shots (`ClaudeWorkspace/quirq/quirq-orbit/assets/work/fabric-chat-shot1`
to `6.jpg`) are 1600x1000 JPEG. Each is a downscaled copy of a repo screenshot: shot1 =
chat.png, shot2 = private.png, shot3 = outsider.png, shot4 = new-channel.png, shot5 =
side-by-side.png, shot6 = network.png (ffmpeg PSNR of the repo PNG scaled to 1600x1000
against the shot: 36.95, 35.07, 35.13, 38.77, 34.70 and 35.99 dB; a wrong pair, shot1 against
private.png, gives 17.46 dB). The film uses the larger repo PNGs, copied to
`assets/captures/repo-*.png`, and never shows them above one source pixel per screen pixel.
`company-people.png` is not used: it shows a one-time invite link and example emails.

## Words the narrator must say right

- **Fabric Chat**, **Hyperledger Fabric**: said plainly; the hearing check hears both.
- **0.3.0**: written "0.3.0" in the captions, said "zero point three point oh" (`SAY` in
  `src/script.mjs`); the hearing check hears it as written.
- **Aster Labs, Birch & Co, Cedar Works**; **Alice, Bob, Carol**: the sandbox's made-up
  companies and people (`network.json`).
- **peer, orderer, certificate authority, chaincode, endorse**: Fabric's own words, used as
  the README uses them. "peer", "pane" and "app's" come back from the transcriber as their
  homophones "pier", "pain" and "apps" (accepted in `ACCEPT`).
