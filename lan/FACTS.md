# lan: the facts

The single source of truth for the narrator, the plates and every on-screen label. Checked on
11 Dec 2026 (this Mac's date; 10 Dec 2026 about 21:45 UTC) against the clone in
`.src/lan` (quirq-ai/lan at `cd99993`, 2026-10-18, the head of `main`), and by running it.
Paths below are in `.src/lan/`. When this file and a README disagree, this file follows the
code. The wiki pages in `ClaudeWorkspace/quirq/wiki/lan/` were read as leads only; they
summarise the same files at the same commit (`cd9999312265`) and add nothing the code does
not say.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Language | Go (GitHub's primary language) | `gh repo view quirq-ai/lan --json primaryLanguage,visibility` on 11 Dec 2026: Go, PUBLIC |
| Programs | two Go binaries: `lan` (the CLI) and `lan-server` | `DESIGN.md:3`, `cli/go.mod:1`, `server/go.mod:1`, `README.md:15-20` |
| State on the server | one JSON file, `state.json` | `DESIGN.md:3`, `DESIGN.md:64`, `server/store.go:40-46` |
| CLI commands | 7: login, create, invite, join, networks, up, kick (plus help) | `cli/main.go:12-25`, real `lan help` output below |
| Invite life | 24 hours, single use | `server/main.go:21`, `cli/main.go:16`, `server/main.go:144-150` |
| Invite code | `lan_` and 128 random bits (16 bytes) in base32 | `server/main.go:247-253` |
| What the server keeps of a code | its SHA-256 hash only | `server/main.go:251`, `server/main.go:255-258`, `server/store.go:28` |
| Join key from Headscale | pre-auth key, not reusable, expires in 5 minutes | `server/main.go:22`, `server/main.go:237`, `server/headscale.go:84-98` |
| Network id | 6 characters (`abcdefghijkmnpqrstuvwxyz23456789`) | `server/main.go:106`, `server/main.go:260-268` |
| Headscale user per member | `<handle>-<network id>` | `server/main.go:222`, `server/store.go:23` |
| Groups in the policy | one per network | `server/headscale.go:124-148`, `DESIGN.md:76-83` |
| Manifest port on each peer | 7000 on the network, shares from 7001 up, ports first, then folders (so `--port web` is 7001 and `--dir assets` 7002) | `cli/up.go:27`, `cli/up.go:57-76` |
| Network addresses | 100.64.0.0/10 (alice got 100.64.0.1, bob 100.64.0.2, carol 100.64.0.3) | `deploy/headscale/config.yaml:9-10`, `e2e/headscale.yaml:8-9`, the runs below |
| Refusals | 401 from lan-server without a valid token; 403 `forbidden` from a peer's share; 405 `read-only share`; 404 outside a folder | `server/main.go:294`, `cli/up.go:168`, `cli/up.go:194-207`, `cli/up.go:232-242` |
| Deploy ports | Caddy tcp 80 and 443 (and udp 3478 for STUN, to Headscale); Headscale :8080; lan-server :8443 | `deploy/README.md:8`, `deploy/Caddyfile:1-7`, `server/main.go:71`, `server/Dockerfile:10-11` |
| Relay | Headscale's own embedded DERP, region code `lan` ("lan relay", id 999), STUN on 0.0.0.0:3478, `urls: []` | `deploy/headscale/config.yaml:14-27` |
| Roster refresh | every 5 seconds | `cli/up.go:357-361`, `DESIGN.md:102` |
| Headscale version | v0.29.5 | `deploy/docker-compose.yml:16`, `e2e/run.sh:8`, `PROJECT.md:28` |
| tsnet (Tailscale) version | tailscale.com v1.104.1 | `cli/go.mod:7` |
| Go | 1.27.2 | `cli/go.mod:3`, `server/go.mod:3` |
| lan-server dependencies | none outside Go's standard library | `server/go.mod` has no `require` |
| e2e checks | 17 (counted: 17 `ok` calls in `e2e/run.sh:63-111`) | README: "Last run: 17/17 passing" (`README.md:53`); my run below: passed 17, failed 0 |
| Kick, local run | Bob's `curl localhost:8080` first failed 1.05 s after `lan kick bob` returned | LOCAL RUN below; e2e: "bob lost access after 1s" |
| Members of design-team (HUD) | 1 after create, 2 after join, 1 after kick | LOCAL RUN `state.json` snapshots below |

## What it is

README.md:3, the project's own words: "Private networks for developers. Create a network,
invite teammates, and share a local port or a folder (read-only) with them peer-to-peer.
Nothing is exposed to the internet, and every connection is identity-checked."

README.md:11: built on Headscale (control plane), tsnet ("WireGuard inside the app: no root,
no system VPN") and Clerk (identity). DESIGN.md:3: "Build the lightest thing that works: two
Go binaries, one JSON file of state, no UI." DESIGN.md:50: "There's no daemon or socket. To
change shares or connections, restart `up`."

Status, in its own files: OBJECTIVES.md "v1 built; KR2 met locally; KR1 and KR3 pending a real
deployment", and PLAN.md:20 (as of 2026-10-17): real Clerk login "is untested against real
Clerk". So the film says nothing about a live deployment or its users, and the Clerk step is
drawn from the code (`server/auth.go`), never shown as run.

## The CLI (real output, run on this Mac with an empty HOME, no server)

Built from the clone at `cd99993` with Go 1.27.2, offline (the module download cache as a
file proxy, every cache in the scratch folder). `HOME` pointed at an empty scratch folder.
`lan help` prints (exit 0; `lan` with no arguments prints the same and exits 2):

```
(first line: the name, the product's own dash, "private developer networks"; cropped on screen)

  lan login [--server URL] [--token T]   log in with Clerk (--token for dev/CI)
  lan create <name> [--as handle]        create a network → prints an invite code
  lan invite [--net n]                   new invite code (24h, single use; owner)
  lan join <code> [--as handle]          join a network
  lan networks                           list networks you're in
  lan up [--net n] [--port name=localport]... [--dir name=path]...
         [--connect peer/share=localport]... [-v]
                                         go online, share, and connect (Ctrl-C to leave)
  lan kick <handle> [--net n]            remove a member (owner)

env: LAN_SERVER (server URL), LAN_HOME (state dir, default ~/.lan)
```

`lan networks` with nothing joined prints nothing (exit 0).
`lan up` with nothing joined: ``error: not in any network yet: run `lan create <name>` or `lan join <code>` ``.
`lan create design-team` with no server: ``error: no server configured: run `lan login --server <url>` ``.
(`cli/config.go:101-102`, `cli/config.go:116-117`.) Saved as `localrun/no-account-*.txt`; the
title shows the seven command names from this `lan help`.

## How it works, end to end (from the code)

**Login.** `lan login --server URL` runs Clerk OAuth (authorization code with PKCE) through a
loopback redirect on 127.0.0.1:53682 and saves the token in `~/.lan/config.json`
(`cli/login.go:19`, `cli/login.go:47-115`, `cli/config.go:16-19`). `--token` stores a token
directly, for dev and CI (`cli/login.go:60-63`).

**Every API call is identity-checked.** The CLI sends `Authorization: Bearer <token>`
(`cli/config.go:129`). lan-server resolves the caller by calling Clerk's `/oauth/userinfo`
with it, caching the answer for a minute (`server/auth.go:36-86`); no valid token, no answer
(401). Only `GET /healthz` and `GET /config` are open (`server/main.go:64-69`).
`LAN_DEV_AUTH=1` accepts `dev-<name>` tokens instead, for tests only: "Never set it in
production" (`README.md:57`, `server/auth.go:41-45`).

**Create** (`POST /networks`): a network `{id, name, owner}` with a 6-character id, its first
invite code, and the owner admitted as the first member (`server/main.go:95-118`). Output
format `cli/main.go:69`.

**Invite and join** (`POST /networks/{id}/invites`, `POST /join`): only the owner makes codes
(`server/main.go:120-134`). On join the server hashes the code and accepts it only if it is
unused and unexpired, marking it used (`server/main.go:141-155`); otherwise `invite code is
invalid, used or expired` (403). Then `admit`: a Headscale user `<handle>-<netid>`
(`EnsureUser`), the member added, the policy rewritten (`SetPolicy`), `state.json` saved, and
a pre-auth key minted, single use, 5 minutes (`server/main.go:209-242`). The answer carries
`{network, handle, authKey, controlURL, owner}`; the CLI saves it as
`~/.lan/networks/<id>/net.json` (`cli/main.go:160-175`, `cli/config.go:16-20`). A failed join
gives the invite back (`server/main.go:157-164`). A taken handle is refused (409,
`server/main.go:219-221`).

**The policy.** Rebuilt from `state.json` on every join or kick and pushed once at boot: one
group per network, `group:<id>`, whose members may reach `group:<id>:*` and nothing else
(`server/headscale.go:124-148`, `server/main.go:58-61`; `DESIGN.md:76`: "There's one group
per network, so networks can't see each other"). Headscale needs `policy.mode: database`
(`deploy/headscale/config.yaml:35-37`).

**lan up.** Starts a tsnet node (WireGuard in the process) named after the handle, its state
in `~/.lan/networks/<id>/tsnet`, joining with the saved key, which is cleared after the first
successful start (`cli/up.go:87-112`, `cli/config.go:41`). Then:

- a manifest on network port 7000, `GET /shares`, listing each share and its port
  (`cli/up.go:175-187`);
- each `--port name=localport` listens on a network port from 7001 up and copies bytes to
  `127.0.0.1:<localport>` (`cli/up.go:208-227`);
- each `--dir name=path` serves the folder through `os.OpenRoot` ("blocks ../ and symlink
  escapes"), any open error answered 404, and only GET and HEAD, otherwise 405 `read-only
  share` (`cli/up.go:194-207`, `cli/up.go:232-242`);
- each `--connect peer/share=localport` listens on `127.0.0.1:<localport>` only, finds the
  peer by name among visible peers ("only same-network peers are visible"), reads its
  manifest (cached 30 s) and dials the share through the node (`cli/up.go:244-329`);
- the roster is polled every 5 s: `direct` when the peer has a current address, otherwise
  `relay(<region>)` (`cli/up.go:331-363`).

**Every inbound connection is identity-checked.** On the manifest, folder and port shares,
the node asks its own client `WhoIs(remote address)` and refuses unless the caller's login
name, before the `@`, ends in `-<network id>`: 403 `forbidden` for HTTP, the connection
closed for a port (`cli/up.go:154-173`, `cli/up.go:217-219`). The code's own comment: "The
Headscale ACL already enforces this; this check is a second line of defense."

**Kick** (`POST /networks/{id}/kick`, owner only): deletes the member's nodes, then the
Headscale user, removes the member and rewrites the policy (`server/main.go:171-205`,
`server/headscale.go:100-117`). The owner cannot be kicked (`server/main.go:188-191`).

**State.** One `state.json` behind a mutex: networks, members, invites; written to a `.tmp`
file and renamed, mode 0600 (`server/store.go:34-73`).

**Deploy.** One VPS with Docker Compose: Caddy (TLS) in front of Headscale (control plane
and embedded DERP relay) and lan-server (`deploy/README.md:3`,
`deploy/docker-compose.yml:3-39`). Open tcp/80, tcp/443 and udp/3478 for STUN
(`deploy/README.md:8`). "Only the embedded DERP relay is configured (`derp.urls: []`), so no
third-party relays are used" (`deploy/README.md:45`, `deploy/headscale/config.yaml:14-27`).
lan-server ships in a distroless image as a non-root user, listening on 8443
(`server/Dockerfile:7-12`). Caddy sends `$HS_DOMAIN` to `headscale:8080` and `$LAN_DOMAIN` to
`lan-server:8443` (`deploy/Caddyfile:1-7`); lan-server reaches Headscale at
`http://headscale:8080` with an API key (`HEADSCALE_URL`, `HEADSCALE_API_KEY`,
`deploy/docker-compose.yml:33-34`). Images: `caddy:2`, `headscale/headscale:0.29.5`
(`deploy/docker-compose.yml:5`, `:16`).

## LOCAL RUN (11 Dec 2026, 03:15 on this Mac; 10 Dec 21:45 UTC)

What ran: Headscale v0.29.5 (the official darwin/arm64 release binary, commit `0f7d1e5`,
which matches the v0.29.5 tag in the Go module cache's record; copied read only from the
local checkout's `e2e/.bin/`), lan-server and lan built from the clone, two peers named alice
and bob (the README's own names), a network called design-team (the README's own name). All
on 127.0.0.1; ports 28080 (Headscale), 28443 (lan-server), 3000, 8080 and 8081 (the README's
own ports). No account (lan-server with `LAN_DEV_AUTH=1`, tokens `dev-alice` and `dev-bob`),
no sudo, no network interface (tsnet is userspace), no service installed, no setting changed.

Headscale ran with its embedded relay on loopback (as `deploy/headscale/config.yaml` has it,
but on 127.0.0.1 over plain HTTP, so the peers had `TS_DEBUG_USE_DERP_HTTP=1`), no outside
DERP map, `disable_check_updates`, logtail off. The peers had `TS_NO_LOGS_NO_SUPPORT=true`
(no log upload; tailscale.com `logpolicy/logpolicy.go:895`) and `TS_DISABLE_PORTMAPPER=1`
(no UPnP or NAT-PMP on the router; `net/portmapper/portmapper.go:45`). Each person had their
own `LAN_HOME`, as `e2e/run.sh:53` does, and `HOME` was a scratch folder. Alice's dev server
was `python3 -m http.server 3000 --bind 127.0.0.1` serving a page whose text is the e2e's own
("hello from alice's dev server", `e2e/run.sh:58`); her `./build` held `app.css`, `app.js`
and `readme.txt` ("alice's build output", `e2e/run.sh:59`). Every process was stopped
afterwards. The script, the Headscale config it used and every output are copied into this
film's `localrun/` folder (the terminal cards read their text from there at build time; the
net.json copies there have the key replaced with `<left out>`).

Real output, in order (on screen the invite codes are cut short, `lan_koq7w3…`, the README's
own way of writing them):

```
alice$ lan create design-team
created network design-team (68sd6m); you are alice

invite a teammate (24h, single use):
  lan join lan_koq7w3ncwspedujj7m3htunfwm

go online:
  lan up

bob$ lan join lan_koq7w3ncwspedujj7m3htunfwm
joined network design-team as bob

go online:
  lan up --net design-team

alice$ lan networks
design-team          68sd6m  as alice (owner)
bob$ lan networks
design-team          68sd6m  as bob (member)

alice$ lan up --port web=3000 --dir assets=./build
network design-team · you are alice (100.64.0.1)
shares: web → :3000   assets → ./build (read-only)
peers:
  (no other members yet)
peers:
  bob          online  direct
peers:                                   (after the kick)
  (no other members yet)

bob$ lan up --connect alice/web=8080 --connect alice/assets=8081
network design-team · you are bob (100.64.0.2)
connect: alice/web → localhost:8080
connect: alice/assets → localhost:8081
peers:
  alice        online  direct
peers:                                   (after the kick)
  (no other members yet)
connect alice/web: context deadline exceeded

bob$ curl -s localhost:8080
hello from alice's dev server
bob$ curl -s localhost:8081/
<!doctype html>
<meta name="viewport" content="width=device-width">
<pre>
<a href="app.css">app.css</a>
<a href="app.js">app.js</a>
<a href="readme.txt">readme.txt</a>
</pre>
bob$ curl -s localhost:8081/readme.txt
alice's build output
bob$ curl -si --path-as-is localhost:8081/../../etc/passwd
HTTP/1.1 404 Not Found
(four header lines)
404 page not found
bob$ curl -si -X PUT --data x localhost:8081/new.txt
HTTP/1.1 405 Method Not Allowed
(four header lines)
read-only share

alice$ lan invite
lan join lan_fbf3t3tv6rzw7w3su6qerpmqki
alice$ lan kick bob
removed bob from design-team
bob$ curl -s --max-time 5 localhost:8080        (nothing; curl exit 28, timed out)
bob$ lan join lan_koq7w3ncwspedujj7m3htunfwm
error: invite code is invalid, used or expired
```

Timings from the script (its log checks once a second): alice was sharing 5.0 s after her
`lan up`; bob printed both connect lines 5.0 s after his; his roster showed alice `direct`
5.3 s after his `lan up`. Bob's first failed `curl localhost:8080` came 1.05 s after
`lan kick bob` returned.

The policy, read back with `headscale policy get` after the join (real, 19 lines; the film
shows it whole, `localrun/hs-policy.txt`):

```
{
  "acls": [
    {
      "action": "accept",
      "src": [
        "group:68sd6m"
      ],
      "dst": [
        "group:68sd6m:*"
      ]
    }
  ],
  "groups": {
    "group:68sd6m": [
      "alice-68sd6m@",
      "bob-68sd6m@"
    ]
  }
}
```

After the create it listed only `alice-68sd6m@`; after the kick, only `alice-68sd6m@` again.
Headscale users after the join: `alice-68sd6m`, `bob-68sd6m`. `state.json` after the create:
one network `{"id": "68sd6m", "name": "design-team", "owner": "dev_alice"}`, one member, one
invite `{"hash": "d77039c1ac52…", "network": "68sd6m", "used": false}`; after the join two
members and `"used": true`; after the kick one member and a second, unused invite. The
invite's `expires` field is written in the machine's own time zone (`server/main.go:251`,
`time.Now()`), so the film leaves it out. Bob's `net.json` before his first `lan up` held
`id, name, handle, controlURL, authKey, owner`; after it, no `authKey` (spent and cleared,
`cli/up.go:109-112`).

## The project's own test, run (11 Dec 2026)

`./e2e/run.sh` from a scratch copy of the clone, with one change to its `e2e/headscale.yaml`:
the outside DERP map (`https://controlplane.tailscale.com/derpmap/default`) swapped for the
same loopback relay as above, plus `disable_check_updates` and logtail off. Same environment
knobs as the LOCAL RUN. Headscale was pre-placed so the script downloaded nothing. Three
nodes: alice and bob in design-team, carol in other-team. Real output, last line:

```
passed 17, failed 0   (logs: …)
```

Its checks, in its own words: alice created design-team; bob joined; alice online and
sharing; bob online and connected; curl localhost:18081 → "hello from alice's dev server";
bob's roster shows alice direct; download readme.txt; directory listing works; ../ traversal
→ 404; symlink escape → 404; PUT → 405 (read-only); carol's roster is empty; carol's connect
to alice/web gets nothing; alice never sees carol; alice kicked bob; bob lost access after
1s; reusing bob's code → rejected.

Carol's own `lan up` log in that run (real):

```
network other-team · you are carol (100.64.0.3)
warning: no peer "alice" in this network (will retry on each connection)
connect: alice/web → localhost:18083
peers:
  (no other members yet)
connect alice/web: no peer "alice" in this network
```

## Facts not used

- "access lost in about 1s" (`PROGRESS.md:23`, 17 Oct 2026): agrees with both runs above; the
  film uses the measured 1.05 s and says "about a second".
- `README.md:25` asks for Go 1.27 or later, `e2e/run.sh:5` says 1.26 or later: not used.
- Real Clerk login, the VPS deploy and `docker build`: not run (they need accounts or a
  server); drawn from the code only, never shown as run.
- The single-image Headscale build (`deploy/headscale/Dockerfile`, the last commit): not used.

## Words the narrator must say right

- lan: one word, "lan" (rhymes with "plan"); lowercase on screen.
- Headscale: "head scale".
- WireGuard: "wire guard".
- localhost: "local host".
- Ports and numbers stay on screen; the narration names none of them.
