# Fabric Chat node: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked on 11 Dec 2026 (IST; 10 Dec 22:30 to 23:00 UTC) against:

- **the template**, `.src/fabric-chat-node/` (a shallow clone of quirq-ai/fabric-chat-node at
  `bde14c327fb3c3a18f563bed5bc4182808cfda91`, 2026-11-13), cited as `README.md:n`,
  `company.json:n`, `chat:n`, `compose.yaml:n`, `.gitignore:n`;
- **the Fabric Chat source** of what the template's images run: quirq-ai/fabric-chat at
  `f73414bc2f419af84de23749b35a971a8be18caf` (2026-11-13, the repository's HEAD on the day:
  `gh api repos/quirq-ai/fabric-chat/commits`), read only from the sibling film's clone
  `../fabric-chat/.src/fabric-chat/`, cited as `fabric-chat:path:n`. Its `node-template/`
  files are byte for byte the template's (`diff -q` on chat, company.json, compose.yaml and
  README.md: all the same);
- **the live repository page** on GitHub, signed out, in a fresh headless browser
  (`assets/captures/gh-*.png`), and `gh` read only.

When this file and a README disagree, this file follows the code. Nothing was run: no image
was pulled, no container started, no network joined.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| What the repository is | a GitHub template, public, MIT; description "The template a company copies to run its own Fabric Chat server: company.json, the chat command and compose.yaml" | `gh repo view quirq-ai/fabric-chat-node --json isTemplate,visibility,licenseInfo,description` → `isTemplate: true`, `PUBLIC`, `MIT License` (10 Dec 2026 22:33 UTC); the live page shows "Public template" (`gh-repo-tall.png`) |
| Commits | 4, all on 13 Nov 2026 (81871a3 "Fabric Chat node template, release 0.3.0", d8268d7, 2986e3c, bde14c3 "Download the published images") | `gh api repos/quirq-ai/fabric-chat-node/commits` |
| Files in the repository | 7: .gitattributes, .gitignore, LICENSE, README.md, chat, company.json, compose.yaml | `gh api repos/quirq-ai/fabric-chat-node/contents`; live page |
| The working files | "three files, and Docker": company.json, chat, compose.yaml | `README.md:3`, table `README.md:7-11` |
| Files `./chat up` adds | two: `.env` (the settings) and `compose.generated.yaml` (everything the server opens to the outside) | `README.md:13`; written at `chat:50-52, 82-87` |
| So the HUD counter FILES | 3, then 5 when the chat command writes the two | `README.md:3, 13` |
| company.json | 21 lines, 418 bytes, 8 top-level settings as it ships (name, id, color, hosts, admin, listen, images, release) | `wc -l company.json` → 21; `wc -c` → 418; `company.json:1-21` |
| Settings that never change | `id`, `hosts.peer`, `hosts.orderer`: "cannot change after the first start, because every certificate and every record carries them"; `./chat up` refuses if they differ | `README.md:30, 33, 41`; `chat:67-81` ("A server belongs to one company for good"); `fabric-chat:ctl/prepare.sh:10-21` |
| The admin setting | changes "Only before the first `./chat up`" | `README.md:34` |
| Services in compose.yaml | 12: prepare, ca, init, couchdb, peer, orderer, chaincode, setup, agent, app, proxy, backup | `compose.yaml:25, 38, 53, 65, 75, 119, 169, 182, 196, 209, 230, 243` |
| Stay up | 7: ca, couchdb, peer, orderer, chaincode, agent, app (`restart: unless-stopped`), plus proxy with HTTPS | `compose.yaml:40, 67, 77, 121, 171, 199, 211, 233` |
| Run and stop | prepare, init and setup "each run for a few seconds and stop" | `compose.yaml:8`; `restart: "no"` at `compose.yaml:21` |
| Images | 7: the release's three (`-ctl`, `-chaincode`, `-app`), hyperledger/fabric-ca, couchdb, hyperledger/fabric-peer, hyperledger/fabric-orderer | `compose.yaml:20, 39, 66, 76, 120, 170, 210`; `images` is `ghcr.io/quirq-ai/fabric-chat` at `company.json:19` |
| Volumes | 11: ca, node, app, rules, couchdb-config, couchdb, peer, orderer, data, desk, proxy | `compose.yaml:263-274`; `README.md:198-210` |
| First run | "about 25 seconds once the images are on the machine"; again "about 12 seconds" | `README.md:49, 59` (the README's own timings, "in testing") |
| Node ports | 3: 7051 (the peer), 7050 (the orderer, for their peers), 7055 (the orderer, for their orderers; a certificate from both ends) | `README.md:122-124`; `compose.yaml:112-113, 162-163`; published only with `node.address`: `fabric-chat:ctl/compose.sh:36-48` |
| Chat ports with HTTPS | 443 and 80 | `README.md:120-121`; `fabric-chat:ctl/compose.sh:23-33` |
| Never opened | 7054 (the certificate authority), 5984 (the database), 7053 and 9443 (the orderer's admin and status ports), 8080 (the app behind the proxy) | `README.md:126` |
| As it comes | the node is closed: "Leave it out and the node is closed to every other server"; the chat answers on 127.0.0.1:8080, this machine only | `README.md:35, 37`; `company.json:15-18` |
| So the HUD counter NODE PORTS | 0 as it comes, 3 with `node.address` | as above |
| Names to point at the server | 3: hosts.chat, hosts.peer, hosts.orderer; "All three lead to the same server" | `README.md:105` |
| Companies in one workspace | a card each; a workspace needs at least one other company's card and at most seven (eight in all) | `fabric-chat:ctl/workspaces.sh:267` (not used on screen) |

## What it is

"This folder is everything one company needs to run its own team chat on its own Hyperledger
Fabric node, and to share a workspace with other companies that do the same: three files, and
Docker." (`README.md:3`). It is published by itself as a GitHub template: "Choose **Use this
template** there to make your company's own copy. Keep the copy private if you like: it holds
your settings and nothing secret." (`README.md:17`). The README's heading is "Your company's
Fabric Chat server" (`README.md:1`); the film's tagline.

The three files (`README.md:9-11`): `company.json`, "The one file you fill in"; `chat`, "The
command that starts the server and looks after it"; `compose.yaml`, "The list of what runs. You
should not need to change it". `chat` "needs Docker and nothing else" (`chat:2`).

Nothing secret is in the folder: "Nothing secret is ever written into this folder, with one
exception you ask for: a backup, which is locked with a passphrase. Every key and password is
made on the server and stays in Docker volumes." (`README.md:15`; also `compose.yaml:16-17`,
`chat:50-51` "Neither holds a secret"). `company.json` holds a name, an ID, a colour, three host
names, the first administrator, an address and port, where the images come from and the
release (`company.json:1-21`): no key or password. `.gitignore:1-7` keeps `.env`,
`compose.generated.yaml` and `backups/` out of any repository ("A backup holds every key the
company has: keep it out of any repository").

## How it works, end to end

### What the company supplies

- A machine with Docker and Docker Compose version 2; "2 CPUs, 4 GB of memory and 40 GB of
  disk is plenty to start" (`README.md:21`).
- `company.json` (`README.md:25-41`; the template's own example, all made up: Aster Labs,
  `aster.example`, chat/peer/orderer `.aster.example`, first administrator Alice Ahn,
  `company.json:2-14`): `id` is "The company's ID on every ledger. Use a domain name the company
  owns, in lower case. People's IDs end in it: `alice@aster.example`" (`README.md:30`);
  `hosts.peer`, `hosts.orderer` are "The names other companies' nodes reach this company's node
  by. They are written into its certificates and its workspaces" (`README.md:33`). The ID goes
  into each certificate as `O=<id>` (`fabric-chat:ctl/init.sh:10-11`); the node names into its
  connection certificates (`fabric-chat:ctl/init.sh:86, 88`).
- To go on the internet: three names pointed at the server, two lines in `company.json`
  (`"https": "auto"`, `"node": { "address": "0.0.0.0" }`), and `listen` taken out
  (`README.md:103-112`).
- To share: another company's card (`README.md:82`).

### `./chat up` (`chat:190-194`, `README.md:43-59`)

1. **Settings.** It checks `company.json` with the release's `-ctl` image and writes two
   files: `.env`, the settings, and `compose.generated.yaml`, what the server opens to the
   outside (`chat:50-87`; `fabric-chat:ctl/env.sh:21-43`, `fabric-chat:ctl/compose.sh:1-8`).
   A changed ID or node name is refused here, "before anything is touched" (`chat:67-81`).
2. **The parts, in order**: "The parts start in order, and each step is checked before the
   next begins." (`chat:134`). What the command runs (`chat:135-154`), which F05 draws:
   `prepare` (one shot), then `ca` and `couchdb`, `init` (one shot), then `peer`, `orderer`
   and `chaincode`, `setup` (one shot), then `agent` and `app`, then `proxy` unless HTTPS is
   off. The comment at `compose.yaml:6` lists couchdb after init; the film follows the
   command, which starts it with the certificate authority (`chat:143`).
   - `prepare`: "Makes the company's passwords and its root certificate, the first time only"
     (`compose.yaml:24`); the root key is an EC P-256 key made on the server
     (`fabric-chat:ctl/prepare.sh:38-56`). README step 1: "makes the company's root key and
     certificate, on this machine" (`README.md:51`).
   - `ca`: "The certificate authority. It signs a certificate for each node and each person.
     Nothing outside this server needs to reach it." (`compose.yaml:36-37`)
   - `init`: "Has the certificate authority issue the nodes their certificates; makes the home
     workspace's first block." (`compose.yaml:52`). README step 2: certificates "to the peer,
     the orderer and the chat app" (`README.md:52`).
   - `couchdb`: "The peer's state database" (`compose.yaml:64`); `peer`: "holds the company's
     copy of each workspace and checks every block before storing it" (`compose.yaml:74`);
     `orderer`: "puts transactions in order and cuts them into blocks" (`compose.yaml:118`);
     `chaincode`: "The chat's rules: the same program at every company in a workspace"
     (`compose.yaml:168`).
   - `setup`: "Joins the peer and the orderer to the home workspace and puts the rules in
     force." (`compose.yaml:181`). The home workspace is "a ledger only this company is on"
     (`README.md:53`).
   - `agent`: "the one long-running part that holds the node administrator's key [...] The app
     itself never holds that key." (`compose.yaml:193-195`); `app`: "the pages people open, and
     the server that signs for them" (`compose.yaml:208`); `proxy`: HTTPS, "Runs only when
     company.json asks for HTTPS" (`compose.yaml:228-229`).
3. It ends by printing where the chat is and a one-time link for the first administrator
   (`README.md:57`; `fabric-chat:server/operator.mjs:32-41`). The sibling film already says
   this; this film does not show it.
4. "If a step fails, it says which one and why, and starts nothing after it." (`README.md:59`)

### Where everything lives (`README.md:196-210`, `compose.yaml:263-274`)

| Volume | Holds |
| --- | --- |
| ca | the company's root key, and the register of every certificate it has signed |
| node | the nodes' own keys and certificates, the cards of the companies it knows, each workspace's first block |
| peer, orderer | the ledger: every block of every workspace |
| couchdb | the current value of every record: a fast index of the ledger |
| data | accounts, sessions and each person's private key, locked |
| app | the key that unlocks the keys in data, and the app's own certificates |
| proxy | the HTTPS certificate for the chat's name, and its key |
| rules, couchdb-config | small settings made at the first start |
| desk | requests from the chat app to the node's agent while they are answered; emptied at every start |

A backup holds every volume but `desk` (`README.md:198`) and is "locked: without the
passphrase it cannot be opened, by you either" (`README.md:146`).

### Opening the node (`README.md:101-138`)

- "Three things make a server reachable: names, open ports and a certificate." (`README.md:103`)
- Names: "Point three names at the server's public address [...] All three lead to the same
  server." (`README.md:105`)
- `node.address` "Opens the node's three ports on this address of the server, so that other
  companies' servers can reach it. [...] Leave it out and the node is closed to every other
  server" (`README.md:37`).
- What the chat command reports (`chat:208-214`, set as code in its `status` branch; not run):
  "The node: closed. No other server can reach it, so this company cannot share a workspace
  yet" and "The node: open to other companies' servers on <address>, ports 7051, 7050 and 7055".
- "a node acts only on requests signed by a member of the workspace concerned"
  (`README.md:138`).

### Sharing a workspace (`README.md:78-99`; `fabric-chat:ctl/workspaces.sh`)

1. **Swap cards.** "A card holds a company's name, its root certificate and where its nodes
   are, and nothing secret." (`README.md:82`). The card's fields: ID, name, colour, the peer's
   and orderer's addresses, the root certificate and the orderer's connection certificate
   (`fabric-chat:ctl/workspaces.sh:22-27`).
2. **Check the fingerprint.** "A card shows a fingerprint of the company's root certificate.
   Read it to the other administrator by phone or in person the first time. It is how you know
   the card was not swapped on the way." (`README.md:88`); a SHA-256 fingerprint
   (`fabric-chat:ctl/workspaces.sh:16-19`).
3. **One starts the workspace** with the other's card and gets an invitation to send back
   (`README.md:83`). The invitation carries the cards and the first block
   (`fabric-chat:ctl/workspaces.sh:8-11, 293-297`).
4. **The other accepts** (`README.md:84`). "Your node checks the invitation. Before it joins,
   it works out what the workspace's first block should say for the cards in the invitation,
   and joins only if the block says exactly that: these companies, each with one vote, and no
   others." (`README.md:90`; `fabric-chat:ctl/workspaces.sh:333-343`, which refuses with "The
   workspace's first block does not say what the invitation's cards say, so it is not safe to
   join.")
5. "The two nodes then agree on the rules by themselves, and the workspace appears at the left
   edge of the chat for everyone at both companies. Nobody has to click again."
   (`README.md:86`; each node approves, and once more than half have, one commits:
   `fabric-chat:ctl/workspaces.sh:399-446`). The node's agent does this work; the app only
   leaves it requests (`compose.yaml:193-195`, `fabric-chat:ctl/agent.sh:2-13`).

### What the README says before relying on it

- "It has run on machines standing in for servers, not yet on two real ones."
  (`README.md:218`)
- "The list of companies cannot be changed afterwards, and a company cannot leave."
  (`README.md:99`); not built yet: "Leaving a shared workspace, or adding a company to one."
  (`README.md:222`)
- "Whoever runs this server is trusted. They hold the company's root key" (`README.md:215`).

## Screens (all live, signed out, 11 Dec 2026 IST)

Both from https://github.com/quirq-ai/fabric-chat-node in a fresh headless browser with no
account, at 1600 wide (2x files used on screen):

- `gh-repo-tall` (capture.mjs, 1600x2600): the repository page down to the README's settings
  table. F01 crops its heading, first lines, file table and "Nothing secret" paragraph; F02
  and F11 bring that crop back as a ghost. The crop stays clear of the commit row and the
  side panel, which carry account names.
- `gh-limits` (shoot.mjs, scrolled to the README's anchor #what-to-know-before-relying-on-it):
  "What to know before relying on it" and "Not built yet", used in F10.
- Four more captures of README sections 2, 4 and 5 and the repository's top were taken as
  reference and deleted unused.
- GitHub's own text in these crops has no em or en dash (`grep` of README.md: none).

## Words the narrator must say right

- **Fabric Chat node**, **ID**, **Docker**, **stand-in**: as written; the hearing check heard
  all of them right (`node scripts/stt-check.mjs`: all clean, 11 Dec 2026).
- "copies" in "a template a company copies" came back as "cop is" three times (plain, and
  respelled "coppies" and "copy's"), so line 02 says "uses" instead; the dek under the name
  keeps the repository's own word, "copies".

## Not used, and why

- "300 MB of memory when idle in testing" and "about 400 MB the first time" (`README.md:21-22`):
  the README's own test numbers, not needed.
- Fabric 2.5.16, CA 1.5.22, CouchDB 3.4.2 (`fabric-chat:ctl/Dockerfile:3-4, 14`): the versions
  the release was built with; the sibling film shows them, so this film does not.
- The one-time link and "about 25 seconds": the sibling film's F08 says them.
