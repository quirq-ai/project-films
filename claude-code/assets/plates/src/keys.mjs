// keys: WHY NOT A TOKEN (scene 09). Two ways up to one gate, Remote Control. Above, a
// long-lived token from `claude setup-token` (CLAUDE_CODE_OAUTH_TOKEN), inference-only, which
// Remote Control refuses (README.md:30-33; the docs: such a token "can't establish Remote
// Control sessions"). Below, in the accent, what the container does instead: it runs
// `claude auth login` (server.mjs:59), you sign in with your subscription in a browser, the
// code comes back to it (README.md:33), and it runs `claude remote-control` (server.mjs:94).
// The browser is a plain drawing with no logo and no one's page.
// Keyed groups: tk (the token row), rf (the refusal), si (the browser), lg (the sign-in link
// out), cd (the code back), go (the route through the gate), fs (its note), ok
// (remote-control).
//
//   node assets/plates/src/keys.mjs

import { W, H, line, circle, rect, path_, centreLine, hatch, register, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
const R1 = 240, R2 = 690, GX = 1265;
con.push(centreLine(60, R1, 1560, R1));
con.push(centreLine(60, R2, 1560, R2));
con.push(centreLine(GX, 142, GX, 830));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the gate: Remote Control
main.push(line(GX, 150, GX, R2 - 48));
main.push(line(GX, R2 + 48, GX, 810));
main.push(line(GX - 26, 150, GX + 26, 150));
main.push(line(GX - 26, 810, GX + 26, 810));
det.push(hatch(GX - 16, R1 - 44, 32, 88, 7, -45));
det.push(line(GX - 16, R1 - 44, GX - 16, R1 + 44));
det.push(line(GX + 16, R1 - 44, GX + 16, R1 + 44));
lbl.push(mono(GX, 124, "REMOTE CONTROL", { anchor: "middle", size: 21, ls: 5 }));

// ---------------------------------------------------------------- the container (row 2)
const C = { x: 90, y: 590, w: 250, h: 190 };
main.push(rect(C.x, C.y, C.w, C.h, 4));
main.push(line(C.x, C.y + 20, C.x + C.w, C.y + 20));
main.push(line(C.x, C.y + C.h - 20, C.x + C.w, C.y + C.h - 20));
for (let x = C.x + 24; x <= C.x + C.w - 24; x += 18) det.push(line(x, C.y + 28, x, C.y + C.h - 28));
lbl.push(mono(C.x + C.w / 2, 570, "THE CONTAINER", { anchor: "middle", size: 19, ls: 4 }));
lbl.push(mono(C.x + C.w / 2, 820, "claude auth login", { anchor: "middle", size: 20, ls: 0 }));

writePlate("keys", "Why not a token: a long-lived token is refused at Remote Control; the container runs a full sign-in instead and takes the code back", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
// row 1: the long-lived token
const tk = [
  circle(150, R1, 34),
  circle(150, R1, 11),
  path_(`M${P(184, R1)}L${P(330, R1)}M${P(296, R1)}L${P(296, R1 + 26)}M${P(316, R1)}L${P(316, R1 + 20)}`),
  mono(160, R1 + 72, "claude setup-token", { anchor: "middle", size: 20, ls: 0 }),
  path_(`M${P(350, R1)}L${P(392, R1)}` + arrowHead(392, R1, 0, 11)),
  rect(400, R1 - 30, 480, 60, 30),
  mono(640, R1 + 8, "CLAUDE_CODE_OAUTH_TOKEN", { anchor: "middle", size: 22, ls: 0 }),
  note(640, R1 + 72, "inference-only", { anchor: "middle", size: 26 }),
  path_(`M${P(888, R1)}L${P(GX - 24, R1)}` + arrowHead(GX - 24, R1, 0, 12)),
];
// the refusal
const rf = [
  path_(`M${P(GX + 34, R1 - 30)}L${P(GX + 82, R1 + 18)}M${P(GX + 82, R1 - 30)}L${P(GX + 34, R1 + 18)}`),
  mono(GX + 104, R1 + 2, "REFUSED", { size: 24, ls: 4, weight: 600 }),
];
// the browser where you sign in
const BW = { x: 520, y: 410, w: 360, h: 170 };
const si = [
  rect(BW.x, BW.y, BW.w, BW.h, 10),
  line(BW.x, BW.y + 38, BW.x + BW.w, BW.y + 38),
  circle(BW.x + 20, BW.y + 19, 4.5),
  circle(BW.x + 36, BW.y + 19, 4.5),
  circle(BW.x + 52, BW.y + 19, 4.5),
  rect(BW.x + 90, BW.y + 82, 180, 48, 24),
  mono(BW.x + 180, BW.y + 113, "SIGN IN", { anchor: "middle", size: 19, ls: 3 }),
  note(BW.x + BW.w / 2, BW.y - 20, "your Claude subscription", { anchor: "middle", size: 26 }),
];
const lg = [path_(`M${P(C.x + C.w + 6, C.y + 30)}Q${P(430, BW.y + 70)} ${P(BW.x - 10, BW.y + 70)}` + arrowHead(BW.x - 10, BW.y + 70, 0.05, 12))];
const cd = [
  path_(`M${P(BW.x + 120, BW.y + BW.h + 8)}Q${P(BW.x + 40, R2 - 48)} ${P(C.x + C.w + 10, R2 - 50)}` + arrowHead(C.x + C.w + 10, R2 - 50, Math.PI - 0.08, 12)),
  note(BW.x + 150, R2 - 36, "the code, back", { size: 26 }),
];
const go = [path_(`M${P(C.x + C.w + 6, R2 + 30)}L${P(GX + 26, R2 + 30)}` + arrowHead(GX + 26, R2 + 30, 0, 13))];
const fs = [note(800, R2 + 84, "a full sign-in", { anchor: "middle", size: 28 })];
const ok = [
  rect(GX + 38, R2 - 22, 252, 104, 12),
  mono(GX + 164, R2 + 20, "claude", { anchor: "middle", size: 20, ls: 0 }),
  mono(GX + 164, R2 + 50, "remote-control", { anchor: "middle", size: 20, ls: 0 }),
];

appendKeyed("keys", {
  tk: { w: 2.2, items: tk },
  rf: { w: 3.2, items: rf },
  si: { w: 2.2, items: si },
  lg: { w: 3.2, items: lg },
  cd: { w: 3.2, items: cd },
  go: { w: 3.6, items: go },
  fs: { w: 2, items: fs },
  ok: { w: 2.8, items: ok },
});
