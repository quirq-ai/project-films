// pins: PINNED, NOT COPIED. How Euler knows each app (FACTS.md, How it knows each app). Three
// rows, one per app, in four columns: the app's own repository (a git line of commits), the pin
// in infra/repo.toml (its real digest), setup (app/<id> plus Euler's adapter patch), and the
// build named in euler.workspace.json (its real command and output folder). The base layers
// draw the stations; the scene reveals keyed groups on its words:
//   K-copy  the two brackets under the columns ("copy")
//   K-pin   the pin arrows from each card to its commit, the rings and short hashes ("pins")
//   K-man   the manifest's name ringed ("manifest")
//   K-build the build arrows and each output ("build")
// A row's commit ring sits where main stands relative to the pin on 10 Dec 2026: Innernet's
// and Instants' main are ahead of their pins, Quitter's pin is its main (FACTS.md).
//
//   node assets/plates/src/pins.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, file, folder, register, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { gitLine } from "./glyphs.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const ROWS = [
  { id: "innernet", y: 310, digest: "4e9becef", short: "4e9bece", pin: 3, build: "next build", out: ".next-euler/" },
  { id: "quitter", y: 490, digest: "f4ac9ca1", short: "f4ac9ca", pin: 5, build: "vite build", out: "dist-euler/" },
  { id: "instants", y: 670, digest: "d89db798", short: "d89db79", pin: 4, build: "next build", out: ".next-euler/" },
];
const COL = { A: [80, 440], B: [540, 840], C: [930, 1130], D: [1240, 1540] };
const mid = (c) => (COL[c][0] + COL[c][1]) / 2;

// ---------------------------------------------------------------- construction
for (const c of ["A", "B", "C", "D"]) con.push(centreLine(mid(c), 222, mid(c), 756, [18, 8, 3, 8]));
con.push(line(70, 206, 1550, 206));
con.push(ticks(70, 206, 1550, 206, 74, 5, 5, -1));
for (const r of ROWS) con.push(centreLine(60, r.y, 1560, r.y, [6, 14]));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- column heads
const heads = [
  ["A", "ITS OWN REPOSITORY", "github.com/quirq-ai/<app>"],
  ["B", "THE PIN", "infra/repo.toml"],
  ["C", "SETUP", "copy + adapter"],
  ["D", "THE BUILD", "euler.workspace.json"],
];
for (const [c, h, s] of heads) {
  lbl.push(mono(mid(c), 160, h, { anchor: "middle", size: 19, ls: 3 }));
  lbl.push(mono(mid(c), 190, s, { anchor: "middle", size: 16, ls: 0.5 }));
}

// ---------------------------------------------------------------- the rows
const keyed = { copy: { w: 2.2, items: [] }, pin: { w: 3, items: [] }, man: { w: 2.6, items: [] }, build: { w: 2.6, items: [] } };
for (const r of ROWS) {
  const { y } = r;
  // A: the app's own repository, a line of commits ending at main
  const g = gitLine(100, 400, y, 6, 8);
  main.push(...g.main);
  det.push(...g.det);
  lbl.push(mono(80, y - 40, `quirq-ai/${r.id}`, { size: 19, ls: 0.5 }));
  lbl.push(mono(452, y + 31, "main", { size: 15, ls: 1 }));
  const px = g.xs[r.pin];
  // B: the pin, a card with its two real lines from infra/repo.toml
  main.push(file(COL.B[0], y - 48, 300, 96, 0.1));
  lbl.push(mono(COL.B[0] + 20, y - 10, `[deps.${r.id}]`, { size: 17, ls: 0 }));
  lbl.push(mono(COL.B[0] + 20, y + 22, `digest = "git:${r.digest}…"`, { size: 17, ls: 0 }));
  // B to C: qq sync fetches the pin, setup copies it in
  det.push(path_(`M${P(COL.B[1] + 12, y)}L${P(COL.C[0] - 12, y)}` + arrowHead(COL.C[0] - 12, y, 0, 11)));
  // C: app/<id>, the pinned files plus the adapter patch
  main.push(folder(COL.C[0], y - 44, 200, 88));
  lbl.push(mono(COL.C[0] + 18, y + 14, `app/${r.id}`, { size: 17, ls: 0 }));
  lbl.push(mono(COL.C[0] + 4, y + 70, `+ adapters/${r.id}.patch`, { size: 15, ls: 0 }));
  // D: the build output box
  main.push(rect(COL.D[0], y - 44, 300, 88, 10));
  det.push(line(COL.D[0] + 10, y + 52, COL.D[1] - 10, y + 52));
  det.push(line(COL.D[0] + 20, y + 60, COL.D[1] - 20, y + 60));

  // K-pin: the pin names one commit of the app's own repository
  keyed.pin.items.push(circle(px, y, 17));
  keyed.pin.items.push(path_(`M${P(COL.B[0] - 8, y - 24)}Q${P((COL.B[0] + px) / 2 + 30, y - 78)} ${P(px + 10, y - 20)}` + arrowHead(px + 10, y - 20, Math.atan2(-20 + 78, px + 10 - ((COL.B[0] + px) / 2 + 30)), 11)));
  keyed.pin.items.push(mono(px, y + 44, r.short, { anchor: "middle", size: 17, ls: 0.5, weight: 600 }));
  // K-build: npm run build, with the manifest's command and output
  keyed.build.items.push(path_(`M${P(COL.C[1] + 22, y)}L${P(COL.D[0] - 12, y)}` + arrowHead(COL.D[0] - 12, y, 0, 11)));
  keyed.build.items.push(mono(COL.D[0] + 22, y - 8, r.build, { size: 18, ls: 0 }));
  keyed.build.items.push(mono(COL.D[0] + 22, y + 24, r.out, { size: 18, ls: 0, weight: 600 }));
}
// the two commands over the arrows, once
lbl.push(mono((COL.B[1] + COL.C[0]) / 2, 238, "qq sync", { anchor: "middle", size: 15, ls: 0.5 }));
lbl.push(mono((COL.B[1] + COL.C[0]) / 2, 258, "npm run setup", { anchor: "middle", size: 15, ls: 0.5 }));

// K-man: the manifest named in the build column's head
keyed.man.items.push(rect(mid("D") - 128, 170, 256, 30, 15));
keyed.build.items.push(mono((COL.C[1] + COL.D[0]) / 2, 248, "npm run build", { anchor: "middle", size: 15, ls: 0.5 }));

// K-copy: what lives where
keyed.copy.items.push(path_(`M${P(COL.A[0], 776)}L${P(COL.A[0], 790)}L${P(COL.A[1] + 40, 790)}L${P(COL.A[1] + 40, 776)}`));
keyed.copy.items.push(note(mid("A") + 20, 830, "the code stays in each app's repository", { anchor: "middle", size: 23 }));
keyed.copy.items.push(path_(`M${P(COL.B[0], 776)}L${P(COL.B[0], 790)}L${P(COL.D[1], 790)}L${P(COL.D[1], 776)}`));
keyed.copy.items.push(note((COL.B[0] + COL.D[1]) / 2, 830, "quirq-ai/euler keeps pins, adapters and a manifest", { anchor: "middle", size: 23 }));

writePlate("pins", "Pinned, not copied: each app's repository, its pin, setup and build", { con, main, det, acc, lbl });
appendKeyed("pins", keyed);
