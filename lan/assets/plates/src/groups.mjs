// groups: ONE GROUP PER NETWORK. The policy lan-server writes into Headscale
// (server/headscale.go:124-148): design-team is group:68sd6m, alice and bob inside it may
// reach each other; carol, in another network (the project's e2e test), sees no one in it.
// Drawn in the right part of the sheet: the scene sets the real policy beside it on the left.
// Keyed: the group's wall on "group", the members on "Members", the link (the accent) on
// "each", carol's refused attempt on "else".
//
//   node assets/plates/src/groups.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, register, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { laptop } from "./glyphs.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
con.push(line(620, 812, 1540, 812));
con.push(ticks(620, 812, 1540, 812, 46, 6, 5, 1));
con.push(centreLine(1255, 180, 1255, 655));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- two networks
// design-team: the room, drawn faint until its wall is named
det.push(rect(634, 214, 562, 412, 18));
// other-team: carol's room
main.push(rect(1300, 300, 240, 300, 22));
det.push(rect(1312, 312, 216, 276, 14));
{
  const a = laptop(670, 300, 150), b = laptop(1020, 300, 150), c = laptop(1345, 372, 150);
  main.push(...a.main, ...b.main, ...c.main);
  det.push(...a.det, ...b.det, ...c.det);
}
lbl.push(mono(1420, 286, "other-team", { anchor: "middle", size: 18, ls: 1 }));
lbl.push(mono(1420, 540, "carol", { anchor: "middle", size: 20, ls: 1 }));
lbl.push(mono(1420, 566, "100.64.0.3", { anchor: "middle", size: 16, ls: 0.5 }));
lbl.push(mono(1080, 850, "ONE HEADSCALE · TWO NETWORKS", { anchor: "middle", size: 18, ls: 3 }));

writePlate("groups", "One group per network", { con, main, det, acc, lbl });

const groups = {};
// group: design-team's wall and its name in the policy
groups.group = {
  w: 2.6,
  items: [
    rect(620, 200, 590, 440, 26),
    mono(640, 186, "group:68sd6m", { size: 21, ls: 1 }),
    mono(1190, 186, "design-team", { anchor: "end", size: 18, ls: 1 }),
  ],
};
// members: the two Headscale users in the group
groups.members = {
  w: 2.2,
  items: [
    mono(745, 452, "alice-68sd6m@", { anchor: "middle", size: 17, ls: 0 }),
    mono(745, 478, "100.64.0.1", { anchor: "middle", size: 16, ls: 0.5 }),
    mono(1095, 452, "bob-68sd6m@", { anchor: "middle", size: 17, ls: 0 }),
    mono(1095, 478, "100.64.0.2", { anchor: "middle", size: 16, ls: 0.5 }),
    line(700, 540, 1140, 540),
    note(920, 584, "rewritten on every join and every kick", { anchor: "middle", size: 22 }),
  ],
};
// each other (accent): accept, group to group
groups.link = {
  w: 3.2,
  items: [
    path_(`M${P(838, 336)}L${P(1000, 336)}` + arrowHead(1000, 336, 0, 12)),
    path_(`M${P(1000, 356)}L${P(838, 356)}` + arrowHead(838, 356, Math.PI, 12)),
    mono(919, 318, "ACCEPT", { anchor: "middle", size: 17, ls: 3 }),
    mono(919, 386, "any port", { anchor: "middle", size: 16, ls: 0.5 }),
  ],
};
// else: carol, outside the group, reaches no one in it
groups.no = {
  w: 2.4,
  items: [
    path_(`M${P(1332, 440)}L${P(1224, 440)}` + arrowHead(1224, 440, Math.PI, 12)),
    path_(`M${P(1243, 422)}L${P(1267, 458)}M${P(1267, 422)}L${P(1243, 458)}`),
    note(1255, 690, "carol asks for alice/web:", { anchor: "middle", size: 22 }),
    mono(1255, 724, 'no peer "alice" in this network', { anchor: "middle", size: 17, ls: 0 }),
    mono(1255, 756, "THE PROJECT'S E2E TEST", { anchor: "middle", size: 14, ls: 3 }),
  ],
};
appendKeyed("groups", groups);
