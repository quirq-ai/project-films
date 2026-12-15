// vault: THE DISK BY ITSELF. The iron chest, large, with the paper coming down into its slot. The
// crank is the scene's own: it turns once, for the one time the disk was told to save.
//
//   node assets/plates/src/vault.mjs

import { Sheet, writeSheet } from "./engrave.mjs";
import { mono } from "./lib.mjs";
import { VAULT, M, viewOf, barrel, chest, floor, nameAt } from "./world.mjs";

const sh = new Sheet(), p = viewOf(VAULT), x = M.rx - M.roller;
floor(sh, VAULT.oy, 890, 1590, [[930, 1440]]);
chest(sh, VAULT, { wound: 5.4 });
// the paper, off the desk's roller and down into the slot; the desk itself is out of the picture
const r = M.roller, hang = [p(x, M.T0, M.cH), p(x, M.T1, M.cH), p(x, M.T1, M.H - r), p(x, M.T0, M.H - r)];
sh.face(hang);
sh.add("main", [[hang[0], hang[3]]]);
sh.add("main", [[hang[1], hang[2]]]);
barrel(sh, p, M.rx, M.H - r, r - 1, M.T0 - 12, M.T1 + 12, { tone: 2 });
const over = Array.from({ length: 7 }, (_, i) => { const a = Math.PI + (i * Math.PI) / 12; return [M.rx + r * Math.cos(a), M.H - r - r * Math.sin(a)]; });
const end = M.rx + 74, e0 = [...over.map(([u, z]) => p(u, M.T0, z)), p(end, M.T0, M.H)], e1 = [...over.map(([u, z]) => p(u, M.T1, z)), p(end, M.T1, M.H)];
const c0 = e0[e0.length - 1], c1 = e1[e1.length - 1];
const tear = Array.from({ length: 11 }, (_, i) => { const t = i / 10; return [c0[0] + (c1[0] - c0[0]) * t + (i === 0 || i === 10 ? 0 : i % 2 ? 6 : -6), c0[1] + (c1[1] - c0[1]) * t]; });
sh.face([...e0, ...tear, ...[...e1].reverse()]);
sh.stroke("main", e0);
sh.stroke("main", e1);
sh.stroke("main", tear, false, 1.9);

const n = nameAt(VAULT);
writeSheet("vault", "The disk: an iron chest with one crank", sh, {
  lbl: [mono(n.disk[0] + 3, n.disk[1] + 9, "DISK", { anchor: "middle", size: 28, ls: 8, weight: 600 })],
});
