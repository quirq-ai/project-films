// checks: THREE CHECKS. Where lan checks identity (FACTS.md): lan-server asks Clerk who the
// caller is before any change (server/auth.go:36-86, server/main.go:290-299: no token, 401);
// Headscale's policy keeps each network to its own group (server/headscale.go:124-148); and
// each peer asks WhoIs on every inbound connection (cli/up.go:154-173: 403 forbidden, or the
// connection closed). Three gates engrave first; each one's words are a keyed group the scene
// shows on its word: "server", "policy", "peer" (the accent).
//
//   node assets/plates/src/checks.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, register, mono, note, writePlate, P, hatch } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { gate, padlock } from "./glyphs.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const GX = [300, 800, 1300], BASE = 600;

// ---------------------------------------------------------------- construction
// (no centre lines: they would run through the doors' writing)
con.push(line(90, 862, 1510, 862));
con.push(ticks(90, 862, 1510, 862, 71, 6, 5, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the ground and three gates
main.push(line(90, BASE, 1510, BASE));
det.push(hatch(90, BASE + 2, 1420, 22, 10, -45));
for (const x of GX) {
  const g = gate(x, BASE, 210, 290, { bare: true });
  main.push(...g.main);
  det.push(...g.det);
}
lbl.push(mono(GX[0], 248, "LAN-SERVER", { anchor: "middle", size: 22, ls: 4 }));
lbl.push(mono(GX[1], 248, "HEADSCALE", { anchor: "middle", size: 22, ls: 4 }));
lbl.push(mono(GX[2], 248, "EACH PEER", { anchor: "middle", size: 22, ls: 4 }));

writePlate("checks", "Three checks", { con, main, det, acc, lbl });

const groups = {};
const words = (i, n, what, rule, no, src) => {
  const x = GX[i];
  return [
    circle(x, 186, 20),
    mono(x, 193, String(n), { anchor: "middle", size: 19, ls: 0, weight: 600 }),
    mono(x, 660, what, { anchor: "middle", size: 20, ls: 0.5 }),
    note(x, 694, rule, { anchor: "middle", size: 23 }),
    mono(x, 744, no, { anchor: "middle", size: 18, ls: 0.5 }),
    mono(x, 826, src, { anchor: "middle", size: 15, ls: 1 }),
  ];
};
// what each door keeps: the four calls that change something, the group, the shared ports
const inside = (i, rows, y0 = 372, gap = 32, size = 17) => rows.map((r, j) => mono(GX[i], y0 + j * gap, r, { anchor: "middle", size, ls: 0 }));
groups.server = { w: 2.4, items: [...words(0, 1, "a Clerk token", "before any change", "no token: 401", "server/auth.go"), ...inside(0, ["create", "invite", "join", "kick"], 386, 40)] };
groups.policy = { w: 2.4, items: [...words(1, 2, "one group per network", "the policy", "other networks: unseen", "server/headscale.go"), ...inside(1, ["group:68sd6m", "alice-68sd6m@", "bob-68sd6m@"], 400, 44, 15)] };
{
  const lock = padlock(GX[2], 384, 34);
  groups.peer = {
    w: 3.0,
    items: [...words(2, 3, "WhoIs, every connection", "a member of this network?", "if not: 403, or closed", "cli/up.go"), ...lock.main, ...lock.det, ...inside(2, [":7000", ":7001", ":7002"], 468, 36)],
  };
}
appendKeyed("checks", groups);
