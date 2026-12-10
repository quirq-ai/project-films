// vault: THE VAULT. How Liftoff keeps a push password at rest (src/vault.js). On macOS and
// Linux the password is sealed with AES-256-GCM (vault.js:90-104): a fresh 12-byte IV for
// every save (vault.js:93), a 32-byte key made once in vault.key, mode 0600 (vault.js:71-82),
// and the stored blob is IV, then the 16-byte auth tag, then the ciphertext (vault.js:96,
// 99-101), base64 in vault.json (vault.js:151). The key file sits beside the vault, which only
// keeps the password out of plain sight (vault.js:12-14, 91). On Windows DPAPI seals it for
// the signed-in account instead (vault.js:10-12, 86, 112).
//
// The blob values are the local run's (11 Dec 2026, made-up password for the made-up app
// my-app-xo-abc123): IV 5d6abf28..., tag 0c07701b..., ciphertext 7d4cc3d6..., 53 bytes.
//
// The tag, the ring and the folder outlines engrave first; the rest are keyed groups the
// scene reveals on the narrator's words (K-pw, K-iv, K-blob, K-json, K-key, K-side, K-win).
//
//   node assets/plates/src/vault.mjs

import { W, H, line, circle, rect, path_, centreLine, dimLine, ticks, file, folder, arrow, register, mono, note, writePlate, P, rand } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const CY = 420; // the main row
const RX = 800; // the seal
const R = 118;

// ---------------------------------------------------------------- construction
con.push(centreLine(110, CY, 666, CY));
con.push(centreLine(934, CY, 1062, CY));
con.push(centreLine(285, 372, 285, 470));
con.push(dimLine(1070, 352, 1470, 352));
con.push(ticks(170, 584, 400, 584, 23, 5, 5, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the push password (a tag)
main.push(path_(`M${P(204, 360)}L${P(388, 360)}Q${P(400, 360)} ${P(400, 372)}L${P(400, 468)}Q${P(400, 480)} ${P(388, 480)}L${P(204, 480)}L${P(170, 446)}L${P(170, 394)}Z`));
main.push(circle(196, CY, 9));
det.push(path_(`M${P(187, 420)}Q${P(140, 400)} ${P(132, 352)}`));
lbl.push(mono(285, 522, "PUSH PASSWORD", { anchor: "middle", size: 21, ls: 3 }));
lbl.push(note(285, 556, "one entry per app", { anchor: "middle", size: 24 }));

// ---------------------------------------------------------------- the seal (AES-256-GCM)
main.push(circle(RX, CY, R));
main.push(circle(RX, CY, 84));
{
  let d = "";
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2, r0 = 90, r1 = i % 6 === 0 ? 112 : 104;
    d += `M${P(RX + r0 * Math.cos(a), CY + r0 * Math.sin(a))}L${P(RX + r1 * Math.cos(a), CY + r1 * Math.sin(a))}`;
  }
  det.push(path_(d));
}
lbl.push(mono(RX, CY - 6, "AES-256", { anchor: "middle", size: 26, ls: 1, weight: 600 }));
lbl.push(mono(RX, CY + 26, "GCM", { anchor: "middle", size: 22, ls: 4 }));

// ---------------------------------------------------------------- the accent: sealed
{
  let d = "";
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2, r0 = R + 10, r1 = R + (i % 5 === 0 ? 22 : 16);
    d += `M${P(RX + r0 * Math.cos(a), CY + r0 * Math.sin(a))}L${P(RX + r1 * Math.cos(a), CY + r1 * Math.sin(a))}`;
  }
  acc.push(circle(RX, CY, R + 6));
  acc.push(path_(d));
}
acc.push(arrow(RX + R + 30, CY, 1058, CY, 13));
// the sealed blob: IV 12 B | tag 16 B | ciphertext 25 B, to scale (53 bytes)
const BX = 1070, BW = 400, BY = 394, BH = 52;
const x1 = BX + (BW * 12) / 53, x2 = BX + (BW * 28) / 53;
acc.push(rect(BX, BY, BW, BH, 4));
acc.push(line(x1, BY, x1, BY + BH));
acc.push(line(x2, BY, x2, BY + BH));

writePlate("vault", "The vault: a push password sealed with AES-256-GCM under a key file beside it; DPAPI on Windows", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
const groups = {};

// K-pw: the password itself (masked, never shown) and its way into the seal
groups.pw = {
  w: 2.4,
  items: [
    ...Array.from({ length: 8 }, (_, i) => circle(232 + i * 20, CY, 5.2)),
    arrow(416, CY, 650, CY, 13),
  ],
};

// K-blob: the three parts of what is stored, with the local run's bytes
groups.blob = {
  w: 1.4,
  items: [
    mono((BX + x1) / 2, BY + 32, "IV", { anchor: "middle", size: 18, ls: 2, weight: 600 }),
    mono((x1 + x2) / 2, BY + 32, "TAG", { anchor: "middle", size: 18, ls: 2, weight: 600 }),
    mono((x2 + BX + BW) / 2, BY + 32, "CIPHERTEXT", { anchor: "middle", size: 18, ls: 2, weight: 600 }),
    mono((BX + x1) / 2, BY - 14, "12 B", { anchor: "middle", size: 15, ls: 1 }),
    mono((x1 + x2) / 2, BY - 14, "16 B", { anchor: "middle", size: 15, ls: 1 }),
    mono((x2 + BX + BW) / 2, BY - 14, "25 B", { anchor: "middle", size: 15, ls: 1 }),
    mono((BX + x1) / 2, BY + BH + 26, "5d6abf28", { anchor: "middle", size: 15, ls: 0 }),
    mono((x1 + x2) / 2, BY + BH + 26, "0c07701b", { anchor: "middle", size: 15, ls: 0 }),
    mono((x2 + BX + BW) / 2, BY + BH + 26, "7d4cc3d6", { anchor: "middle", size: 15, ls: 0 }),
    mono(BX + BW / 2, 330, "THE SEALED BLOB", { anchor: "middle", size: 19, ls: 3 }),
  ],
};

// K-json: the entry as vault.json holds it (local run)
groups.json = {
  w: 1.3,
  items: [
    path_(`M${P(BX, 520)}L${P(BX, 610)}`),
    mono(BX + 18, 532, "vault.json", { size: 17, ls: 1, weight: 600 }),
    mono(BX + 18, 560, '"backend": "keyfile",', { size: 16, ls: 0 }),
    mono(BX + 18, 584, '"blob": "XWq/KGOKLrgdoa49…",', { size: 16, ls: 0 }),
    mono(BX + 18, 608, '"savedAt": "2026-12-10T20:19:57.990Z"', { size: 16, ls: 0 }),
  ],
};

// K-iv: a fresh 12-byte IV for every save
groups.iv = {
  w: 1.6,
  items: [
    ...Array.from({ length: 12 }, (_, i) => rect(728 + i * 12, 600, 12, 22, 0)),
    arrow(RX, 594, RX, CY + R + 32, 11),
    mono(RX, 652, "IV: 12 RANDOM BYTES", { anchor: "middle", size: 17, ls: 2 }),
    mono(RX, 676, "NEW FOR EVERY SAVE", { anchor: "middle", size: 15, ls: 2 }),
  ],
};

// K-key: the key file, made once
{
  const fx = 744, fy = 118, fw = 112, fh = 118;
  const kx = fx + 40, ky = fy + 68;
  groups.key = {
    w: 2.4,
    items: [
      file(fx, fy, fw, fh),
      circle(kx, ky, 13),
      circle(kx, ky, 5),
      path_(`M${P(kx + 13, ky)}L${P(kx + 50, ky)}M${P(kx + 38, ky)}L${P(kx + 38, ky + 12)}M${P(kx + 47, ky)}L${P(kx + 47, ky + 9)}`),
      arrow(RX, fy + fh + 8, RX, CY - R - 32, 11),
      mono(fx - 24, 150, "vault.key", { anchor: "end", size: 24, ls: 1, weight: 600 }),
      mono(fx - 24, 182, "32 RANDOM BYTES", { anchor: "end", size: 17, ls: 2 }),
      mono(fx - 24, 208, "MODE 0600 · MADE ONCE", { anchor: "end", size: 17, ls: 2 }),
    ],
  };
}

// K-side: the folder that holds both files, side by side
{
  const fx = 470, fy = 690, fw = 330, fh = 150;
  groups.side = {
    w: 2.2,
    items: [
      folder(fx, fy, fw, fh, 0.36),
      file(fx + 64, fy + 30, 70, 78),
      file(fx + 196, fy + 30, 70, 78),
      mono(fx + 14, fy - 10, "~/.liftoff", { size: 20, ls: 1, weight: 600 }),
      mono(fx + 99, fy + 130, "vault.json", { anchor: "middle", size: 15, ls: 0 }),
      mono(fx + 231, fy + 130, "vault.key", { anchor: "middle", size: 15, ls: 0 }),
      mono(fx - 24, fy + 78, "MACOS · LINUX", { anchor: "end", size: 17, ls: 2 }),
      path_(`M${P(fx + fw + 14, fy + 76)}L${P(fx + fw + 70, fy + 76)}`),
      note(fx + fw + 84, fy + 58, "side by side: anyone who can read", { size: 25 }),
      note(fx + fw + 84, fy + 90, "both files can read the password", { size: 25 }),
      mono(fx + fw + 84, fy + 126, "OBSCURED, NOT OS-PROTECTED", { size: 16, ls: 2 }),
    ],
  };
}

// K-win: on Windows, DPAPI for the signed-in account (no key file)
{
  const bx = 1104, by = 124, bw = 368, bh = 132;
  const wx = bx + 26, wy = by + 30;
  let dash = "";
  // a dashed route from the tag, over the top, to the Windows box
  const pts = [[285, 348], [285, 104], [1060, 104], [1060, by + 56], [bx - 6, by + 56]];
  for (let s = 0; s < pts.length - 1; s++) {
    const [ax, ay] = pts[s], [bx2, by2] = pts[s + 1];
    const L = Math.hypot(bx2 - ax, by2 - ay), n = Math.floor(L / 18);
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = Math.min(1, t0 + 0.55 / n);
      dash += `M${P(ax + (bx2 - ax) * t0, ay + (by2 - ay) * t0)}L${P(ax + (bx2 - ax) * t1, ay + (by2 - ay) * t1)}`;
    }
  }
  groups.win = {
    w: 1.8,
    items: [
      path_(dash),
      rect(bx, by, bw, bh, 10),
      rect(wx, wy, 72, 72, 4),
      line(wx + 36, wy, wx + 36, wy + 72),
      line(wx, wy + 36, wx + 72, wy + 36),
      mono(wx + 98, wy + 14, "ON WINDOWS", { size: 17, ls: 3 }),
      mono(wx + 98, wy + 50, "DPAPI", { size: 30, ls: 2, weight: 600 }),
      mono(wx + 98, wy + 80, "NO KEY FILE", { size: 15, ls: 2 }),
    ],
  };
  groups.acct = {
    w: 1.4,
    items: [mono(bx + bw / 2, by + bh + 30, "TIED TO YOUR WINDOWS ACCOUNT", { anchor: "middle", size: 16, ls: 2 })],
  };
}

appendKeyed("vault", groups);
