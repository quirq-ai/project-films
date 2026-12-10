# Lockstep Arena: the facts

The single source of truth for the narrator, the plates and every on-screen label. There is no
public repository. Every claim here was checked on 10 Dec 2026 against the live game at
https://lockstep-arena-xo-iu7g6z7.dev.apps.hello-xo.nl (played in a browser and recorded) or
against the files that address serves (`index.html`, `index.pck`, `index.wasm`), read only as
data in the scratchpad: the GDScript in `index.pck` was decoded from Godot's binary token
format and is cited as `scripts/<path>.gd:<line>` with the original line numbers. The
portfolio text in projects.json was a lead only. Facts that could not be seen in the running
game or its served files were left out.

Served files, fetched 10 Dec 2026 03:03 GMT (`curl -sI`): server Caddy, `last-modified: Wed, 09
Dec 2026 23:36:52 GMT`; `index.pck` 2,862,524 bytes; `index.wasm` 39,514,754 bytes.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Players | 1 to 4 | `scripts/net/server.gd:61` (`clampi(players, 1, 4)`), `scripts/net/offline.gd:27` |
| Player slots, names, colours | 4: Ember (orange), Tide (blue), Moss (green), Dusk (purple) | `scripts/sim/arena.gd:10,15,16` |
| Drones | 3 by default | `scripts/net/offline.gd:34`, `scripts/net/server.gd:179-181` |
| Cores | 4 by default | `scripts/net/offline.gd:34` |
| Lives | 5 by default | `scripts/net/offline.gd:35` |
| Round | 180 s (3:00), counting down | `scripts/net/offline.gd:35`, `scripts/sim/sim.gd:159` (`phase_ticks = round_s * TICK_RATE`), `scripts/view/hud.gd:121`; live: the clock read 2:27 at tick 1968 (180 s less 1968/60 s) |
| Tick rate | 60 ticks a second | `scripts/sim/sim.gd:20` (`TICK_RATE = 60`), `scripts/net/proto.gd:37` (`TICK_MS = 1000.0 / 60.0`) |
| One player's input | 3 bytes: a buttons byte, then x and z as signed bytes, -127 to 127 | `scripts/sim/sim.gd:106-110` (`pack_input`) |
| Button bits | DASH 1, BRAKE 2, HOP 4 | `scripts/sim/sim.gd:24-26` |
| One frame | 1 + 3 x 4 slots + 3 x 3 drones = 22 bytes (first byte: flags, RESYNC = 1) | `scripts/sim/sim.gd:28,96-97`, `scripts/sim/arena.gd:10` |
| Input delay | 2 to 15 ticks, from ping and jitter: `clampi(ceili((rtt + 2 * jitter + 4) / TICK_MS), 2, 15)`; 3 at the start | `scripts/net/server.gd:23-25,254-255` |
| Late input | after 20 ticks of waiting the server repeats that player's last input | `scripts/net/server.gd:22,302-310` (`MAX_WAIT_FRAMES = 20`, log "repeating their last input") |
| Frames per packet | up to 32 | `scripts/net/proto.gd:34`, `scripts/net/server.gd:375` |
| Fingerprint interval | every 30 ticks | `scripts/net/proto.gd:36` (`HASH_EVERY = 30`) |
| Fingerprint | MD5 of the whole world state | `scripts/sim/sim.gd:493-499` (`HashingContext.HASH_MD5`), state at `:502-525` |
| Test nudge | 0.001 m (1 mm) on one core | `scripts/sim/sim.gd:462-467`, `scripts/net/client.gd:313-315` (log "injected a 1 mm desync") |
| Network | ENet over UDP, default port 7777 | `scripts/net/proto.gd:20`, `scripts/net/server.gd:67,77` |
| Engine | Godot 4.7.2 | `index.wasm` strings: "Godot Engine v4.7.2.stable.official" |
| Physics | Jolt Physics | project settings in `index.pck` (`physics/3d/physics_engine = "Jolt Physics"`); `index.wasm` strings "JoltPhysicsServer3D" |
| Drone navigation | a navmesh baked with Godot's NavigationServer3D (Recast) | `scripts/ai/brain.gd:27-57,183`; `index.wasm` strings "thirdparty/recastnavigation" |

## What it is

The page title is "Lockstep Arena" (`index.html`, `scripts/main.gd:69`). It is a Godot web
export of a multiplayer physics game: each player rolls a ball, guards a corner pocket and
loses a life for every core that falls into it. The same program runs as a server, a
client, a replay player or offline (`scripts/main.gd:41-51`). Its test hooks (a 1 mm desync
on demand, a freeze of N ms, replay logs and hash logs: `scripts/net/client.gd:307-320`,
`scripts/net/offline.gd:42-47`) back the portfolio's phrase that it was built to test
deterministic lockstep netcode, which the narrator uses.

## The game (chapter I)

- A square arena, half-width 16 m, with a pocket 4.2 m wide in the corner of each active
  slot, four pillars and four baffles (`scripts/sim/arena.gd:5-6,14,18-24,69-82`).
- A core that falls in a slot's pocket costs that slot a life (`scripts/sim/sim.gd:311-315`),
  and the view bursts in the pocket owner's colour (`scripts/view/view.gd:342-348`). Live: the
  orange burst at your pocket at tick 1968 (capture `a-o1`).
- Drones steer cores toward the pocket of the player or players with the most lives
  (`scripts/ai/brain.gd:80-113`, `_leaders`). Live: two drones walked cores into Bot Tide's
  pocket and one dropped in at about tick 2150 (clip `clip-over`, ticks 1999 to 2415).
- Keys: WASD or a stick roll, Space dashes, Shift brakes, E hops (`scripts/view/controls.gd:9-18`;
  the game's own help line, `scripts/view/hud.gd:56`, "WASD / stick  roll     Space  dash
  Shift  brake     E  hop", seen live).
- A round ends when the clock runs out, or early when one player is left with lives
  (`scripts/sim/sim.gd:325-341`); the winner is the player with the most lives, no winner on a
  tie (`:349-360`). Live: at tick 2674 (44.6 s into round 1) a core fell into your pocket,
  the round ended and the game's banner read "Bot Tide wins the round!" (capture `a-o3`), so
  that core took your last life.

## The netcode, end to end (chapter II)

1. Each tick a client samples its controls, turns the move from the camera's view into the
   arena's axes (`scripts/view/controls.gd:40-54`) and packs 3 bytes (`scripts/sim/sim.gd:106-110`).
   It queues them for tick t + D, D the input delay (`scripts/net/client.gd:279-286`), and
   sends them (`:347-361`).
2. The server waits for every player's input for a tick; after 20 ticks it repeats a missing
   player's last input (`scripts/net/server.gd:296-321`). It adds the drones' moves from its
   own brain (`auth.finalize(t, brain.think(sim), flags)`, `:315`) and sends every client the
   same frames, up to 32 a packet (`:364-385`).
3. Every machine, the server included, steps that frame through the same simulation:
   `sim.advance(frame)` on the server (`scripts/net/server.gd:328`) and on each client
   (`scripts/net/client.gd:321`), with Jolt Physics.
4. Every 30 ticks each client hashes its world (MD5 over the tick, the random state, phase,
   lives, cooldowns, and every body's transform, linear and angular velocity and sleep flag,
   `scripts/sim/sim.gd:493-525`) and reports it in a STATUS message
   (`scripts/net/client.gd:306-312,364-377`). The server keeps its own hash for that tick
   (`scripts/net/server.gd:322-325`) and compares (`:236-249`, log "DESYNC").
5. A mismatch flags a resync: the server snapshots its world (the same state as the hash plus
   the config, `scripts/sim/sim.gd:472-477`), sends it to every started client and loads it
   itself (`scripts/net/server.gd:339-360`); each client loads it at that tick
   (`scripts/net/client.gd:295-303`).

So positions do travel, but only in a snapshot (a resync or a join); each tick the network
carries inputs. The film says "each tick" for that reason.

## On the web (scene 12)

The page starts the engine with no arguments (`index.html`, `GODOT_CONFIG` `"args":[]`), so
`scripts/main.gd:41-51` picks offline mode: You in slot 0 against "Bot Tide" in slot 1
(`scripts/net/offline.gd:27-33`). Offline still builds a 22-byte frame every physics tick,
your input, the bot's and the drones', and steps the same `sim.advance`
(`scripts/net/offline.gd:54-77`). The game's readout says so: "offline / tick 3131  60 fps"
(`scripts/view/hud.gd:144`, capture `a-w2`).

## Screens used, all live on 10 Dec 2026 (the web build, 1600 x 1000)

| File | What | Game tick |
| --- | --- | --- |
| `clip-start.mp4` | kickoff, follow camera, 11 s at 30 fps | 66 to 610 over the first 9 s (readout) |
| `start-0.png`, `start-end.png` | first frame and the frame at 9.04 s of that clip | 66, 610 |
| `a-o1.png`, `a-o1@2x.png` | overview, round 1, clock 2:27, goal burst at your pocket; the help line | 1968 |
| `clip-over.mp4`, `over-end.png` | overview turning, drones at Bot Tide's pocket, 7 s; its last frame | 1999 to 2415 |
| `a-o3.png`, `a-o3@2x.png` | "Round 1 over", "Bot Tide wins the round!" | 2674 |
| `a-w2.png`, `a-w2@2x.png` | round 2, clock 2:57, readout "offline / tick 3131  60 fps" | 3131 |

The HUD counter (TICK) shows the game's own tick readout for the screen in view; on the plates
it holds the last screen's tick.

## Portfolio claims corrected

- "Cores are heavier": not so; a core is 2.0 and a rolling ball 3.0 (`scripts/sim/sim.gd:34,46`).
  Not used.
- "Peers never send positions": snapshots carry them on a resync or a join. The film says
  each tick the network carries inputs.

## Words the narrator must say right

- Lockstep Arena (two words, both capitalised). Bot Tide. Jolt. MD5 is not spoken.
- "twenty-two byte frame", "millimetre" (heard back as "millimeter", accepted), "resyncs"
  (heard back as "resinks", accepted), "bytes" (heard as "bites", accepted).
