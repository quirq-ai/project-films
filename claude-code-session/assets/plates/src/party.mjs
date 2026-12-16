// party: THE FOLDER YOU ARE WORKING IN. Five small files, and the place of the page that is not
// written yet. The check is three wheels that mesh, one beside each link of the page; a wire goes
// from each wheel to the file its link points to. Keyed: each file, the empty place, the page,
// the wheels and the wires.
//
//   node assets/plates/src/party.mjs

import { line, path_, ticks, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { dashedBox, foldHatch, gears, smallFile } from "./objects.mjs";
import { CHECK, FILE, FILES, FOLDER, LINKS, PAGE } from "./party-geo.mjs";

const { x, y, w, h, tab } = FOLDER, th = 36;
const con = [ticks(x + 8, y + h + 18, x + w - 8, y + h + 18, 70, 4, 5, 1)];
const main = [path_(`M${P(x, y + th)}L${P(x, y + 10)}Q${P(x, y)} ${P(x + 10, y)}L${P(x + tab - 22, y)}Q${P(x + tab - 10, y)} ${P(x + tab - 4, y + 10)}L${P(x + tab + 10, y + th)}L${P(x + w - 10, y + th)}Q${P(x + w, y + th)} ${P(x + w, y + th + 10)}L${P(x + w, y + h - 10)}Q${P(x + w, y + h)} ${P(x + w - 10, y + h)}L${P(x + 10, y + h)}Q${P(x, y + h)} ${P(x, y + h - 10)}Z`)];
const det = [line(x + 6, y + th + 8, x + w - 6, y + th + 8), path_(`M${P(x + w + 6, y + th + 18)}L${P(x + w + 6, y + h + 6)}L${P(x + 18, y + h + 6)}`)];
writePlate("party", "The folder", { con, main, det });

const f = PAGE.fold, px = PAGE.x, py = PAGE.y, pw = PAGE.w, ph = PAGE.h;
const page = [path_(`M${P(px, py)}L${P(px + pw - f, py)}L${P(px + pw, py + f)}L${P(px + pw, py + ph)}L${P(px, py + ph)}Z`), path_(`M${P(px + pw - f, py)}L${P(px + pw - f, py + f)}L${P(px + pw, py + f)}`)];
const pageDet = [path_(`M${P(px + pw + 5, py + f + 8)}L${P(px + pw + 5, py + ph + 5)}L${P(px + 12, py + ph + 5)}`), foldHatch(px + pw - f, py, f)];
const g = gears(CHECK.x, CHECK.y, CHECK.r, { n: CHECK.n, dx: 0, dy: 1 });
const keyed = {};
FILES.forEach((name, i) => { const q = smallFile(FILE.x, FILE.y + i * FILE.pitch, FILE.w, FILE.h, i + 2, 3); keyed[`f${i}`] = { w: 2.2, items: [...q.main, ...q.det] }; });
keyed.place = { w: 2.2, items: [dashedBox(px, py, pw, ph, 16, 11)] };
keyed.page = { w: 2.8, items: page };
keyed.page2 = { w: 1.3, items: pageDet };
keyed.post = { w: 2, items: [path_(`M${P(CHECK.x, LINKS[0] - 48)}L${P(CHECK.x, LINKS[0])}M${P(CHECK.x, LINKS[2])}L${P(CHECK.x, LINKS[2] + 48)}`)] };
g.forEach((q, i) => { keyed[`g${i}`] = { w: 2, items: [...q.main, ...q.det] }; });
LINKS.forEach((ly, i) => { const fy = FILE.y + (i + 1) * FILE.pitch + FILE.h / 2, x0 = CHECK.x + CHECK.r + 10, x1 = FILE.x - 10; keyed[`w${i}`] = { w: 2, items: [path_(`M${P(x0, ly)}C${P(x0 + 34, ly)} ${P(x1 - 34, fy)} ${P(x1, fy)}`)] }; });
appendKeyed("party", keyed);
