// agent: MAKING AN AGENT. What `hub agent create euler` does (cli/src/cli.ts:932-968 and
// module/src/index.ts:1018-1040): the owner's CLI mints a fresh identity (cli.ts:937-941), the
// hub writes the agent row (public), keeps its token in agent_secret (private, index.ts:203-204;
// read back only by owners, index.ts:1069-1075) and adds it to the team as a member
// (index.ts:1035), never an owner (index.ts:658). The terminal, the hub with three empty
// ledgers and the team (ada, bo) engrave first; then, keyed on the words: the identity (K-1,
// "mints"), the token locked away (K-2, "token"), the owners-only way back (K-3, "owners"),
// euler on the team (K-5, the accent, "member") and the role it can never have (K-4, "never").
//
//   node assets/plates/src/agent.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, register, mono, note, writePlate, P, arrowHead, hatch, curveArrow } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// a drum (the hub): back and front of the top ellipse, the sides, the front of the base
function drum(cx, top, rx, ry, bot) {
  let back = "", front = "", base = "";
  for (let i = 0; i <= 36; i++) {
    const a = Math.PI + (i / 36) * Math.PI, b = (i / 36) * Math.PI;
    back += `${i ? "L" : "M"}${P(cx + rx * Math.cos(a), top + ry * Math.sin(a))}`;
    front += `${i ? "L" : "M"}${P(cx + rx * Math.cos(b), top + ry * Math.sin(b))}`;
    base += `${i ? "L" : "M"}${P(cx + rx * Math.cos(b), bot + ry * Math.sin(b))}`;
  }
  return [path_(back), path_(front), line(cx - rx, top, cx - rx, bot), line(cx + rx, top, cx + rx, bot), path_(base)];
}
const padlock = (x, y, s = 1) =>
  path_(`M${P(x - 9 * s, y)}L${P(x + 9 * s, y)}L${P(x + 9 * s, y + 15 * s)}L${P(x - 9 * s, y + 15 * s)}Z` + `M${P(x - 5.5 * s, y)}L${P(x - 5.5 * s, y - 5 * s)}Q${P(x - 5.5 * s, y - 11 * s)} ${P(x, y - 11 * s)}Q${P(x + 5.5 * s, y - 11 * s)} ${P(x + 5.5 * s, y - 5 * s)}L${P(x + 5.5 * s, y)}`);

// ---------------------------------------------------------------- construction
con.push(centreLine(800, 110, 800, 790));
con.push(line(110, 800, 1490, 800));
con.push(ticks(110, 800, 1490, 800, 46, 5, 5, 1));
con.push(centreLine(110, 400, 1490, 400, [10, 8]));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the owner's terminal
const TX = 110, TY = 330, TW = 300, TH = 140;
main.push(rect(TX, TY, TW, TH, 10));
det.push(line(TX, TY + 26, TX + TW, TY + 26));
for (const dx of [16, 30, 44]) det.push(circle(TX + dx, TY + 13, 4));
lbl.push(mono(TX + TW / 2, TY - 18, "ADA · OWNER", { anchor: "middle", size: 19, ls: 4 }));
lbl.push(mono(TX + 18, TY + 66, "$ hub agent create euler", { size: 16, ls: 0 }));
lbl.push(mono(TX + 18, TY + 96, '  -d "answers questions"', { size: 16, ls: 0 }));

// ---------------------------------------------------------------- the hub and its three ledgers
const HX = 800, HT = 330, HRX = 250, HRY = 40, HB = 712;
main.push(...drum(HX, HT, HRX, HRY, HB));
det.push(hatch(HX + HRX - 26, HT + 60, 22, HB - HT - 60, 7, -60));
lbl.push(mono(HX, HT + 7, "THE HUB", { anchor: "middle", size: 20, ls: 4 }));
const LX = 585, LW = 430, LH = 74;
const LEDGERS = [
  ["agent", "PUBLIC", 404],
  ["agent_secret", "PRIVATE", 500],
  ["member", "PUBLIC", 596],
];
for (const [name, vis, y] of LEDGERS) {
  main.push(rect(LX, y, LW, LH, 8));
  det.push(line(LX, y + 30, LX + LW, y + 30));
  lbl.push(mono(LX + 14, y + 22, name, { size: 17, ls: 0.5, weight: 600 }));
  lbl.push(mono(LX + LW - 14, y + 22, vis, { anchor: "end", size: 15, ls: 3 }));
}
// the member ledger already holds the people
lbl.push(mono(LX + 14, 596 + 56, "ada owner · bo member", { size: 16, ls: 0 }));

// ---------------------------------------------------------------- the team
const RX = 1165, RW = 325;
lbl.push(mono(RX + RW / 2, 352, "THE TEAM", { anchor: "middle", size: 19, ls: 4 }));
main.push(line(RX, 368, RX + RW, 368));
const row = (y, who, role) => {
  const out = [circle(RX + 20, y - 6, 15)];
  const t = [mono(RX + 46, y, who, { size: 21, ls: 0 }), mono(RX + RW, y, role, { anchor: "end", size: 15, ls: 3 })];
  return [out, t];
};
for (const [y, who, role] of [[414, "ada", "OWNER"], [470, "bo", "MEMBER"]]) {
  const [s, t] = row(y, who, role);
  main.push(...s);
  lbl.push(...t);
}

writePlate("agent", "Making an agent: a fresh identity, its token kept for owners, a member of the team", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
const groups = {};
// K-1 · mints: the CLI makes a fresh identity (and its token); the agent row is written
{
  const cx = 800, cy = 196, r = 56;
  let tk = "";
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2, r1 = r + 6, r2 = r + (i % 5 === 0 ? 16 : 11);
    tk += `M${P(cx + r1 * Math.cos(a), cy + r1 * Math.sin(a))}L${P(cx + r2 * Math.cos(a), cy + r2 * Math.sin(a))}`;
  }
  groups[1] = {
    w: 2.4,
    items: [
      curveArrow(TX + TW - 30, TY - 4, 560, 190, cx - r - 22, cy, 13),
      circle(cx, cy, r),
      circle(cx, cy, r - 16),
      path_(tk),
      // the token: a tag hanging from the identity
      path_(`M${P(cx + r - 6, cy + 34)}L${P(cx + r + 30, cy + 70)}`),
      path_(`M${P(cx + r + 22, cy + 62)}L${P(cx + r + 112, cy + 62)}L${P(cx + r + 112, cy + 94)}L${P(cx + r + 22, cy + 94)}Z`),
      circle(cx + r + 34, cy + 78, 4.5),
      mono(cx + r + 76, cy + 84, "TOKEN", { anchor: "middle", size: 15, ls: 2 }),
      mono(cx + r + 38, cy - 14, "A FRESH IDENTITY", { size: 19, ls: 3 }),
      note(cx + r + 38, cy + 16, "made by the owner's CLI", { size: 22 }),
      mono(LX + 14, 404 + 56, "euler · answers questions", { size: 16, ls: 0 }),
    ],
  };
}
// K-2 · token: into agent_secret, locked
{
  const sx = 800 + 56 + 112, sy = 196 + 78;
  groups[2] = {
    w: 2.4,
    items: [
      path_(`M${P(sx, sy)}L${P(1080, sy)}L${P(1080, 537)}L${P(LX + LW + 8, 537)}` + arrowHead(LX + LW + 8, 537, Math.PI, 12)),
      padlock(LX + LW - 140, 516, 1),
      mono(LX + 14, 500 + 56, "euler · its token", { size: 16, ls: 0 }),
    ],
  };
}
// K-3 · owners: the only way back out (hub agent token euler)
{
  groups[3] = {
    w: 2,
    items: [
      path_(`M${P(LX - 6, 548)}L${P(TX + TW / 2, 548)}L${P(TX + TW / 2, TY + TH + 8)}` + arrowHead(TX + TW / 2, TY + TH + 8, -Math.PI / 2, 12)),
      mono(TX + 14, 590, "hub agent token euler", { size: 16, ls: 0 }),
      note(TX + 14, 622, "owners only", { size: 22 }),
    ],
  };
}
// K-5 · member (the accent): euler joins the team
{
  const y = 526;
  groups[5] = {
    w: 3.2,
    items: [
      path_(`M${P(LX + LW + 8, 648)}L${P(1120, 648)}L${P(1120, y - 6)}L${P(RX - 8, y - 6)}` + arrowHead(RX - 8, y - 6, 0, 12)),
      circle(RX + 20, y - 6, 15),
      mono(RX + 46, y, "euler", { size: 21, ls: 0 }),
      mono(RX + RW, y, "MEMBER", { anchor: "end", size: 15, ls: 3 }),
      mono(LX + 226, 596 + 56, "· euler member", { size: 16, ls: 0 }),
    ],
  };
}
// K-4 · never an owner
{
  const y = 572;
  groups[4] = {
    w: 2.4,
    items: [
      mono(RX + RW, y, "OWNER", { anchor: "end", size: 15, ls: 3 }),
      path_(`M${P(RX + RW - 78, y - 5)}L${P(RX + RW + 6, y - 5)}`),
      note(RX + 46, y + 40, "agents are members,", { size: 22 }),
      note(RX + 46, y + 68, "not owners", { size: 22 }),
    ],
  };
}
appendKeyed("agent", groups);
