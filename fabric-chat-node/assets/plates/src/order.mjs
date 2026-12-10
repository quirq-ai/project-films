// order: ./chat up, IN ORDER. The template's folder (README.md:7-13) and the start order the
// chat command runs (chat:134-154): prepare, then ca and couchdb, init, then peer, orderer and
// chaincode, setup, then agent and app, then proxy with HTTPS. One-shot steps are hollow
// markers ("run for a few seconds and stop", compose.yaml:8); the parts that stay up are
// shaded. Keyed groups the scene reveals on its words: K-new (the two files ./chat up
// writes, README.md:13), K-key (prepare: the root key, README.md:51), K-cert (the
// certificates, README.md:52), K-ledger (the home workspace, README.md:53), K-app (the chat
// app, README.md:55).
//
//   node assets/plates/src/order.mjs

import { W, H, line, circle, rect, path_, centreLine, hatchCircle, curveArrow, folder, file, register, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
const SX = 640; // the spine
const YS = [165, 265, 365, 465, 565, 665, 765];
con.push(centreLine(SX, 130, SX, 790));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the folder
lbl.push(mono(84, 150, "THE FOLDER", { size: 19, ls: 4 }));
main.push(folder(80, 170, 400, 470));
const FILE = (x, y) => file(x, y, 30, 38);
const base = [["company.json", 250], ["chat", 312], ["compose.yaml", 374]];
for (const [name, y] of base) {
  main.push(FILE(112, y));
  lbl.push(mono(160, y + 26, name, { size: 19, ls: 1 }));
}
// the chat command reads the folder and starts the first part
det.push(curveArrow(486, 236, 560, 168, 620, 166, 11));
lbl.push(mono(500, 262, "./chat up", { size: 18, ls: 1 }));

// ---------------------------------------------------------------- the start order
lbl.push(mono(680, 118, "IN ORDER · EACH STEP CHECKED BEFORE THE NEXT", { size: 16, ls: 3 }));
const CH = 12.2; // mono 17 with letter-spacing 2
const boxW = (s) => Math.round(s.length * CH + 30);
// [y, one-shot, [names]]
const ST = [
  [YS[0], true, ["PREPARE"]],
  [YS[1], false, ["CA", "COUCHDB"]],
  [YS[2], true, ["INIT"]],
  [YS[3], false, ["PEER", "ORDERER", "CHAINCODE"]],
  [YS[4], true, ["SETUP"]],
  [YS[5], false, ["AGENT", "APP"]],
  [YS[6], false, ["PROXY"]],
];
const rowEnd = {};
for (const [y, once, names] of ST) {
  main.push(circle(SX, y, 12));
  if (!once) det.push(hatchCircle(SX, y, 12, 3.6, -45));
  let x = 680;
  for (const n of names) {
    const w = boxW(n);
    main.push(rect(x, y - 19, w, 38, 7));
    lbl.push(mono(x + w / 2, y + 6.5, n, { anchor: "middle", size: 17, ls: 2 }));
    x += w + 12;
  }
  rowEnd[y] = x - 12;
}
// arrowheads down the spine between stations
for (let i = 0; i < YS.length - 1; i++) {
  const ym = (YS[i] + YS[i + 1]) / 2 + 6;
  det.push(path_(arrowHead(SX, ym, Math.PI / 2, 8).replace(/^M/, "M")));
}

// ---------------------------------------------------------------- legend
main.push(circle(100, 714, 11));
lbl.push(mono(124, 720, "RUNS A FEW SECONDS, THEN STOPS", { size: 15, ls: 2 }));
main.push(circle(100, 754, 11));
det.push(hatchCircle(100, 754, 11, 3.6, -45));
lbl.push(mono(124, 760, "STAYS UP", { size: 15, ls: 2 }));

writePlate("order", "./chat up: two more files, then each part in order", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
const GX = 1440; // the column of what each step makes
const lead = (y) => `<g class="lead">${line(rowEnd[y] + 22, y, GX - 70, y)}</g>`;
const key = (x, y) => `${circle(x - 20, y, 10)}${path_(`M${P(x - 10, y)}L${P(x + 22, y)}M${P(x + 12, y)}L${P(x + 12, y + 8)}M${P(x + 19, y)}L${P(x + 19, y + 10)}`)}`;
const cert = (x, y) => `${rect(x - 30, y - 18, 56, 36, 4)}${path_(`M${P(x - 22, y - 8)}L${P(x + 6, y - 8)}M${P(x - 22, y + 1)}L${P(x - 2, y + 1)}`)}${circle(x + 14, y + 8, 8)}${path_(`M${P(x + 10, y + 15)}L${P(x + 7, y + 26)}M${P(x + 18, y + 15)}L${P(x + 21, y + 26)}`)}`;
const ledger = (x, y) => `${rect(x - 44, y - 12, 24, 24, 3)}${rect(x - 12, y - 12, 24, 24, 3)}${rect(x + 20, y - 12, 24, 24, 3)}${path_(`M${P(x - 20, y)}L${P(x - 12, y)}M${P(x + 12, y)}L${P(x + 20, y)}`)}`;
const bubble = (x, y) => path_(`M${P(x - 30, y - 16)}L${P(x + 30, y - 16)}Q${P(x + 36, y - 16)} ${P(x + 36, y - 10)}L${P(x + 36, y + 8)}Q${P(x + 36, y + 14)} ${P(x + 30, y + 14)}L${P(x - 8, y + 14)}L${P(x - 20, y + 25)}L${P(x - 18, y + 14)}L${P(x - 30, y + 14)}Q${P(x - 36, y + 14)} ${P(x - 36, y + 8)}L${P(x - 36, y - 10)}Q${P(x - 36, y - 16)} ${P(x - 30, y - 16)}Z`);
const made = (y, glyph, label) => `<g class="acc">${glyph(GX, y)}${mono(GX, y + 46, label, { anchor: "middle", size: 15, ls: 3 })}</g>`;
const n = (y, s) => note(680, y + 48, s, { size: 22 });

const newFile = (y, name, sub) => [FILE(112, y), mono(160, y + 26, name, { size: 19, ls: 1 }), note(160, y + 56, sub, { size: 21 })];
appendKeyed("order", {
  new: {
    w: 2.4,
    items: [
      line(112, 436, 448, 436),
      mono(112, 462, "WRITTEN BY ./chat up", { size: 14, ls: 3 }),
      FILE(112, 482), mono(160, 508, ".env", { size: 19, ls: 1 }), note(222, 508, "the settings", { size: 21 }),
      ...newFile(548, "compose.generated.yaml", "what it opens to the outside"),
    ],
  },
  key: { items: [n(YS[0], "the company's root key and certificate, the first time only"), lead(YS[0]), made(YS[0], key, "A ROOT KEY")] },
  cert: { items: [n(YS[1], "the certificate authority, and the peer's database"), n(YS[2], "the nodes' certificates, the home workspace's first block"), lead(YS[2]), made(YS[2], cert, "CERTIFICATES")] },
  ledger: { items: [n(YS[3], "the node: the peer, the orderer and the chat's rules"), n(YS[4], "joins the home workspace, a ledger only this company is on"), lead(YS[4]), made(YS[4], ledger, "A LEDGER")] },
  app: { items: [n(YS[5], "the chat app, and the agent that holds the node's admin key"), n(YS[6], "HTTPS, only when company.json asks for it"), lead(YS[5]), made(YS[5], bubble, "THE APP")] },
});
