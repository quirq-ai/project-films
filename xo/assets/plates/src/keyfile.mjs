// keyfile: ONE FILE. What `xo login` does with the key (cli.py:652-731, client.py:142-204,
// FACTS.md chapter I, steps 8 and 9). Above, the check: a GET for a space id no space has,
// through the xo server to XO, where 404 "Space not found" means the key works. Below, the
// file: {"url", "key"} in ~/.config/xo/credentials, folder 0700, file 0600. Keyed: K-1 the
// request, K-2 the answer, K-3 the save, K-4 the lock (the accent), K-5 where the key may go.
//
//   node assets/plates/src/keyfile.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, writing, register, mono, note, writePlate, P, arrowHead, folder, file, leader } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const X = { T: 230, S: 800, A: 1370 };
const HY = 180; // the heads' centre line

// ---------------------------------------------------------------- construction
con.push(centreLine(110, HY, 1490, HY));
con.push(line(110, 410, 1490, 410));
con.push(ticks(110, 410, 1490, 410, 46, 5, 5, -1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the heads
// the terminal
{
  const x = X.T;
  main.push(rect(x - 78, HY - 50, 156, 100, 9));
  main.push(line(x - 78, HY - 26, x + 78, HY - 26));
  for (const dx of [-64, -52, -40]) det.push(circle(x + dx, HY - 38, 3.6));
  det.push(path_(`M${P(x - 56, HY - 6)}L${P(x - 42, HY + 6)}L${P(x - 56, HY + 18)}`));
  det.push(line(x - 32, HY + 20, x - 8, HY + 20));
}
// the xo server
{
  const x = X.S;
  main.push(rect(x - 72, HY - 50, 144, 44, 7));
  main.push(rect(x - 72, HY + 4, 144, 44, 7));
  for (const y of [HY - 28, HY + 26]) {
    det.push(circle(x - 50, y, 4.5));
    det.push(line(x - 30, y, x + 50, y));
  }
}
// XO's cloud API: a cloud
{
  const x = X.A, y = HY + 34;
  main.push(path_(`M${P(x - 78, y)}A30 30 0 0 1 ${P(x - 56, y - 50)}A42 42 0 0 1 ${P(x + 18, y - 66)}A34 34 0 0 1 ${P(x + 70, y - 34)}A26 26 0 0 1 ${P(x + 78, y)}Z`));
  det.push(writing(x - 40, y - 22, 80, 2, 14, 4));
}
for (const [k, s] of [["T", "xo login"], ["S", "XO SERVER"], ["A", "XO CLOUD API"]]) lbl.push(mono(X[k], 270, s, { anchor: "middle", size: 22, ls: k === "T" ? 1 : 4, weight: 500 }));
for (const [k, s] of [["T", "this machine"], ["S", "xo.quirq.dev"], ["A", "dev.xo.builders"]]) lbl.push(note(X[k], 298, s, { anchor: "middle", size: 22 }));

writePlate("keyfile", "One file: the key checked with XO, then saved where only you can read it", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const arrowR = (x1, x2, y) => path_(`M${P(x1, y)}L${P(x2, y)}` + arrowHead(x2, y, 0, 12));
const arrowL = (x1, x2, y) => path_(`M${P(x1, y)}L${P(x2, y)}` + arrowHead(x2, y, Math.PI, 12));
const FX = 180, FY = 478, FW = 560, FH = 362; // the folder
const fx = 236, fy = 552, fw = 470, fh = 262; // the file in it
const groups = {
  1: {
    items: [
      arrowR(X.T + 90, X.S - 84, HY - 16),
      arrowR(X.S + 84, X.A - 92, HY - 16),
      mono((X.T + X.S) / 2 + 3, HY - 34, "GET /api/core/v1/spaces/0000…", { anchor: "middle", size: 18, ls: 0.5 }),
      note((X.S + X.A) / 2 + 3, HY - 32, "your key, passed on", { anchor: "middle", size: 21 }),
    ],
  },
  2: {
    items: [
      arrowL(X.A - 92, X.S + 84, HY + 22),
      arrowL(X.S - 84, X.T + 90, HY + 22),
      mono((X.T + X.S) / 2 + 3, HY + 52, "404 · Space not found", { anchor: "middle", size: 19, ls: 1, weight: 600 }),
      note(800, 352, "404 for a space id no space has: the key works. 401: it does not, and nothing is saved.", { anchor: "middle", size: 22 }),
    ],
  },
  3: {
    items: [
      path_(`M${P(X.T + 72, 312)}L${P(X.T + 72, FY - 10)}` + arrowHead(X.T + 72, FY - 10, Math.PI / 2, 12)),
      folder(FX, FY, FW, FH),
      file(fx, fy, fw, fh, 0.12),
      mono(FX + 22, FY + 62, "~/.config/xo/", { size: 20, ls: 0.5 }),
      mono(fx + 22, fy + 40, "credentials", { size: 20, ls: 0.5, weight: 600 }),
      mono(fx + 22, fy + 100, "{", { size: 19, ls: 0 }),
      mono(fx + 46, fy + 136, '"url": "https://xo.quirq.dev",', { size: 19, ls: 0 }),
      mono(fx + 46, fy + 172, '"key": "ak_…"', { size: 19, ls: 0 }),
      mono(fx + 22, fy + 208, "}", { size: 19, ls: 0 }),
      leader(FX + FW - 30, FY + 22, 830, FY + 22, 40)[0],
      mono(890, FY + 29, "folder 0700", { size: 20, ls: 1 }),
    ],
  },
  4: {
    w: 3.0,
    items: [
      leader(fx + fw - 6, fy + 30, 830, fy + 30, 40)[0],
      rect(888, fy + 10, 30, 26, 4),
      path_(`M${P(894, fy + 10)}V${fy}A9 9 0 0 1 ${P(912, fy)}V${fy + 10}`),
      mono(934, fy + 32, "file 0600 · only you can read it", { size: 21, ls: 0.5, weight: 600 }),
    ],
  },
  5: {
    items: [
      leader(fx + 404, fy + 130, 830, fy + 148, 40)[0],
      mono(890, fy + 155, "the key is only ever sent to this url", { size: 20, ls: 0.3 }),
      note(890, fy + 206, "never on a redirect;", { size: 22 }),
      note(890, fy + 240, "a symlink, or a file others can read: refused", { size: 22 }),
    ],
  },
};
appendKeyed("keyfile", groups);
