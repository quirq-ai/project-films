// ledgers: ONE LEDGER PER WORKSPACE. The sandbox's two workspaces (network.json:46-57) as rows
// and its three companies as columns, each column one company's peer. Commons is on all three
// peers: a full copy each, 11 blocks with the same newest hash (docs/screens/network.png).
// Deal room is on Aster's and Birch's peers only; Cedar's peer holds nothing of it, "not even
// that the channel exists" (README.md:96). The frame engraves first; the commons copies (K-com,
// the accent), the deal room copies (K-deal), Cedar's empty slot (K-off) and its NOTHING
// (K-none) are keyed groups the scene draws on the words.
//
//   node assets/plates/src/ledgers.mjs

import { W, H, line, circle, rect, path_, hatch, centreLine, register, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const COLS = [
  { cx: 640, name: "ASTER LABS", id: "aster" },
  { cx: 1010, name: "BIRCH & CO", id: "birch" },
  { cx: 1380, name: "CEDAR WORKS", id: "cedar" },
];
const X0 = 80, X1 = 1560;
const ROW = { head: [108, 262], com: [262, 492], deal: [492, 722] };

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
for (const y of [262, 492, 722]) con.push(line(X0, y, X1, y));
for (const { cx } of COLS) con.push(centreLine(cx, 100, cx, 112), line(cx - 8, 492, cx + 8, 492), line(cx - 8, 722, cx + 8, 722));
for (const x of [455, 825, 1195]) con.push(line(x, 120, x, 722));

// ---------------------------------------------------------------- the three peers (column heads)
for (const { cx, name, id } of COLS) {
  main.push(rect(cx - 52, 112, 104, 70, 9));
  for (const dx of [-38, -27, -16]) det.push(circle(cx + dx, 124, 3));
  for (let i = 0; i < 3; i++) det.push(line(cx - 38, 142 + i * 12, cx + 38, 142 + i * 12));
  det.push(hatch(cx + 26, 116, 22, 20, 5, -45));
  lbl.push(mono(cx, 218, name, { anchor: "middle", size: 22, ls: 4, weight: 500 }));
  lbl.push(mono(cx, 243, `peer0.${id}.chat.test`, { anchor: "middle", size: 15, ls: 0.5 }));
}
lbl.push(mono(X0, 160, "EACH COMPANY'S", { size: 16, ls: 3 }));
lbl.push(mono(X0, 184, "OWN PEER", { size: 16, ls: 3 }));
det.push(path_(`M${P(X0, 200)}L${P(420, 200)}`));
det.push(path_(`M${P(380, 200)}L${P(560, 150)}`));

// ---------------------------------------------------------------- the two workspaces (row heads)
const rowHead = (y, word, chan, who) => {
  lbl.push(mono(X0, y, word, { size: 26, ls: 4, weight: 600 }));
  lbl.push(note(X0, y + 36, who, { size: 23 }));
  lbl.push(mono(X0, y + 68, `channel ${chan}`, { size: 15, ls: 1 }));
  main.push(rect(X0 - 18, y - 34, 6, 118, 2));
};
rowHead(352, "COMMONS", "commons", "all three companies");
rowHead(582, "DEAL ROOM", "dealroom", "Aster Labs and Birch & Co");

// ---------------------------------------------------------------- the cells
// A ledger copy: n blocks, each linked to the one before. Commons has 11 (0 to 10).
const chain = (cx, y, n, faded = 0) => {
  const step = 28, w = 21, x0 = cx - ((n - 1) * step + w) / 2, out = [];
  for (let i = 0; i < n; i++) {
    const x = x0 + i * step;
    out.push(i >= n - faded ? path_(`M${P(x, y)}L${P(x + 6, y)}M${P(x + 15, y)}L${P(x + w, y)}M${P(x, y + w)}L${P(x + 6, y + w)}M${P(x + 15, y + w)}L${P(x + w, y + w)}`) : rect(x, y, w, w, 2.5));
    if (i) out.push(line(x - step + w, y + w / 2, x, y + w / 2));
  }
  return { out, x0, x1: x0 + (n - 1) * step + w };
};
const K = { com: [], deal: [], off: [], none: [] };
for (const { cx } of COLS) {
  const c = chain(cx, 338, 11);
  K.com.push(...c.out);
  K.com.push(mono(c.x0 + 10, 386, "0", { anchor: "middle", size: 14, ls: 0 }));
  K.com.push(mono(c.x1 - 10, 386, "10", { anchor: "middle", size: 14, ls: 0 }));
  K.com.push(mono(cx, 426, "11 blocks · newest c15c81…a9b2", { anchor: "middle", size: 15, ls: 0.3 }));
  K.com.push(note(cx, 462, "a full copy", { anchor: "middle", size: 22 }));
}
for (const { cx } of COLS.slice(0, 2)) {
  const c = chain(cx, 568, 7, 2);
  K.deal.push(...c.out);
  K.deal.push(note(cx, 640, "a full copy", { anchor: "middle", size: 22 }));
}
{
  const cx = COLS[2].cx;
  let d = "";
  const x0 = cx - 150, x1 = cx + 150, y0 = 548, y1 = 612;
  for (let x = x0; x < x1; x += 14) d += `M${P(x, y0)}L${P(Math.min(x1, x + 7), y0)}M${P(x, y1)}L${P(Math.min(x1, x + 7), y1)}`;
  for (let y = y0; y < y1; y += 14) d += `M${P(x0, y)}L${P(x0, Math.min(y1, y + 7))}M${P(x1, y)}L${P(x1, Math.min(y1, y + 7))}`;
  K.off.push(path_(d));
  K.none.push(mono(cx, 590, "NOTHING", { anchor: "middle", size: 24, ls: 6, weight: 600 }));
  K.none.push(note(cx, 650, "not even that it exists", { anchor: "middle", size: 22 }));
}

// ---------------------------------------------------------------- how the copies stay equal
lbl.push(note(X0, 790, "No peer copies another's database. Each gets the blocks from the orderers,", { size: 24 }));
lbl.push(note(X0, 824, "checks every transaction itself, and equal hashes show the same result.", { size: 24 }));
det.push(path_(`M${P(X0, 752)}L${P(X1, 752)}`));
lbl.push(mono(X1, 742, "NETWORK TAB, THE SANDBOX", { anchor: "end", size: 13, ls: 2 }));

writePlate("ledgers", "One ledger per workspace: Commons on all three peers, Deal room on two", { con, main, det, acc, lbl });
appendKeyed("ledgers", {
  com: { w: 2.6, items: K.com },
  deal: { w: 2.4, items: K.deal },
  off: { w: 2.2, items: K.off },
  none: { w: 2.4, items: K.none },
});
