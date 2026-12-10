// build: THE SITE. From a snapshot commit to wiki.quirq.dev. Left, the bot's commit on main
// (33aaa76, 9 Dec 2026 19:32 UTC). Middle, the Vercel build (vercel.json:3-6): npm ci, then
// npm run build, which is astro build && pagefind --site dist (package.json:11): Astro writes
// every article as static HTML (astro.config.mjs:11, output 'static'), Pagefind writes a static
// search index. Right, dist served as files, with what the site does not need (WEBSITE.md:21):
// no server function, no database, no sign-in. The timing note is the newest commit of the
// clone, ecf8a46, from its Vercel statuses on GitHub. Keyed groups land on the words.
//
//   node assets/plates/src/build.mjs

import { line, circle, ellipse, rect, path_, P, arrow, arrowHead, folder, file, writing, mono, note, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- 1. the commit
const BY = 300, CX = [130, 200, 270, 340];
lbl.push(mono(100, 150, "A SNAPSHOT COMMIT", { size: 18, ls: 4, weight: 600 }));
main.push(line(100, BY, 420, BY));
CX.forEach((x) => main.push(circle(x, BY, 13)));
lbl.push(mono(100, BY - 40, "main", { size: 17, ls: 1 }));
lbl.push(mono(100, BY + 60, "[wiki-bot] regenerate", { size: 17, ls: 0 }));
lbl.push(mono(100, BY + 84, "org wiki snapshot", { size: 17, ls: 0 }));
lbl.push(mono(100, BY + 116, "github-actions[bot]", { size: 15, ls: 0 }));
lbl.push(mono(100, BY + 140, "33aaa76 · 9 DEC, 19:32 UTC", { size: 15, ls: 1 }));

// ---------------------------------------------------------------- 2. the build
const VX = 500, VY = 190, VW = 520, VH = 440;
lbl.push(mono(VX, 150, "VERCEL BUILDS IT", { size: 18, ls: 4, weight: 600 }));
main.push(rect(VX, VY, VW, VH, 14));
lbl.push(mono(VX + 30, VY + 50, "npm ci", { size: 19, ls: 0.5 }));
det.push(line(VX + 20, VY + 72, VX + VW - 20, VY + 72));
lbl.push(mono(VX + 30, VY + 112, "npm run build", { size: 20, ls: 0.5, weight: 600 }));
lbl.push(mono(VX + 30, VY + 142, "= astro build && pagefind --site dist", { size: 16, ls: 0 }));
// the two halves of the build, side by side
const AX = VX + 40, PX2 = VX + 290, OY = VY + 200;
main.push(rect(AX, OY, 200, 190, 10));
main.push(rect(PX2, OY, 200, 190, 10));
lbl.push(mono(AX + 100, OY + 34, "astro build", { anchor: "middle", size: 17, ls: 0.5, weight: 600 }));
lbl.push(mono(PX2 + 100, OY + 34, "pagefind", { anchor: "middle", size: 17, ls: 0.5, weight: 600 }));
// static pages: a small stack of files
for (let i = 0; i < 3; i++) det.push(file(AX + 56 + i * 16, OY + 50 + (2 - i) * 10, 60, 72));
// the search index: a lens over ruled lines
det.push(writing(PX2 + 46, OY + 74, 108, 5, 15, 9));
det.push(circle(PX2 + 128, OY + 112, 26));
det.push(path_(`M${P(PX2 + 147, OY + 131)}L${P(PX2 + 168, OY + 152)}`));
// out to dist
det.push(arrow(AX + 100, OY + 196, AX + 100, VY + VH + 52, 11));
det.push(arrow(PX2 + 100, OY + 196, PX2 + 100, VY + VH + 52, 11));
main.push(folder(VX + VW / 2 - 60, VY + VH + 62, 120, 90));
lbl.push(mono(VX + VW / 2, VY + VH + 182, "dist/", { anchor: "middle", size: 19, ls: 1 }));

// ---------------------------------------------------------------- 3. served as files
const SX = 1180, SY = 330;
lbl.push(mono(1090, 150, "SERVED AS FILES", { size: 18, ls: 4, weight: 600 }));
main.push(circle(SX + 150, SY, 92));
det.push(ellipse(SX + 150, SY, 38, 92));
det.push(ellipse(SX + 150, SY, 74, 92));
det.push(line(SX + 58, SY, SX + 242, SY));
det.push(path_(`M${P(SX + 72, SY - 46)}Q${P(SX + 150, SY - 62)} ${P(SX + 228, SY - 46)}M${P(SX + 72, SY + 46)}Q${P(SX + 150, SY + 62)} ${P(SX + 228, SY + 46)}`));
lbl.push(mono(SX + 150, SY + 134, "wiki.quirq.dev", { anchor: "middle", size: 21, ls: 1, weight: 600 }));
// dist out to the address: right, up past the list of what it does without, into the globe
det.push(path_(`M${P(VX + VW / 2 + 66, VY + VH + 108)}L${P(1030, VY + VH + 108)}Q${P(1052, VY + VH + 108)} ${P(1052, VY + VH + 86)}L${P(1052, SY + 22)}Q${P(1052, SY)} ${P(1074, SY)}L${P(SX + 46, SY)}` + arrowHead(SX + 46, SY, 0, 12)));
// what it does without
const NO = [["server function", 580], ["database", 630], ["sign-in", 680]];
lbl.push(mono(1090, 534, "NOT NEEDED", { size: 15, ls: 3, weight: 600 }));
NO.forEach(([s, y]) => lbl.push(mono(1090, y, s, { size: 18, ls: 1 })));

writePlate("build", "The site: a snapshot commit, the Vercel build, static files on wiki.quirq.dev", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
// a strike through each item, as long as the item (18 px JetBrains Mono, letter spacing 1)
const strike = (y, s) => path_(`M${P(1084, y - 6)}L${P(1096 + s.length * 11.8, y - 6)}`);
appendKeyed("build", {
  // the commit lands, and starts the build
  1: { w: 3.2, items: [circle(410, BY, 17), circle(410, BY, 6), arrow(434, BY, VX - 10, BY, 13)] },
  // static pages
  2: { w: 3.2, items: [rect(AX - 8, OY - 8, 216, 206, 14), mono(AX + 100, OY + 176, "static HTML", { anchor: "middle", size: 15, ls: 1 })] },
  // a search index
  3: { w: 3.2, items: [rect(PX2 - 8, OY - 8, 216, 206, 14), mono(PX2 + 100, OY + 176, "search index", { anchor: "middle", size: 15, ls: 1 })] },
  // and no database
  4: {
    w: 3,
    items: [
      strike(580, "server function"), strike(630, "database"), strike(680, "sign-in"),
      ellipse(1430, 600, 44, 13), path_(`M${P(1386, 600)}L${P(1386, 670)}A44 13 0 0 0 ${P(1474, 670)}L${P(1474, 600)}`), path_(`M${P(1386, 635)}A44 13 0 0 0 ${P(1474, 635)}`),
      path_(`M${P(1370, 692)}L${P(1490, 578)}`),
    ],
  },
  // how quickly: the newest commit of the clone
  5: { w: 2, items: [mono(1090, 760, "ecf8a46 COMMITTED 21:45:48 UTC", { size: 15, ls: 1 }), mono(1090, 786, "LIVE AT 21:46:37, 49 S LATER", { size: 15, ls: 1, weight: 600 })] },
});
