// The quay: the film's one drawing. Three houses stand side by side behind their fences, each
// with a window wide enough for an open ledger, and container 7 stands on the stones in front
// of whoever owns it. It comes back in frames 01, 02, 05, 11, 12 and 21, so every part is a
// group of its own (a key ending in d is the same part's fine work):
//   hg hr hi   the houses (grower, roaster, importer)     ng nr ni   their name boards' text
//   bg br bi   the ledger in each window                  og or oi   its line: 7, and the owner
//   wg wr wi   the window lit, for the night              fence      between the houses
//   boxg boxr  container 7 before the grower, the roaster kiosk      the ordering service
//   ask        the one record nobody has yet
import { display, line, mono, note, path_, rand, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { book, container, emblem, fence, fingerprint, house, pen, range, sheet, WIN } from "./parts.mjs";

export const AT = { grower: 250, roaster: 800, importer: 1350 };
export const GROUND = 572;
export const EDGE = 776; // the quay's edge
export const BOOKY = GROUND + WIN.y + WIN.h / 2 + 2;
export const KIOSK = 1132;
const p = pen();

// ------------------------------------------------------------------ the ground they share
const main = [line(-130, GROUND, 1730, GROUND), p.path(`M-130 ${EDGE}H1730`), p.path(`M-130 ${EDGE + 11}H1730`)];
const det = [];
// a kerb of cut stones along the fronts
det.push(line(-130, GROUND + 17, 1730, GROUND + 17));
let joints = "";
for (let i = 0; i < 38; i++) joints += `M${-104 + i * 48.6} ${GROUND + 2}V${GROUND + 15}`;
det.push(path_(joints));
// the quay wall, and the water under it
let stones = "";
for (const [r, y] of [EDGE + 11, EDGE + 32].entries()) for (let x = -130 + (r % 2) * 46; x < 1730; x += 92) stones += `M${x} ${y}V${y + 21}`;
det.push(path_(stones), line(-130, EDGE + 32, 1730, EDGE + 32));
main.push(line(-130, EDGE + 53, 1730, EDGE + 53));
let water = "";
for (let i = 0; i < 30; i++) {
  const x = -110 + i * 62 + rand(i, 1) * 22, y = EDGE + 62 + (i % 2) * 7, w = 22 + rand(i, 2) * 16;
  water += `M${x.toFixed(1)} ${y}Q${(x + w / 2).toFixed(1)} ${y - 5} ${(x + w).toFixed(1)} ${y}`;
}
det.push(path_(water));
// bollards
for (const x of [-60, 1660]) main.push(p.path(`M${x - 13} ${EDGE}V${EDGE - 24}H${x + 13}V${EDGE}`), p.path(`M${x - 19} ${EDGE - 24}C${x - 19} ${EDGE - 38} ${x + 19} ${EDGE - 38} ${x + 19} ${EDGE - 24}Z`));

writePlate("quay", "Three houses on one quay, each with its own ledger", { con: [], main, det, acc: [], lbl: [] });

// ------------------------------------------------------------------ the parts
const G = {};
const add = (key, w, items) => { G[key] = { w, items }; };
const solid = (items) => items.map((x) => x.replace("<path ", '<path class="solid" '));
const ids = { grower: "g", roaster: "r", importer: "i" };

const f1 = fence(440, 610, GROUND), f2 = fence(990, 1170, GROUND);
add("fenced", 1.2, [...f1.det, ...f2.det]);
add("fence", 2, [...f1.main, ...f2.main]);

for (const [who, x] of Object.entries(AT)) {
  const k = ids[who], h = house(who, x, GROUND);
  add(`h${k}d`, 1.25, [...solid(h.solid), ...h.det]);
  add(`h${k}`, 2.6, h.main);
  add(`n${k}`, 0, h.lbl);
  add(`w${k}`, 0, [`<rect x="${x + WIN.x}" y="${GROUND + WIN.y}" width="${WIN.w}" height="${WIN.h}" stroke="none" class="lit"/>`]);
  const b = book(x, BOOKY, 270, 138, { at: [-42, 33, 49], stack: 2 });
  add(`b${k}d`, 1.1, [...solid(b.main.slice(0, 2)), ...b.det]);
  add(`b${k}`, 2.2, b.main);
  // the line every ledger starts with: the thing on the left page, its owner on the right
  add(`o${k}`, 0, [display(x - 64, BOOKY + 27, "7", { anchor: "middle", size: 86 }), note(x + 66, BOOKY + 22, "grower", { anchor: "middle", size: 37 })]);
  add(`s${k}`, 0, [display(x - 64, BOOKY + 27, "7", { anchor: "middle", size: 86 }), note(x + 66, BOOKY + 22, "roaster", { anchor: "middle", size: 37 })]);
  // what the night shows through the window: the price, or only its fingerprint
  add(`p${k}`, 0, [display(x, BOOKY + 18, "$128,640.00", { anchor: "middle", size: 55 })]);
  add(`f${k}`, 0, [mono(x, BOOKY + 8, "73e02810...", { anchor: "middle", size: 34, ls: 0, weight: 500 })]);
  add(`u${k}`, 0, [mono(x, BOOKY - 12, "73e02810...", { anchor: "middle", size: 30, ls: 0, weight: 500 })]);
  add(`q${k}`, 0, [display(x, BOOKY + 43, "$128,640.00", { anchor: "middle", size: 50 })]);
  add(`a${k}`, 3.4, b.main.slice(0, 2));
}
for (const who of ["grower", "roaster"]) {
  const c = container(AT[who] - 190, EDGE - 22, 1), k = `box${ids[who]}`;
  add(`${k}d`, 1.2, [...solid(c.solid), ...c.det]);
  add(k, 2.6, [...c.main, ...c.lbl]);
}

// the ordering service: a small office on the stones, between the houses
{
  const q = pen(KIOSK, EDGE - 8), R = 108;
  add("kioskd", 1.25, [
    ...solid([q.path(`M${-R} 0V-146H${-R - 14}L-66 -180H-32V-200C-32 -216 32 -216 32 -200V-180H66L${R + 14} -146H${R}V0Z`)]),
    q.rect(-R + 9, -128, 2 * R - 18, 92), q.path(`M${-R} -8H${R}`), path_(range(-R + 10, R - 10, 14).map((x) => q.d(`M${x} -30V-12`)).join("")),
    q.path("M-76 -156H76"), path_(range(-60, 60, 15).map((x) => q.d(`M${x} -176L${x * 1.25} -160`)).join("")), q.path("M0 -212V-232H24L18 -225L24 -218H0"),
  ]);
  add("kiosk", 2.6, [q.path(`M${-R} 0V-146M${R} -146V0M${-R} 0H${R}`), q.rect(-R + 16, -121, 2 * R - 32, 78), q.path(`M${-R - 14} -146H${R + 14}L66 -180H-66Z`), q.path("M-32 -180V-198C-32 -216 32 -216 32 -198V-180"), ...emblem(q, "service", 0, -196, 11)]);
  add("wk", 0, [`<rect x="${KIOSK - R + 16}" y="${EDGE - 8 - 121}" width="${2 * R - 32}" height="78" stroke="none" class="lit"/>`]);
}

// the price in the service's window
add("pk", 0, [display(KIOSK, EDGE - 8 - 121 + 52, "$128,640.00", { anchor: "middle", size: 39 })]);
add("fk", 0, [mono(KIOSK, EDGE - 8 - 121 + 49, "73e02810...", { anchor: "middle", size: 25, ls: 0, weight: 500 })]);

add("kn", 0, [mono(KIOSK + 138, 690, "ORDERING", { size: 20, ls: 4, weight: 500 }), mono(KIOSK + 138, 718, "SERVICE", { size: 20, ls: 4, weight: 500 })]);

// the night's second half: the same record in every book, its hash where the price was, and the
// price itself on a slip of paper that only two of them keep on the sill
for (const [who, x] of Object.entries(AT)) {
  const k = ids[who], y = BOOKY + 52;
  add(`v${k}`, 2.6, [`<rect class="solid" x="${x - 124}" y="${y}" width="248" height="56" rx="3"/>`, `<rect x="${x - 124}" y="${y}" width="248" height="56" rx="3"/>`, display(x, y + 43, "$128,640.00", { anchor: "middle", size: 48 })]);
  add(`r${k}`, 0, [mono(x, BOOKY + 36, "73e02810...", { anchor: "middle", size: 34, ls: 0, weight: 500 })]);
}
add("xi", 4.6, [line(AT.importer - 112, BOOKY + 27, AT.importer + 112, BOOKY + 27)]);
add("finger", 2.4, fingerprint(26, 684, 82));

// the other two have only the grower's book to look at
const head = (x, y) => `M${x + 13} ${y - 7}L${x} ${y}L${x + 13} ${y + 7}`;
add("lookr", 2.6, [path_(`M${AT.roaster} 598H556C500 598 494 458 412 458${head(412, 458)}`)]);
add("looki", 2.6, [path_(`M${AT.importer} 612H542C482 612 476 478 412 478${head(412, 478)}`)]);
add("what", 0, [display(AT.roaster, BOOKY + 42, "?", { anchor: "middle", size: 128 }), display(AT.importer, BOOKY + 42, "?", { anchor: "middle", size: 128 })]);

// the private way: a tube from the grower's house to the roaster's, over the fence
{
  const y = 420, x1 = AT.grower + 190, x2 = AT.roaster - 190;
  add("tubed", 1.3, [p.path(`M${x1} ${y - 5}H${x2}`), p.path(`M${x1 + 34} ${y - 13}V${y + 13}M${x1 + 85} ${y - 13}V${y + 13}M${x1 + 136} ${y - 13}V${y + 13}`)]);
  add("cap", 3, [p.path(`M${x1 + 12} ${y - 8}H${x1 + 44}Q${x1 + 52} ${y - 8} ${x1 + 52} ${y}Q${x1 + 52} ${y + 8} ${x1 + 44} ${y + 8}H${x1 + 12}Q${x1 + 4} ${y + 8} ${x1 + 4} ${y}Q${x1 + 4} ${y - 8} ${x1 + 12} ${y - 8}Z`)]);
  add("cost", 0, [display((x1 + x2) / 2, y - 34, "$128,640.00", { anchor: "middle", size: 37 })]);
  add("tube", 3, [p.path(`M${x1} ${y - 13}H${x2}`), p.path(`M${x1} ${y + 13}H${x2}`), p.path(`M${x1} ${y - 22}V${y + 22}`), p.path(`M${x2} ${y - 22}V${y + 22}`)]);
}

// the bill of sale, lying on the stones before the roaster
{
  const x = 574, y = 606, w = 384, h = 152, b = sheet(x, y, w, h, { fold: 24, head: 40 });
  add("billd", 1.25, [...solid(b.main), ...b.det]);
  add("bill", 2.6, b.main);
  add("billt", 0, [mono(x + 18, y + 27, "BILL OF SALE", { size: 20, ls: 4, weight: 500 })]);
  add("bill1", 0, [mono(x + 18, y + 80, "container 7", { size: 25, ls: 0 })]);
  add("bill2", 0, [mono(x + 18, y + 122, "grower -> roaster", { size: 25, ls: 0, weight: 500 })]);
}

// the one record they would all have to share: a book that is not there
{
  const b = book(800, 676, 250, 132, { rules: 0, stack: 0 });
  add("ask", 3, b.main);
}

appendKeyed("quay", G);
