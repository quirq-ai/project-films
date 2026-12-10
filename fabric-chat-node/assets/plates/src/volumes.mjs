// volumes: WHERE EVERY KEY IS KEPT. The server's eleven Docker volumes (compose.yaml:263-274,
// README.md:196-210) beside the template's folder of five files (README.md:7-13). Keys are
// made on the server and stay in volumes (README.md:15): the five that hold keys carry a key
// glyph (ca: the root key; node: the nodes' keys; data: each person's private key, locked;
// app: the key that unlocks those; proxy: the HTTPS key). Keyed groups: K-keys (the five
// keys, on "kept"), K-none (the folder's note: settings, nothing secret, and the one
// exception, a backup locked with a passphrase, README.md:15).
//
//   node assets/plates/src/volumes.mjs

import { W, H, line, circle, rect, path_, ellipse, folder, file, register, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the server
const SB = { x: 70, y: 120, w: 960, h: 700 };
main.push(rect(SB.x, SB.y, SB.w, SB.h, 14));
lbl.push(mono(SB.x + 30, SB.y + 46, "THE SERVER · ITS DOCKER VOLUMES", { size: 19, ls: 4 }));
det.push(line(SB.x + 30, SB.y + 66, SB.x + SB.w - 30, SB.y + 66));

// a volume: a drum, its name and what it holds
const RX = 54, RY = 15, DH = 72;
function drum(cx, ty) {
  main.push(ellipse(cx, ty, RX, RY));
  main.push(path_(`M${P(cx - RX, ty)}L${P(cx - RX, ty + DH)}A${RX} ${RY} 0 0 0 ${P(cx + RX, ty + DH)}L${P(cx + RX, ty)}`));
  det.push(path_(`M${P(cx - RX, ty + DH / 2)}A${RX} ${RY} 0 0 0 ${P(cx + RX, ty + DH / 2)}`));
}
const COLS = [200, 430, 660, 890];
const ROWS = [232, 427, 622];
// [col, row, name, what it holds, holds a key]
const VOL = [
  [0, 0, "ca", "the root key", true],
  [1, 0, "node", "the nodes' keys", true],
  [2, 0, "data", "people's keys, locked", true],
  [3, 0, "app", "the key to those", true],
  [0, 1, "proxy", "the HTTPS key", true],
  [1, 1, "peer", "the ledger", false],
  [2, 1, "orderer", "the ledger", false],
  [3, 1, "couchdb", "an index of it", false],
  [0, 2, "rules", "small settings", false],
  [1, 2, "couchdb-config", "small settings", false],
  [2, 2, "desk", "requests, emptied", false],
];
const keyAt = [];
for (const [c, r, name, what, k] of VOL) {
  const cx = COLS[c], ty = ROWS[r];
  drum(cx, ty);
  lbl.push(mono(cx, ty + DH + 46, name, { anchor: "middle", size: 18, ls: 1 }));
  lbl.push(note(cx, ty + DH + 73, what, { anchor: "middle", size: 20 }));
  if (k) keyAt.push([cx, ty + 40]);
}

// ---------------------------------------------------------------- the folder
const FX = 1150;
lbl.push(mono(FX, 262, "THE FOLDER", { size: 19, ls: 4 }));
main.push(folder(FX - 6, 282, 400, 380));
const files = ["company.json", "chat", "compose.yaml", ".env", "compose.generated.yaml"];
files.forEach((f, i) => {
  const y = 350 + i * 58;
  main.push(file(FX + 26, y, 24, 31));
  lbl.push(mono(FX + 66, y + 22, f, { size: 17, ls: 1 }));
});

writePlate("volumes", "Where every key is kept: the server's volumes, and the folder", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
const key = (x, y) => `${circle(x - 20, y, 10)}${path_(`M${P(x - 10, y)}L${P(x + 22, y)}M${P(x + 12, y)}L${P(x + 12, y + 8)}M${P(x + 19, y)}L${P(x + 19, y + 10)}`)}`;
appendKeyed("volumes", {
  keys: { w: 3, items: keyAt.map(([x, y]) => `<g class="kk">${key(x, y)}</g>`) },
  none: {
    w: 2.4,
    items: [
      `<g class="acc">${key(FX + 336, 702)}${path_(`M${P(FX + 300, 722)}L${P(FX + 372, 680)}`)}</g>`,
      note(FX, 712, "settings, nothing secret", { size: 28 }),
      note(FX, 750, "except a backup you ask for,", { size: 21 }),
      note(FX, 778, "locked with a passphrase", { size: 21 }),
    ],
  },
});
