# Boundary Line Cricket: the facts

The single source of truth for the narrator, the plates and every on-screen label. There is
no public repository. Every claim here was checked on 2026-12-10 against:

1. **The live game** at https://cricket-xo-5q01wvx.dev.apps.hello-xo.nl/, played in headless
   Chrome (puppeteer-core, the launch flags of `scripts/shoot.mjs`, 1600x900 viewport at
   2x) with real key presses sent to the page: a full match (bowl first, then chase) and two
   chases, between 03:42 and 04:04 UTC. The page's console lines were logged with their
   times (quoted below as "console").
2. **The served files of that build**: `index.html` (sha256 db955e3d05619985...),
   `index.pck` (sha256 f6fb5fbf62b1d383...), `index.js`, `index.wasm`; last-modified
   Wed, 09 Dec 2026 23:37:01 GMT. The pack (Godot 4 PCK, format 4) was unpacked read-only
   with a small reader written for this film; its GDScript files are Godot's binary token
   format (tokenizer 101, zstd), decoded back to text with their original line numbers.
   Nothing from the pack was run outside the game's own page. Citations read
   `pck:scripts/<name>.gd:<line>`.
3. **The portfolio entry** in `project-films/projects.json` (`cricket`): the one-line
   description and the credit.

When the decoded code and a live screen disagree, the live screen wins and the line says so.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Engine | Godot Engine v4.7.2.stable.official, web export | console 03:42:03 "Godot Engine v4.7.2.stable.official.ed1daf0bf" |
| Physics | Jolt Physics, 120 ticks a second | `pck:project.binary` (physics/3d engine "Jolt Physics", physics_ticks_per_second 120) |
| Modes | [1] Full match: bowl first, then chase; [2] Chase: bat straight away against a set target; [3] Watch the AI sides play; overs per side 1 to 5 | `pck:scripts/hud.gd:204`, `:217` to `:230`; live menu (menu@2x.png) |
| Teams and ground | Copperhill Kites v Saltmarsh Herons, Meridian Park Oval | live menu |
| Deliveries | five: Seam, Outswinger, Inswinger, Off-spin, Leg-spin | `pck:scripts/bowling.gd:7`, `:9`; live help line "1 seam 2 outswing 3 inswing 4 off-spin 5 leg-spin" |
| Bowling controls | WASD aims the spot, 1 to 5 picks the delivery, Space bowls | `pck:scripts/hud.gd:360`; live help line |
| Release speeds | pace 34 to 39.5 m/s, spin 21 to 24.5 m/s | `pck:scripts/bowling.gd:21` to `:24` |
| Aimed release | the target is the aimed spot plus a small scatter (0.1 m in line, 0.35 to 0.45 m in length); the release is solved (Newton steps) to land on it | `pck:scripts/match.gd:299` to `:313`; `pck:scripts/bowling.gd:72` to `:98` |
| Batting controls | Space plays, Shift lofts, C blocks, R runs, X stops, WASD aims the shot | `pck:scripts/hud.gd:358`; `pck:scripts/main.gd:370` to `:382` |
| Swing of the bat | 0.22 s from Space to contact | `pck:scripts/batter.gd:14` |
| Timing text | PERFECT within 20 ms, good within 45 ms, else early or late with the ms | `pck:scripts/match.gd:518` to `:524` |
| Ball | radius 0.036 m, mass 0.16 kg, a RigidBody3D with its own integrator | `pck:scripts/ball.gd:2`, `:10`, `:11`, `:43` to `:44` |
| Forces in flight | gravity 9.81, drag (Cd 0.42, air 1.225 kg/m³), a side force while it swings, Magnus (spin cross velocity) | `pck:scripts/ball.gd:12` to `:18`, `:77` to `:85` |
| Swing ends | the side force stops at the first bounce | `pck:scripts/ball.gd:148` to `:150` |
| Spin | seam ball 1,100 rpm backspin; spinners spin mostly about the line of flight (axis (0.45, 0, 0.89) off-spin, (0.4, 0, -0.92) leg-spin), 1,450 to 1,850 rpm in a match | `pck:scripts/bowling.gd:29` to `:38`; `pck:scripts/match.gd:298` to `:320` |
| Turn | no scripted turn: the landing handler only records the pitch point; contact friction of the spinning body does it (ball friction 1.0, pitch friction 0.42) | `pck:scripts/match.gd:527` to `:533`; `pck:scripts/ball.gd:51`; `pck:scripts/ground.gd:144` |
| Wicket | three stumps (0.65 kg) and two bails (0.012 kg), each a RigidBody3D | `pck:scripts/wicket.gd:8`, `:9`, `:31` to `:57` |
| Wicket broken | a bail moves more than 0.03 m or turns about 20 degrees (axis dot below 0.94), or a stump leans about 10 degrees (dot below 0.985) | `pck:scripts/wicket.gd:124` to `:135` |
| Bowled | out when the struck wicket reports broken | `pck:scripts/match.gd:419` to `:420` |
| Stumps at the ball | a bowled wicket falls from the ball's own contact; an impulse is applied only when a fielder breaks it by hand | `pck:scripts/wicket.gd:110` to `:120` |
| Pitch | stumps 20.12 m apart (z = ±10.06), popping crease 1.22 m | `pck:scripts/geo.gd:7` to `:9` |
| Strip and wicket sizes | strip 3.05 m by 22.6 m; stumps 0.711 m tall, radius 0.018 m; wicket 0.2286 m wide | `pck:scripts/geo.gd:12` to `:17` |
| The step | each step adds the forces to the velocity, `v += a * dt`; drag is `K_DRAG * |v| * v`, so it grows with v² | `pck:scripts/ball.gd:80`, `:170` to `:174` |
| Tracker colours | the ball's path is drawn red, its projection pale | `pck:scripts/tracker_view.gd:7`, `:8` |
| Rope | an ellipse 62 m by 68 m from the middle (semi-axes) | `pck:scripts/geo.gd:20`, `:21`, `:34` to `:35` |
| Navmesh | baked at load: cell 0.3 m, agent radius 0.4 m, height 1.7 m | `pck:scripts/ground.gd:595` to `:621` |
| Fielder movement | every player walks to its target along a NavigationAgent3D path | `pck:scripts/cricketer.gd:71` to `:78`, `:126` to `:143` |
| Chase plan | the ball's path is predicted 6.5 s ahead in 0.05 s steps; for each fielder, the first point it can reach running 7 m/s after 0.3 s to react; the earliest gives chase, the next backs up | `pck:scripts/fielding.gd:16`, `:17`, `:123` to `:130`, `:166` to `:182` |
| Catch and dive | reach 0.95 m (keeper 1.25 m); dive for a catch within 2.3 m (keeper 2.7 m) | `pck:scripts/fielding.gd:240` to `:251` |
| Throw | 0.55 s pickup, 0.35 s wind-up, 27 m/s | `pck:scripts/fielding.gd:18` to `:20` |
| Auto replays | wickets, sixes and appeals replay by themselves | `pck:scripts/replay.gd:302` to `:309` |
| Replay record | last 12 s at 120 Hz | `pck:scripts/replay.gd:18` to `:20`; console "[replay] recording 13 players (533 bones) and 10 stumps/bails, last 12 s at 120 Hz" |
| Replay cameras | End-on, Stump cam (0.3x), Side-on, Ball cam, Wide, Ball tracker | `pck:scripts/replay.gd:361` to `:385` |
| Ball tracker | rows Pitching, Impact, Going on to, Delivery, Swing, Off the pitch; T opens it between balls | `pck:scripts/replay.gd:805` to `:844`; `pck:scripts/hud.gd:204` |
| Characters | KayKit Adventurers Character Pack 1.0 by Kay Lousberg, CC0 | `pck:art/kaykit/LICENSE.txt` |

## Live values (2026-12-10, headless Chrome, real key presses)

- Console 03:42:04: "[ground] navmesh baked in 61 ms: 134 polygons".
- Console 03:42:32: "[replay] recording 13 players (533 bones) and 10 stumps/bails, last 12 s at 120 Hz".
- Ball 0.1 of the full match, my inswinger: console "0.1 E. Castellane to L. Penhallow
  Inswinger 129 km/h pitched 3.8m . middled drive"; tracker (tr02c@2x.png): Pitching
  Outside off, Impact Bat, Going on to Hitting, Delivery Inswinger 129 km/h, Swing 1.9 deg in.
- Ball 0.4, my outswinger: console "0.4 E. Castellane to F. Adeyemi Outswinger 137 km/h
  pitched 6.2m 6 middled late cut (lofted)"; the auto replay is labelled "REPLAY · SIX ·
  F. Adeyemi · 68 m" (ball05.mp4).
- Ball 1.0, my off-spinner: console "1.0 D. Quarrie to L. Penhallow Off-spin 77 km/h pitched 3.9m";
  tracker (tr07c@2x.png): Delivery Off-spin 77 km/h, Swing 0.2 deg away, Off the pitch 5.4 deg in.
- Second match, chase, ball 0.4: console "0.4 Y. Ferreira to D. Quarrie Seam 127 km/h
  pitched 5.7m W no shot (bowled)"; its auto replay runs End-on, Stump cam, Ball tracker
  (bowled2-auto.mp4), tagged "REPLAY · BOWLED · D. Quarrie · middle stump". This is the open.
- Third match, chase, ball 0.1 (my bat): console "0.1 Y. Ferreira to T. Ashdown Seam
  134 km/h pitched 8.5m W edged (caught)"; feedback on screen "early +137 ms - edged";
  "OUT! T. Ashdown caught by L. Penhallow" (chaseA1.mp4).

## Clips and stills in the film

All from `assets/captures/`, recorded from the live game on 2026-12-10. Trims and held last
frames are the only edits (ffmpeg, re-encoded at 30 fps, no audio).

- `open.mp4` (F01): `bowled2-auto.mp4` from 5.2 s to 9.8 s, last frame held 2.4 s.
- `menu@2x.png` (F02): the live menu, cropped to its title, overs and modes.
- `bowl-aim-inswing@2x.png` (F04): my bowling view with the inswinger picked, ball 0.1.
- `bat.mp4` (F05): `chaseA1.mp4` from 0.6 s to 4.65 s, last frame held 3.3 s; `bat-freeze.png`
  is `chaseA1.mp4` at 4.65 s, the loupe of the verdict.
- `tr02c@2x.png` (F06): the tracker for ball 0.1.
- `replay.mp4` (F07): `ball05.mp4` from 8.2 s to 14.7 s, last frame held 0.2 s.
- `close.mp4` (F13): `bowled2-auto.mp4` from 6.25 s to 9.8 s, last frame held 9.6 s.
- `tr07c@2x.png` is the evidence for the off-spinner's turn drawn in F10.

## The narration, line by line

| Frame | Claim | Fact |
| --- | --- | --- |
| 01 | a ball hits the stumps; each stump and bail is its own rigid body | Wicket rows; live ball 0.4 of the second match |
| 02 | a limited-overs match you can bowl, bat or just watch | projects.json description; Modes row |
| 04 | steer the target spot, five deliveries, press Space | Bowling controls, Deliveries rows |
| 05 | press Space as the ball arrives; the game says how early or late | Batting controls, Timing text rows; live "early +137 ms" |
| 06 | the tracker shows where it pitched, where it was going, how far it swung | Ball tracker row; live tr02c |
| 07 | sixes and wickets replay on their own, from the last twelve seconds | Auto replays, Replay record rows |
| 09 | a rigid body, stepped 120 times a second through gravity, drag, swing and spin | Physics, Ball, Forces rows |
| 10 | swing bends it in the air until it pitches; then spin grips the pitch and it turns | Swing ends, Spin, Turn rows; live 1.9 deg swing, 5.4 deg off the pitch |
| 11 | stumps and bails are rigid bodies; a bail that shifts three centimetres breaks the wicket | Wicket, Wicket broken rows |
| 12 | fielders predict the ball's path; whoever can reach it first runs there across a navmesh | Chase plan, Fielder movement, Navmesh rows |
| 13 | the stumps at the start were knocked down by the ball itself | Stumps at the ball row; the open is a bowled wicket |

## On screen, beyond the narration

| Frame | Label | Fact |
| --- | --- | --- |
| 01 | SEAM 127 km/h, pitched 5.7 m from the stumps, bowled middle stump; Stump cam at 0.3x | live ball 0.4 of the second match ("pitched" is measured from the striker's stumps, `pck:scripts/match.gd:473`); Replay cameras row |
| 02 | three modes, 1 to 5 overs a side | Modes row |
| 04 | target spot steered with WASD; five deliveries on keys 1 to 5; Space bowls | Bowling controls, Deliveries rows |
| 05 | Space plays the shot; 0.22 s from Space to contact; early by 137 ms, edged (the game's "early +137 ms - edged", read out); PERFECT within 20 ms, good within 45 ms; seam 134 km/h, edged, caught | Batting controls, Swing of the bat, Timing text rows; live third match ball 0.1 |
| 06 | T opens it between balls; red the path, pale where it was going | Ball tracker, Tracker colours rows |
| 07 | a six, 68 m; wickets and appeals too; 12 seconds kept, 120 Hz, 13 players, 533 bones, 10 stumps and bails; Side-on, Ball cam | Auto replays, Replay record, Replay cameras rows; live ball 0.4 |
| 09 | r 0.036 m, 0.16 kg; one step = 1/120 s; v += a · dt; gravity 9.81 m/s²; drag grows with v², Cd 0.42; swing a side force until it pitches; spin ω, Magnus ω × v | Ball, Physics, The step, Forces in flight, Swing ends rows |
| 10 | inswinger 129 km/h, swing 1.9° in; off-spin 77 km/h, turns 5.4° in off the pitch; spin 1,450 to 1,850 rpm; strip to scale, stumps 20.12 m apart; pitch points 3.8 m and 3.9 m from the stumps | live balls 0.1 and 1.0; Spin, Turn, Pitch, Strip rows |
| 11 | 0.711 m; 3 stumps 0.65 kg, 2 bails 0.012 kg; moves 3 cm; broken when more than 3 cm, about 20°, about 10°; out, bowled | Strip and wicket sizes, Wicket, Wicket broken, Bowled rows |
| 12 | rope 62 m by 68 m; a point every 0.05 s, 6.5 s ahead; first who can reach it at 7 m/s after 0.3 s; next backs up; navmesh 134 polygons in 61 ms; reach 0.95 m, dive 2.3 m, throw 27 m/s | Rope, Chase plan, Navmesh, Catch and dive, Throw rows; live console |
| 13 | the character credit | projects.json; Characters row |

## Dropped or not claimed

- Shot outcomes (middled, edged, mistimed) come from a shot model, not from a bat collision
  (`pck:scripts/match.gd:480` to `:515`), so the film never says the bat is simulated.
- The fielders' dive and throw numbers are on the plate only as labels; no live dive or
  direct-hit throw was caught on camera, so the narration does not claim one on screen.
- Team strengths, the AI batting plan, LBW rules, extras and the scorecard maths: real but
  not needed.
- No maker credit: the game, its menu and its served files name no maker.
