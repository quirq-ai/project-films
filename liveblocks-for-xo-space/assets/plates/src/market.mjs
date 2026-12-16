// market: the film's own sheet. The night market's building, cut open from the side, the way an architect
// draws it: where the cut goes through a wall, the wall is hatched. On the left the workshop with three
// benches, in the middle the office with the book and the pen. On the right there is open ground today,
// and a hall that is only proposed: dashed, with nothing in its walls.
import { ME, at, box, dbox, dcurve, dpoly, dring, g, mono, p, points, poly, r1, raw, rbox, ring, shade, shadeBox, walk, writeSheet } from "./kit.mjs";
import { book, chain, clock, cone, desk, lamp, laptop, markAt, mark, pen, person, phone, rays, rows, work } from "./parts.mjs";
import { BENCH, BOARD, BOOK, FLOOR, HALL, OFFICE, PEN, SCREENS, SIT, WORK } from "./market-geo.mjs";

const M = ME, parts = {};

// ---------------------------------------------------------------- the workshop
const ws = [];
// a flat roof, and over each bench a small glass house that lets the day in (no saw-tooth roof: Blink has one)
for (const cx of [BENCH.poster, BENCH.map, BENCH.letters]) {
  const w = 66, y = WORK.eave, k = y - 30, t = y - 66, at3 = (u) => [cx - w + 2 * w * u, k - (k - t) * (1 - Math.abs(2 * u - 1))];
  ws.push(poly(M, [[cx - w, y], [cx - w, k], [cx, t], [cx + w, k], [cx + w, y]], 2, "bg"));
  ws.push(p(M, [1 / 6, 2 / 6, 3 / 6, 4 / 6, 5 / 6].map((u) => `M${r1(at3(u)[0])} ${r1(at3(u)[1])}L${r1(at3(u)[0])} ${y}`).join("") + `M${cx - w} ${k}L${cx + w} ${k}`, 1));
  ws.push(p(M, `M${cx - w - 9} ${r1(k + 5)}L${cx} ${t - 6}L${cx + w + 9} ${r1(k + 5)}`, 2.6), p(M, `M${cx} ${t - 6}L${cx} ${t - 14}`, 1.8));
}
const beam = [WORK.x0, WORK.eave, WORK.x1 - WORK.x0, 11];
ws.push(box(M, ...beam, 2, "bg"), shadeBox(M, ...beam, 6, -45, 0.9));
const wall = (x, y0, y1, w = 14) => [box(M, x, y0, w, y1 - y0, 2.2, "bg"), shadeBox(M, x, y0, w, y1 - y0, 6, -45, 0.9)];
ws.push(...wall(WORK.x0, WORK.eave + 11, FLOOR));
parts.workshop = ws;

// ---------------------------------------------------------------- the office
const of = [], { mid, eave, peak, win } = OFFICE, hang = 18;
const roofL = [[mid, peak], [OFFICE.x0 - hang, eave + 8], [OFFICE.x0 - hang + 18, eave + 8], [mid, peak + 15]], roofR = [[mid, peak], [OFFICE.x1 + hang, eave + 8], [OFFICE.x1 + hang - 18, eave + 8], [mid, peak + 15]];
of.push(...wall(OFFICE.x0, eave + 4, win[0]), ...wall(OFFICE.x0, win[1], FLOOR), ...wall(OFFICE.x1 - 14, eave + 4, win[0]), ...wall(OFFICE.x1 - 14, win[1], FLOOR));
for (const x of [OFFICE.x0, OFFICE.x1 - 14]) of.push(box(M, x - 7, win[1] - 6, 28, 6, 1.6, "bg"), box(M, x - 5, win[0], 24, 5, 1.4, "bg"));
of.push(poly(M, roofL, 2.2, "bg"), poly(M, roofR, 2.2, "bg"), shade(M, roofL, 6, -45, 0.9), shade(M, roofR, 6, -45, 0.9));
of.push(p(M, `M${mid} ${peak}L${mid} ${peak - 17}`, 1.8), ring(M, mid, peak - 21, 4.5, 4.5, 1.6, "k"));
of.push(p(M, `M${mid - 52} 384L${mid - 52} 396M${mid + 52} 384L${mid + 52} 396`, 1.2), rbox(M, mid - 70, 396, 140, 30, 3, 1.8, "pa"), mono(M, mid, 416.5, "XO SPACE", 17, { anchor: "middle", weight: 600, ls: 2.4 }));
parts.office = of;

// ---------------------------------------------------------------- the floor, cut
const slab = [WORK.x0 - 12, FLOOR, OFFICE.x1 + 12 - (WORK.x0 - 12), 15];
parts.floor = [box(M, ...slab, 2.4, "bg"), shadeBox(M, ...slab, 6, -45, 0.9), p(M, `M${OFFICE.x1 + 12} ${FLOOR}L1820 ${FLOOR}`, 1.4, "thin"), raw(Array.from({ length: 34 }, (_, i) => { const x = 1040 + i * 23 + ((i * 7) % 5); return `M${x} ${FLOOR + 5}L${x - 8} ${FLOOR + 13}`; }).join(""), 1, "thin")];

// ---------------------------------------------------------------- three benches
for (const n of ["poster", "map", "letters"]) {
  const f = at(BENCH[n], FLOOR), w = work[n](f);
  parts["cone-" + n] = [cone(f)];
  parts["rays-" + n] = [rays(f)];
  parts["desk-" + n] = desk(f, `${n}-agent`, 15.5);
  parts["sheet-" + n] = w.sheet;
  parts["art-" + n] = w.art;
  parts["lamp-" + n] = lamp(f);
}

// ---------------------------------------------------------------- the book, its stand, its lamp, the pen on its chain
const B = at(BOOK.x, BOOK.y), P = at(PEN.x, PEN.y, 1, PEN.deg), lx = mid, ly = 486;
parts["cone-book"] = [poly(M, [[lx - 33, ly + 26], [lx + 33, ly + 26], [BOOK.x + 122, BOOK.y + 6], [BOOK.x - 122, BOOK.y + 6]], 1, "no glow")];
parts.stand = [poly(M, [[BOOK.x - 122, BOOK.y + 8], [BOOK.x + 122, BOOK.y + 8], [BOOK.x + 108, BOOK.y + 24], [BOOK.x - 108, BOOK.y + 24]], 2, "bg"), box(M, BOOK.x - 13, BOOK.y + 24, 26, 66, 1.8, "bg"), shadeBox(M, BOOK.x - 13, BOOK.y + 24, 13, 66, 5, -45, 0.8), box(M, BOOK.x - 48, BOOK.y + 90, 96, 10, 2, "bg")];
parts.book = book(B);
parts.rows = rows(B);
parts["book-lamp"] = [p(M, `M${lx} 426L${lx} ${ly - 8}`, 1.4), ring(M, lx, ly + 27, 8, 8, 1.4, "bulb"), p(M, `M${lx - 10} ${ly}C${lx - 24} ${ly + 4} ${lx - 34} ${ly + 14} ${lx - 36} ${ly + 27}L${lx + 36} ${ly + 27}C${lx + 34} ${ly + 14} ${lx + 24} ${ly + 4} ${lx + 10} ${ly}Z`, 2.1, "bg"), p(M, `M${lx + 2} ${ly + 2}C${lx + 14} ${ly + 6} ${lx + 24} ${ly + 14} ${lx + 27} ${ly + 25}M${lx - 4} ${ly + 2}C${lx + 6} ${ly + 8} ${lx + 13} ${ly + 16} ${lx + 15} ${ly + 25}`, 0.9), box(M, lx - 8, ly - 9, 16, 9, 1.6, "s2")];
const end = P(117, 0);
parts.chain = chain(`M${end[0] + 3} ${end[1] + 3}C${end[0] + 44} ${end[1] + 24} ${end[0] + 46} 640 ${BOOK.x + 112} ${BOOK.y + 10}`, 27, 4.6, 1.2);
parts.pen = pen(P);

// ---------------------------------------------------------------- today: open ground, and two people with a screen each
for (const who of ["nina", "tom"]) {
  const [x, y] = SCREENS[who], [cx, cy] = SCREENS.clock[who];
  parts["screen-" + who] = who === "nina" ? laptop(at(x, y)) : phone(at(x, y));
  parts["clock-" + who] = clock(at(cx, cy), SCREENS.clock.r);
  parts["sit-" + who] = person(at(SIT[who], FLOOR, SIT.s), who);
}

// ---------------------------------------------------------------- the hall: proposed
const H = HALL, hall = [], on = 13, off = 7.5;
hall.push(dpoly(M, [[H.x0, H.eave], [H.mid, H.peak], [H.x1 + 16, H.eave + 1]], 2.6, "", false, on, off), dpoly(M, [[H.x0, H.eave + 14], [H.mid, H.peak + 15], [H.x1 - 18, H.eave + 1]], 1.6, "", false, 9, 6));
hall.push(dpoly(M, [[H.x1, H.eave + 2], [H.x1, FLOOR]], 2.6, "", false, on, off), dpoly(M, [[H.x1 - 14, H.eave + 10], [H.x1 - 14, FLOOR]], 1.6, "", false, 9, 6));
hall.push(dpoly(M, [[H.x0 + 2, H.eave + 12], [H.x1 - 2, H.eave + 12]], 1.8, "", false, on, off));
hall.push(dpoly(M, [[H.x0 + 14, FLOOR + 1], [H.x1 + 14, FLOOR + 1], [H.x1 + 14, FLOOR + 16], [H.x0 + 14, FLOOR + 16]], 2.4, "", false, on, off));
const truss = [[[H.mid, H.peak + 16], [H.mid, H.eave + 10]], [[H.mid, H.eave + 10], [(H.x0 + H.mid) / 2, (H.eave + H.peak) / 2 + 15]], [[H.mid, H.eave + 10], [(H.x1 + H.mid) / 2, (H.eave + H.peak) / 2 + 15]], [[(H.x0 + H.mid) / 2, (H.eave + H.peak) / 2 + 15], [(H.x0 + H.mid) / 2, H.eave + 10]], [[(H.x1 + H.mid) / 2, (H.eave + H.peak) / 2 + 15], [(H.x1 + H.mid) / 2, H.eave + 10]]];
hall.push(...truss.map((q) => dpoly(M, q, 1.1, "", false, 7, 5)));
hall.push(dpoly(M, [[H.mid - 36, H.peak + 12], [H.mid - 36, H.peak - 18], [H.mid, H.peak - 33], [H.mid + 36, H.peak - 18], [H.mid + 36, H.peak + 12]], 1.8, "", false, 8, 5.5));
parts.hall = hall;
// a row of lamps under the beam
const bulbs = Array.from({ length: 15 }, (_, i) => H.x0 + 50 + i * 49.4);
parts.cords = [raw(bulbs.map((x) => `M${x} ${H.eave + 13}L${x} ${H.eave + 20}`).join(""), 1.2)];
parts.bulbs = bulbs.map((x) => ring(M, x, H.eave + 25, 5, 5, 1.4, "lite"));

writeSheet("market", "The night market's building, cut open from the side", parts);
