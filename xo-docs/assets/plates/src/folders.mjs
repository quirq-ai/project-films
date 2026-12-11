// folders: THREE FOLDERS, FOUR TABS. How the site is laid out (FACTS.md, "How it is laid out"):
// three folders of MDX (source.config.ts) become the four tabs of the top bar, and every page
// is one small sheet on its tab's shelf, counted from the live sitemap on 11 Dec 2026: Guides
// 110, Launchpad 26, Space API Reference 15, Research 33, 184 in all. The folders and four empty
// shelves engrave first; each tab (its arrow, its sheets, its name and count) is a keyed group
// the scene draws on the word that names it; the total (K-5) closes the plate in the accent.
//
//   node assets/plates/src/folders.mjs

import { W, H, rect, path_, centreLine, ticks, writing, register, mono, note, writePlate, folder, curveArrow, arrow, dimLine } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- geometry
const FX = 100, FW = 290, FC = FX + FW / 2; // folders
const SX = 692, SR = 1523; // shelves, left and right
const PITCH = 37, GW = 26, ROW = 38, GH = 30, PER = 22;
const SHELVES = [
  { key: 1, name: "GUIDES", n: 110, top: 136, note: "five sidebar sections" },
  { key: 2, name: "LAUNCHPAD", n: 26, top: 388, note: "a sidebar of its own" },
  { key: 3, name: "SPACE API REFERENCE", n: 15, top: 526, note: "with an interactive explorer" },
  { key: 4, name: "RESEARCH", n: 33, top: 626, note: "32 articles, 3 tracks" },
];
for (const s of SHELVES) {
  s.rows = Math.ceil(s.n / PER);
  s.bot = s.top + 10 + s.rows * ROW;
  s.mid = (s.top + s.bot) / 2;
}

// ---------------------------------------------------------------- construction
con.push(centreLine(FC, 150, FC, 760));
con.push(centreLine(SX - 30, 110, SX - 30, 724));
con.push(centreLine(FX, 760, SX - 30, 760));
con.push(ticks(FX, 760, SX - 60, 760, 16, 5, 4, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the three folders
const FOLDERS = [
  { path: "content/docs", n: "136 MDX files", y: 196, h: 206 },
  { path: "content/api", n: "15 MDX files", y: 494, h: 112 },
  { path: "content/research", n: "33 MDX files", y: 626, h: 112 },
];
for (const f of FOLDERS) {
  main.push(folder(FX, f.y, FW, f.h));
}
// the big folder shows a few of its pages as ruled sheets
for (let i = 0; i < 3; i++) det.push(rect(FX + 40 + i * 74, 236, 58, 72, 4));
for (let i = 0; i < 3; i++) det.push(writing(FX + 50 + i * 74, 256, 38, 3, 14, i + 2));
lbl.push(mono(FC, 352, "content/docs", { anchor: "middle", size: 22, ls: 1 }));
lbl.push(note(FC, 384, "136 MDX files", { anchor: "middle", size: 23 }));
lbl.push(mono(FC, 552, "content/api", { anchor: "middle", size: 22, ls: 1 }));
lbl.push(note(FC, 584, "15 MDX files", { anchor: "middle", size: 23 }));
lbl.push(mono(FC, 684, "content/research", { anchor: "middle", size: 22, ls: 1 }));
lbl.push(note(FC, 716, "33 MDX files", { anchor: "middle", size: 23 }));

// ---------------------------------------------------------------- the four shelves (the tabs, empty)
for (const s of SHELVES) main.push(rect(SX, s.top, SR - SX, s.bot - s.top, 10));

// ---------------------------------------------------------------- keyed: each tab fills on its word
const sheets = (s) => {
  const out = [];
  for (let i = 0; i < s.n; i++) {
    const r = Math.floor(i / PER), c = i % PER;
    out.push(rect(SX + 14 + c * PITCH, s.top + 10 + r * ROW + (ROW - GH) / 2, GW, GH, 2.5));
  }
  return out;
};
const title = (s) => [
  mono(SX, s.top - 16, s.name, { size: 22, ls: 4 }),
  mono(SR, s.top - 16, `${s.n} PAGES`, { anchor: "end", size: 22, ls: 3 }),
];
const notes = (s, x) => note(x, s.top - 16, s.note, { size: 22 });
const groups = {
  1: { w: 1.5, items: [curveArrow(FX + FW + 8, 262, 540, 230, SX - 12, SHELVES[0].mid, 12), ...sheets(SHELVES[0]), ...title(SHELVES[0]), notes(SHELVES[0], 830)] },
  2: { w: 1.5, items: [curveArrow(FX + FW + 8, 340, 540, 420, SX - 12, SHELVES[1].mid, 12), ...sheets(SHELVES[1]), ...title(SHELVES[1]), notes(SHELVES[1], 870)] },
  3: { w: 1.5, items: [arrow(FX + FW + 8, 548, SX - 12, SHELVES[2].mid, 12), ...sheets(SHELVES[2]), ...title(SHELVES[2]), notes(SHELVES[2], 1046)] },
  4: { w: 1.5, items: [arrow(FX + FW + 8, 682, SX - 12, SHELVES[3].mid, 12), ...sheets(SHELVES[3]), ...title(SHELVES[3]), notes(SHELVES[3], 860)] },
  5: { w: 2.6, items: [dimLine(SX, 782, SR, 782), mono((SX + SR) / 2, 826, "184 PAGES · FOUR TABS", { anchor: "middle", size: 24, ls: 4 })] },
};

writePlate("folders", "Three folders of MDX make the four tabs; one sheet per page, from the live sitemap", { con, main, det, acc, lbl });
appendKeyed("folders", groups);
