// sync: IN SYNC. Every client following a project (README:1363-1372: watch_project, refs are
// rows, no polling) and what autosync does with a push (README:468-473: commit, rebase onto
// each push the moment the hub reports it, push; default every 3 s). The hub and four
// machines engrave first; then, keyed on the words: the subscriptions (K-1, "following"),
// one machine's push (K-2, "push"), the commit heard by all the others at once (K-3, the
// accent, "commits"), the autosync loop (K-4, "autosync") and the rebase (K-5, "rebases").
//
//   node assets/plates/src/sync.mjs

import { W, H, line, rect, circle, path_, centreLine, ticks, writing, register, mono, note, writePlate, P, arrow, arrowHead, hatch } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const HUB = { cx: 800, top: 112, rx: 210, ry: 36, bot: 300 };
const MY = 600; // machines' top edge
const MX = [230, 610, 990, 1370];

// ---------------------------------------------------------------- construction
con.push(line(110, 800, 1490, 800));
con.push(ticks(110, 800, 1490, 800, 46, 5, 5, 1));
con.push(centreLine(HUB.cx, 50, HUB.cx, 560));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the hub
{
  const { cx, top, rx, ry, bot } = HUB;
  let back = "", front = "", base = "";
  for (let i = 0; i <= 30; i++) {
    const a = Math.PI + (i / 30) * Math.PI, b = (i / 30) * Math.PI;
    back += `${i ? "L" : "M"}${P(cx + rx * Math.cos(a), top + ry * Math.sin(a))}`;
    front += `${i ? "L" : "M"}${P(cx + rx * Math.cos(b), top + ry * Math.sin(b))}`;
    base += `${i ? "L" : "M"}${P(cx + rx * Math.cos(b), bot + ry * Math.sin(b))}`;
  }
  main.push(path_(back), path_(front), line(cx - rx, top, cx - rx, bot), line(cx + rx, top, cx + rx, bot), path_(base));
  det.push(hatch(cx + rx - 24, top + 46, 20, bot - top - 46, 6, -60));
  lbl.push(mono(cx, top + 7, "THE HUB", { anchor: "middle", size: 20, ls: 4 }));
}

// ---------------------------------------------------------------- four machines
const laptop = (x) => {
  main.push(rect(x - 92, MY, 184, 118, 9));
  main.push(path_(`M${P(x - 116, MY + 136)}L${P(x + 116, MY + 136)}L${P(x + 98, MY + 118)}L${P(x - 98, MY + 118)}Z`));
  det.push(writing(x - 70, MY + 34, 140, 3, 22, x));
};
const sandbox = (x) => {
  // a container: a box with its lid and slats
  main.push(rect(x - 100, MY + 6, 200, 128, 6));
  main.push(line(x - 100, MY + 34, x + 100, MY + 34));
  for (const dx of [-60, -20, 20, 60]) det.push(line(x + dx, MY + 46, x + dx, MY + 122));
};
const agent = (x) => {
  // a terminal with a prompt and a cursor
  main.push(rect(x - 96, MY, 192, 136, 9));
  main.push(line(x - 96, MY + 26, x + 96, MY + 26));
  for (const dx of [-80, -66, -52]) det.push(circle(x + dx, MY + 13, 3.6));
  det.push(path_(`M${P(x - 70, MY + 58)}L${P(x - 54, MY + 72)}L${P(x - 70, MY + 86)}`));
  det.push(rect(x - 42, MY + 78, 14, 12, 1));
  det.push(writing(x - 70, MY + 112, 120, 1, 0, 7));
};
laptop(MX[0]);
laptop(MX[1]);
sandbox(MX[2]);
agent(MX[3]);
for (const [i, s] of ["A LAPTOP", "ANOTHER LAPTOP", "A SANDBOX", "AN AGENT"].entries()) lbl.push(mono(MX[i], MY + 180, s, { anchor: "middle", size: 19, ls: 3 }));

writePlate("sync", "Every machine following a project hears a push as it commits; autosync rebases onto it", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const dashed = (x1, y1, x2, y2, on = 12, off = 9) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  let d = "";
  for (let t = 0; t < L; t += on + off) d += `M${P(x1 + ux * t, y1 + uy * t)}L${P(x1 + ux * Math.min(L, t + on), y1 + uy * Math.min(L, t + on))}`;
  return path_(d);
};
const hubFoot = (i) => [HUB.cx - 150 + i * 100, HUB.bot + HUB.ry + 6];
const groups = {};
// K-1: each machine follows the project (a subscription line up to the hub)
groups[1] = {
  w: 1.8,
  items: [
    ...MX.map((x, i) => dashed(x, MY - 12, ...hubFoot(i))),
    mono(HUB.cx, 556, "FOLLOWING THE PROJECT", { anchor: "middle", size: 18, ls: 2 }),
  ],
};
// K-2: the first laptop pushes
{
  const [hx, hy] = hubFoot(0);
  const a = Math.atan2(hy - (MY - 12), hx - MX[0]);
  groups[2] = {
    w: 2.6,
    items: [
      path_(`M${P(MX[0] + 26, MY - 18)}L${P(hx + 22, hy + 12)}` + arrowHead(hx + 22, hy + 12, a, 13)),
      mono(470, 520, "A PUSH", { size: 19, ls: 3 }),
    ],
  };
}
// K-3 (accent): the push commits; the other three hear it at once
{
  const items = [circle(HUB.cx, 220, 30), path_(`M${P(HUB.cx - 14, 221)}L${P(HUB.cx - 3, 233)}L${P(HUB.cx + 16, 207)}`)];
  for (let i = 1; i < 4; i++) {
    const [hx, hy] = hubFoot(i);
    const sx = hx + (i === 1 ? -26 : 26), tx = MX[i] + (i === 1 ? -26 : 26), ty = MY - 22;
    items.push(path_(`M${P(sx, hy + 2)}L${P(tx, ty)}` + arrowHead(tx, ty, Math.atan2(ty - hy, tx - sx), 13)));
  }
  items.push(mono(HUB.cx + 250, 232, "HEARD AS IT COMMITS · NO POLLING", { size: 18, ls: 2 }));
  groups[3] = { w: 3.2, items };
}
// K-4: autosync on the agent: commit, rebase, push, every 3 s
{
  const R = 66, ox = 1470, oy = 452;
  const arcPath = (a0, a1) => {
    let d = "";
    for (let i = 0; i <= 12; i++) {
      const a = a0 + ((a1 - a0) * i) / 12;
      d += `${i ? "L" : "M"}${P(ox + R * Math.cos(a), oy + R * Math.sin(a))}`;
    }
    return path_(d + arrowHead(ox + R * Math.cos(a1), oy + R * Math.sin(a1), Math.atan2(Math.cos(a1), -Math.sin(a1)), 10));
  };
  groups[4] = {
    w: 2.2,
    items: [
      arcPath(-Math.PI / 2 + 0.3, Math.PI / 6 - 0.3),
      arcPath(Math.PI / 6 + 0.3, (5 * Math.PI) / 6 - 0.3),
      arcPath((5 * Math.PI) / 6 + 0.3, (3 * Math.PI) / 2 - 0.3),
      mono(ox, oy - 2, "AUTOSYNC", { anchor: "middle", size: 15, ls: 2, weight: 600 }),
      mono(ox, oy + 20, "EVERY 3 S", { anchor: "middle", size: 14, ls: 1 }),
      mono(ox, oy - R - 14, "COMMIT", { anchor: "middle", size: 16, ls: 2 }),
      mono(ox + 56, oy + R + 24, "PUSH", { anchor: "middle", size: 16, ls: 2 }),
      mono(ox - 62, oy + R + 24, "REBASE", { anchor: "middle", size: 16, ls: 2 }),
    ],
  };
}
// K-5: the rebase, beside the hub: its own commit replayed on top of the push it heard
{
  const y0 = 196, xs = [120, 210, 300];
  const items = [];
  for (let i = 0; i < xs.length; i++) {
    items.push(circle(xs[i], y0, 13));
    if (i) items.push(line(xs[i - 1] + 13, y0, xs[i] - 13, y0));
  }
  items.push(line(313, y0, 377, y0), circle(390, y0, 13)); // the push it heard
  items.push(circle(300, y0 + 82, 13)); // its own commit, on the old base
  items.push(line(xs[1] + 9, y0 + 9, 289, y0 + 74));
  items.push(path_(`M${P(316, y0 + 76)}Q${P(420, y0 + 74)} ${P(468, y0 + 16)}` + arrowHead(468, y0 + 16, Math.atan2(-58, 48), 11)));
  items.push(line(403, y0, 467, y0), circle(480, y0, 13));
  items.push(note(120, y0 + 140, "its work, replayed on the new push", { size: 24 }));
  groups[5] = { w: 2.2, items };
}
appendKeyed("sync", groups);
