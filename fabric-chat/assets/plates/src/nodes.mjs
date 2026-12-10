// nodes: A NODE EACH. The sandbox's three made-up companies (network.json:17-44) as three
// columns, each its own node: a certificate authority, a peer with its CouchDB, an orderer and
// the chaincode, with the real host names from the app's Network tab (docs/screens/network.png).
// The column frames, names and chaincode engrave first; the CAs (K-ca), the peers (K-peer) and
// the orderers with their Raft links (K-ord) are keyed groups the scene draws on the words that
// name them. The ledger inside each peer is the accent, drawn on "ledger".
//
//   node assets/plates/src/nodes.mjs

import { W, H, line, circle, ellipse, rect, path_, hatch, writing, register, mono, note, writePlate, P, dimLine } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const COLS = [
  { cx: 290, name: "ASTER LABS", id: "aster", people: ["alice", "arjun"] },
  { cx: 800, name: "BIRCH & CO", id: "birch", people: ["bob", "bianca"] },
  { cx: 1310, name: "CEDAR WORKS", id: "cedar", people: ["carol", "carlos"] },
];
const HW = 220, TOP = 110, BOT = 842;

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(dimLine(70, 92, 1530, 92));
for (const { cx } of COLS) {
  con.push(line(cx, TOP + 76, cx, TOP + 92));
  con.push(line(cx - HW + 26, 360, cx + HW - 26, 360), line(cx - HW + 26, 576, cx + HW - 26, 576), line(cx - HW + 26, 782, cx + HW - 26, 782));
}
lbl.push(mono(800, 82, "ONE LAPTOP · THE SANDBOX · THREE MADE-UP COMPANIES", { anchor: "middle", size: 16, ls: 3 }));

// ---------------------------------------------------------------- the three columns
const K = { ca: [], peer: [], ord: [] };
for (const { cx, name, id, people } of COLS) {
  // the node itself
  main.push(rect(cx - HW, TOP, HW * 2, BOT - TOP, 16));
  main.push(line(cx - 190, 172, cx + 190, 172));
  lbl.push(mono(cx, 154, name, { anchor: "middle", size: 24, ls: 5, weight: 500 }));

  // the chaincode: the rules, one copy per company
  det.push(path_(`M${P(cx - 150, 796)}Q${P(cx - 160, 796)} ${P(cx - 160, 806)}L${P(cx - 160, 810)}Q${P(cx - 160, 814)} ${P(cx - 166, 814)}Q${P(cx - 160, 814)} ${P(cx - 160, 818)}L${P(cx - 160, 822)}Q${P(cx - 160, 832)} ${P(cx - 150, 832)}`));
  det.push(path_(`M${P(cx - 128, 796)}Q${P(cx - 118, 796)} ${P(cx - 118, 806)}L${P(cx - 118, 810)}Q${P(cx - 118, 814)} ${P(cx - 112, 814)}Q${P(cx - 118, 814)} ${P(cx - 118, 818)}L${P(cx - 118, 822)}Q${P(cx - 118, 832)} ${P(cx - 128, 832)}`));
  lbl.push(mono(cx - 96, 812, "CHAINCODE", { size: 15, ls: 2, weight: 600 }));
  lbl.push(mono(cx - 96, 832, `chat.${id}.chat.test`, { size: 14, ls: 0.5 }));

  // the certificate authority: a certificate with its seal
  K.ca.push(rect(cx - 74, 200, 148, 92, 6));
  K.ca.push(writing(cx - 58, 222, 84, 3, 16, cx));
  K.ca.push(circle(cx + 44, 270, 17), circle(cx + 44, 270, 10));
  K.ca.push(path_(`M${P(cx + 34, 284)}L${P(cx + 28, 306)}L${P(cx + 38, 300)}L${P(cx + 42, 309)}L${P(cx + 44, 287)}`));
  // the people it enrols (network.json): a certificate and a key each
  people.forEach((who, i) => {
    const x = cx + (i ? 1 : -1) * 152, x0 = cx + (i ? 1 : -1) * 78;
    K.ca.push(circle(x, 222, 10), path_(`M${P(x - 18, 262)}Q${P(x, 232)} ${P(x + 18, 262)}`));
    K.ca.push(path_(`M${P(x0, 246)}L${P(x + (i ? -24 : 24), 246)}`));
    K.ca.push(mono(x, 286, who, { anchor: "middle", size: 14, ls: 0.5 }));
  });
  K.ca.push(mono(cx, 324, "CA", { anchor: "middle", size: 21, ls: 3, weight: 600 }));
  K.ca.push(mono(cx, 347, `ca.${id}.chat.test`, { anchor: "middle", size: 15, ls: 0.5 }));

  // the peer, holding the ledger, and its CouchDB state database
  K.peer.push(rect(cx - 138, 380, 150, 136, 10));
  for (const dx of [-122, -110, -98]) K.peer.push(circle(cx + dx + 20, 394, 3.2));
  K.peer.push(line(cx + 12, 448, cx + 62, 448));
  K.peer.push(ellipse(cx + 108, 402, 46, 12));
  K.peer.push(path_(`M${P(cx + 62, 402)}L${P(cx + 62, 490)}A46 12 0 0 0 ${P(cx + 154, 490)}L${P(cx + 154, 402)}`));
  K.peer.push(path_(`M${P(cx + 62, 432)}A46 12 0 0 0 ${P(cx + 154, 432)}`), path_(`M${P(cx + 62, 461)}A46 12 0 0 0 ${P(cx + 154, 461)}`));
  K.peer.push(mono(cx - 63, 544, "PEER", { anchor: "middle", size: 21, ls: 3, weight: 600 }));
  K.peer.push(mono(cx + 108, 544, "COUCHDB", { anchor: "middle", size: 16, ls: 2 }));
  K.peer.push(mono(cx, 567, `peer0.${id}.chat.test`, { anchor: "middle", size: 15, ls: 0.5 }));
  // the ledger: blocks linked one to the next (the accent, drawn on "ledger")
  for (let i = 0; i < 4; i++) {
    const y = 404 + i * 26;
    acc.push(rect(cx - 124, y, 122, 17, 3));
    if (i) acc.push(line(cx - 63, y - 9, cx - 63, y));
  }

  // the orderer: transactions in, one block out
  K.ord.push(path_(`M${P(cx - 66, 600)}L${P(cx + 66, 600)}L${P(cx + 15, 652)}L${P(cx + 15, 672)}L${P(cx - 15, 672)}L${P(cx - 15, 652)}Z`));
  for (const dx of [-38, 0, 38]) K.ord.push(path_(`M${P(cx + dx * 1.5, 588)}L${P(cx + dx, 610)}`));
  K.ord.push(rect(cx - 30, 684, 60, 34, 4));
  K.ord.push(line(cx - 20, 696, cx + 20, 696), line(cx - 20, 706, cx + 8, 706));
  K.ord.push(mono(cx, 748, "ORDERER", { anchor: "middle", size: 21, ls: 3, weight: 600 }));
  K.ord.push(mono(cx, 771, `orderer0.ord-${id}.chat.test`, { anchor: "middle", size: 15, ls: 0.5 }));
}
// Raft: one orderer per company, agreeing on one order (README.md:70)
for (let i = 0; i < 2; i++) {
  const a = COLS[i].cx + 72, b = COLS[i + 1].cx - 72, y = 628;
  let d = "";
  for (let x = a; x < b; x += 16) d += `M${P(x, y)}L${P(Math.min(b, x + 9), y)}`;
  K.ord.push(path_(d));
  K.ord.push(circle(a, y, 4), circle(b, y, 4));
  K.ord.push(mono((COLS[i].cx + COLS[i + 1].cx) / 2, y - 12, "RAFT", { anchor: "middle", size: 14, ls: 2 }));
}
// the shading behind each node's header
for (const { cx } of COLS) det.push(hatch(cx - HW + 14, TOP + 12, 40, 50, 7, -45), hatch(cx + HW - 54, TOP + 12, 40, 50, 7, -45));

writePlate("nodes", "A node each: three made-up companies, each with a CA, a peer and an orderer", { con, main, det, acc, lbl });
appendKeyed("nodes", {
  ca: { w: 2.4, items: K.ca },
  peer: { w: 2.4, items: K.peer },
  ord: { w: 2.4, items: K.ord },
});
