// send: PRESS SEND. What happens to a message, in the four steps the app's "Under the hood"
// panel names (README.md:58,79; web/src/Ledger.tsx): signed with the author's key (README.md:55),
// endorsed by peers (more than half of the companies, README.md:71), ordered into a block by
// the Raft orderers (batch timeout 1 s, network.json:12), then checked and committed by every
// peer. Under the steps, the hook's own receipt: Alice's Friday message (block 10) was endorsed
// in 9 ms, ordered in 5 ms and committed in 1.03 s (docs/screens/chat.png). Each station is a
// keyed group (K-1 to K-4, K-4 in the accent) drawn on its word; the message card itself
// (K-msg) draws on "Press"; the timings are K-t.
//
//   node assets/plates/src/send.mjs

import { W, H, line, circle, rect, path_, hatch, writing, register, mono, note, writePlate, P, arrowHead, dimLine, ticks } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const CX = [220, 600, 990, 1380];
const GY = 318; // the line the stations sit on

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(line(70, GY, 1530, GY));
con.push(ticks(70, 640, 1530, 640, 73, 5, 5, 1));
for (const cx of CX) con.push(circle(cx, GY, 132));
lbl.push(note(1530, 150, "one message, one transaction", { anchor: "end", size: 24 }));

const K = { msg: [], 1: [], 2: [], 3: [], 4: [], t: [] };
const arrowTo = (k, i) => {
  const a = CX[i - 1] + 140, b = CX[i] - 142;
  K[k].push(path_(`M${P(a, GY)}L${P(b, GY)}` + arrowHead(b, GY, 0, 13)));
};
const title = (k, cx, n, word) => K[k].push(mono(cx, 492, `${n} · ${word}`, { anchor: "middle", size: 24, ls: 4, weight: 600 }));
const lines = (k, cx, a, b) => { K[k].push(note(cx, 530, a, { anchor: "middle", size: 23 })); if (b) K[k].push(note(cx, 560, b, { anchor: "middle", size: 23 })); };
const eg = (k, cx, s) => K[k].push(mono(cx, 600, s, { anchor: "middle", size: 15, ls: 0.5 }));

// ---------------------------------------------------------------- 1 · SIGN
{
  const cx = CX[0], k = 1;
  K.msg.push(rect(cx - 82, GY - 74, 164, 112, 9));
  K.msg.push(writing(cx - 64, GY - 50, 128, 3, 18, 3));
  K[k].push(path_(`M${P(cx - 60, GY + 18)}C${P(cx - 48, GY + 2)} ${P(cx - 40, GY + 30)} ${P(cx - 26, GY + 14)}S${P(cx - 6, GY + 6)} ${P(cx + 6, GY + 18)}S${P(cx + 30, GY + 10)} ${P(cx + 44, GY + 16)}`));
  // the key
  K[k].push(circle(cx + 54, GY + 74, 15), circle(cx + 54, GY + 74, 5));
  K[k].push(path_(`M${P(cx + 69, GY + 74)}L${P(cx + 128, GY + 74)}M${P(cx + 108, GY + 74)}L${P(cx + 108, GY + 88)}M${P(cx + 120, GY + 74)}L${P(cx + 120, GY + 86)}`));
  title(k, cx, 1, "SIGN");
  lines(k, cx, "with the author's", "own key");
  eg(k, cx, "CN=alice · AsterMSP");
}
// ---------------------------------------------------------------- 2 · ENDORSE
{
  const cx = CX[1], k = 2;
  arrowTo(k, 1);
  const rows = [["ASTER", true], ["BIRCH", false], ["CEDAR", true]];
  rows.forEach(([who, yes], i) => {
    const y = GY - 78 + i * 54;
    K[k].push(rect(cx - 86, y, 120, 40, 6));
    K[k].push(circle(cx - 72, y + 12, 2.8));
    K[k].push(mono(cx - 24, y + 27, who, { anchor: "middle", size: 14, ls: 2 }));
    if (yes) K[k].push(path_(`M${P(cx + 56, y + 20)}L${P(cx + 66, y + 30)}L${P(cx + 86, y + 8)}`));
    else K[k].push(line(cx + 56, y + 20, cx + 86, y + 20));
  });
  title(k, cx, 2, "ENDORSE");
  lines(k, cx, "peers run the rules;", "more than half must endorse");
  eg(k, cx, "Aster Labs and Cedar Works");
}
// ---------------------------------------------------------------- 3 · ORDER
{
  const cx = CX[2], k = 3;
  arrowTo(k, 2);
  for (const [dx, dy] of [[-58, -98], [-6, -108], [46, -96]]) K[k].push(rect(cx + dx, GY + dy, 26, 18, 2));
  K[k].push(path_(`M${P(cx - 74, GY - 64)}L${P(cx + 74, GY - 64)}L${P(cx + 16, GY - 6)}L${P(cx + 16, GY + 16)}L${P(cx - 16, GY + 16)}L${P(cx - 16, GY - 6)}Z`));
  K[k].push(rect(cx - 52, GY + 30, 104, 54, 6));
  K[k].push(line(cx - 38, GY + 46, cx + 38, GY + 46), line(cx - 38, GY + 58, cx + 38, GY + 58), line(cx - 38, GY + 70, cx + 14, GY + 70));
  K[k].push(hatch(cx + 20, GY + 64, 26, 14, 5, -45));
  title(k, cx, 3, "ORDER");
  lines(k, cx, "the Raft orderers put", "it in a block");
  eg(k, cx, "batch timeout: 1 s");
}
// ---------------------------------------------------------------- 4 · CHECK AND COMMIT
{
  const cx = CX[3], k = 4;
  arrowTo(k, 3);
  [-1, 0, 1].forEach((j) => {
    const x = cx + j * 64, y = GY - 62 + Math.abs(j) * 14;
    for (let i = 0; i < 4; i++) K[k].push(rect(x - 24, y + i * 22, 48, 15, 2));
    K[k].push(path_(`M${P(x - 14, y + 104)}L${P(x - 4, y + 114)}L${P(x + 16, y + 92)}`));
  });
  title(k, cx, 4, "CHECK AND COMMIT");
  lines(k, cx, "every peer checks it, then", "adds it to its own copy");
  eg(k, cx, "VALID");
}
// ---------------------------------------------------------------- the hook's receipt, timed
{
  const y = 706, k = "t";
  K[k].push(dimLine(110, y, 710, y), dimLine(880, y, 1100, y), dimLine(1270, y, 1490, y));
  K[k].push(mono(410, y - 16, "ENDORSED IN 9 MS", { anchor: "middle", size: 18, ls: 3 }));
  K[k].push(mono(990, y - 16, "ORDERED IN 5 MS", { anchor: "middle", size: 18, ls: 3 }));
  K[k].push(mono(1380, y - 16, "COMMITTED IN 1.03 S", { anchor: "middle", size: 18, ls: 3 }));
  K[k].push(note(800, y + 58, "Alice's Friday message, block 10, as the app timed it (not to scale)", { anchor: "middle", size: 23 }));
}

writePlate("send", "Pressing Send: sign, endorse, order, check and commit", { con, main, det, acc, lbl });
appendKeyed("send", {
  msg: { w: 2.4, items: K.msg },
  1: { w: 2.4, items: K[1] },
  2: { w: 2.4, items: K[2] },
  3: { w: 2.4, items: K[3] },
  4: { w: 3.0, items: K[4] },
  t: { w: 1.8, items: K.t },
});
