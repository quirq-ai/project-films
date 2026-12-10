// chain: THE CHAIN. Commons blocks 7 to 10 with their real hashes and previous hashes, as the
// app's Blocks tab showed them (docs/screens/chat.png): each block names the hash of the one
// before it (README.md:62). Under them, what a block's hash is made of (server/decode.ts:91-98).
// The cards engrave first; the links (previous = the block before's hash) are the accent, drawn
// on "names". K-alt alters block 8's data; K-brk strikes every hash after it, block by block,
// and breaks the links: the same thing the app's Blocks tab says in words.
//
//   node assets/plates/src/chain.mjs

import { W, H, line, circle, rect, path_, hatch, writing, register, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const BLOCKS = [
  { n: 7, hash: "13ccb059…927353", prev: null, tx: 8 },
  { n: 8, hash: "14b780f6…8a7f5b", prev: "13ccb059…927353", tx: 6 },
  { n: 9, hash: "268083d7…57e95c", prev: "14b780f6…8a7f5b", tx: 3 },
  { n: 10, hash: "c15c819b…63a9b2", prev: "268083d7…57e95c", tx: 1 },
];
const CW = 320, GAP = 66, X0 = 74, TOP = 196, BOT = 520;
const xOf = (i) => X0 + i * (CW + GAP);
const HY = 318, PY = 486; // baselines of the hash and previous values

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(line(40, TOP - 15, W - 40, TOP - 15));
for (let i = 0; i < 4; i++) con.push(line(xOf(i), TOP - 22, xOf(i), TOP - 8), line(xOf(i) + CW, TOP - 22, xOf(i) + CW, TOP - 8));
lbl.push(mono(X0, 150, "COMMONS · THE NEWEST FOUR OF 11 BLOCKS", { size: 17, ls: 3 }));
lbl.push(mono(xOf(3) + CW, 150, "BLOCKS TAB, THE SANDBOX", { anchor: "end", size: 13, ls: 2 }));

// ---------------------------------------------------------------- the four blocks
BLOCKS.forEach((b, i) => {
  const x = xOf(i);
  main.push(rect(x, TOP, CW, BOT - TOP, 12));
  main.push(line(x, 260, x + CW, 260), line(x, 432, x + CW, 432));
  lbl.push(mono(x + 24, 241, `BLOCK ${b.n}`, { size: 25, ls: 3, weight: 600 }));
  lbl.push(mono(x + 24, HY - 26, "hash", { size: 15, ls: 1 }));
  lbl.push(mono(x + 24, HY, b.hash, { size: 21, ls: 0 }));
  det.push(writing(x + 24, 360, 250, Math.min(3, b.tx), 18, b.n));
  lbl.push(mono(x + CW - 24, 414, `${b.tx} transaction${b.tx > 1 ? "s" : ""}`, { anchor: "end", size: 14, ls: 0.5 }));
  lbl.push(mono(x + 24, PY - 26, "previous", { size: 15, ls: 1 }));
  if (b.prev) lbl.push(mono(x + 24, PY, b.prev, { size: 21, ls: 0 }));
  else lbl.push(mono(x + 24, PY, "block 6's hash", { size: 17, ls: 0 }));
});
// block 6, off the left edge
det.push(path_(`M${P(X0 - 34, TOP + 40)}L${P(X0 - 34, BOT - 40)}`));

// ---------------------------------------------------------------- the links (the accent)
for (let i = 1; i < 4; i++) {
  const a = xOf(i - 1), b = xOf(i);
  // under the earlier block's hash, through the gap, under this block's previous
  acc.push(path_(`M${P(a + 24, HY + 10)}L${P(a + CW - 12, HY + 10)}`));
  acc.push(path_(`M${P(a + CW - 12, HY + 10)}C${P(a + CW + 40, HY + 10)} ${P(b - 40, PY + 10)} ${P(b + 12, PY + 10)}`));
  acc.push(path_(`M${P(b + 12, PY + 10)}L${P(b + 196, PY + 10)}`));
  acc.push(circle(a + CW - 12, HY + 10, 4), circle(b + 12, PY + 10, 4));
}
acc.push(path_(`M${P(X0 + 12, PY + 10)}L${P(X0 - 30, PY + 10)}` + arrowHead(X0 - 30, PY + 10, Math.PI, 11)));

// ---------------------------------------------------------------- what the hash is made of
main.push(rect(250, 664, 1100, 74, 12));
lbl.push(mono(800, 710, "hash = SHA-256( number · previous hash · data hash )", { anchor: "middle", size: 24, ls: 0.5 }));
lbl.push(mono(800, 648, "WHAT A BLOCK'S HASH IS MADE OF · server/decode.ts", { anchor: "middle", size: 14, ls: 3 }));
det.push(hatch(250, 664, 34, 74, 7, -45), hatch(1316, 664, 34, 74, 7, -45));

// ---------------------------------------------------------------- alter block 8 (keyed)
const K = { alt: [], b8: [], b9: [], b10: [] };
{
  const x = xOf(1);
  K.alt.push(hatch(x + 14, 346, CW - 28, 76, 9, -45));
  K.alt.push(rect(x + 14, 346, CW - 28, 76, 4));
  K.alt.push(mono(x + CW / 2, 570, "ALTERED", { anchor: "middle", size: 20, ls: 5, weight: 600 }));
  K.alt.push(path_(`M${P(x + CW / 2, 550)}L${P(x + CW / 2, BOT + 6)}` + arrowHead(x + CW / 2, BOT + 6, -Math.PI / 2, 10)));
}
// every later hash changes: strike each, and break each link with a cross
const strike = (x, y, w) => path_(`M${P(x - 4, y - 8)}L${P(x + w + 4, y - 6)}`);
const brk = (i) => {
  const a = xOf(i - 1), b = xOf(i), mx = (a + CW + b) / 2, my = (HY + PY) / 2 + 10;
  return path_(`M${P(mx - 13, my - 13)}L${P(mx + 13, my + 13)}M${P(mx + 13, my - 13)}L${P(mx - 13, my + 13)}`);
};
K.b8.push(strike(xOf(1) + 24, HY, 196));
K.b9.push(brk(2), strike(xOf(2) + 24, HY, 196));
K.b10.push(brk(3), strike(xOf(3) + 24, HY, 196));

writePlate("chain", "The chain: blocks 7 to 10, each naming the hash of the one before", { con, main, det, acc, lbl });
appendKeyed("chain", {
  alt: { w: 2.2, items: K.alt },
  b8: { w: 3.0, items: K.b8 },
  b9: { w: 3.0, items: K.b9 },
  b10: { w: 3.0, items: K.b10 },
});
