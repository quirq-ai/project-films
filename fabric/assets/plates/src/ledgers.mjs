// The three ledgers, taken out of their windows and opened side by side, each in the column its
// house stands in. Two plates share them:
//   copies    frame 03: one line in each, and what happens when the copies differ
//   verdict   frame 09: block 8 in each, two sales on two pages, checked three times
import { display, line, mono, note, path_, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { book, emblem, pen, signature } from "./parts.mjs";

const p = pen();
const solid = (items) => items.map((x) => x.replace("<path ", '<path class="solid" '));
const COLS = [["g", "grower", 250], ["r", "roaster", 800], ["i", "importer", 1350]];
const tag = (who, x, y, r = 24) => ({ strokes: [p.circle(x, y, r * 1.42), ...emblem(p, who, x, y, r)] });
const tick = (x, y, s = 1) => path_(`M${x} ${y - 9 * s}L${x + 8 * s} ${y}L${x + 24 * s} ${y - 22 * s}`);
const cross = (x, y, s = 1) => path_(`M${x + 2 * s} ${y - 21 * s}L${x + 22 * s} ${y - 1 * s}M${x + 22 * s} ${y - 21 * s}L${x + 2 * s} ${y - 1 * s}`);

// ------------------------------------------------------------------ frame 03
{
  const Y = 282, G = {};
  writePlate("copies", "Three copies of one record, and the rule that keeps them the same", { con: [], main: [], det: [], acc: [], lbl: [] });
  for (const [k, who, x] of COLS) {
    const b = book(x, Y, 420, 218, { at: [-72, 52, 76], stack: 3 });
    G[`b${k}d`] = { w: 1.25, items: [...solid(b.main.slice(0, 2)), ...b.det] };
    G[`b${k}`] = { w: 2.6, items: b.main };
    const name = { grower: "GROWER", roaster: "ROASTER", importer: "IMPORTER" }[who];
    G[`t${k}`] = { w: 2, items: [...tag(who, x - 84, 128, 17).strokes, mono(x - 48, 135, name, { size: 21, ls: 5, weight: 500 })] };
    G[`o${k}`] = { w: 0, items: [display(x - 100, Y + 44, "7", { anchor: "middle", size: 140 }), note(x + 102, Y + 34, "grower", { anchor: "middle", size: 56 })] };
    // the line each of them signs, under its own book
    G[`l${k}`] = { w: 2.2, items: [line(x - 190, 832, x + 190, 832)] };
    G[`s${k}`] = { w: 3.2, items: [signature(who, x - 120, 826, 1.35)] };
  }
  G.wrong = { w: 3.2, items: [line(1392, Y + 18, 1512, Y + 18), note(1452, Y - 28, "importer", { anchor: "middle", size: 50 })] };
  const eq = (x) => [line(x - 24, Y - 9, x + 24, Y - 9), line(x - 24, Y + 9, x + 24, Y + 9)];
  G.eq1 = { w: 4, items: eq(525) };
  G.eq2 = { w: 4, items: eq(1075) };
  G.ne = { w: 4, items: [line(1063, Y + 26, 1087, Y - 26)] };
  appendKeyed("copies", G);
}

// ------------------------------------------------------------------ frame 09
{
  const Y = 418, W = 470, H = 420, G = {};
  writePlate("verdict", "Block 8, checked three times", { con: [], main: [], det: [], acc: [], lbl: [] });
  for (const [k, who, x] of COLS) {
    const b = book(x, Y, W, H, { at: [], stack: 4 });
    const L = x - 222, R = x + 26, top = Y - H / 2;
    const name = { grower: "GROWER", roaster: "ROASTER", importer: "IMPORTER" }[who];
    G[`b${k}d`] = { w: 1.25, items: [...solid(b.main.slice(0, 2)), ...b.det] };
    G[`b${k}`] = { w: 2.6, items: b.main };
    G[`t${k}`] = { w: 2, items: [...tag(who, x - 84, 148, 17).strokes, mono(x - 48, 155, name, { size: 21, ls: 5, weight: 500 })] };
    // the list: two sales, in the order they were given
    G[`one${k}`] = { w: 1.4, items: [display(L + 4, top + 128, "1", { size: 112 }), note(L + 62, top + 92, "to the", { size: 28 }), note(L + 62, top + 126, "roaster", { size: 37 }), line(L, top + 152, L + 196, top + 152)] };
    G[`two${k}`] = { w: 1.4, items: [display(R + 2, top + 128, "2", { size: 112 }), note(R + 66, top + 92, "to the", { size: 28 }), note(R + 66, top + 126, "importer", { size: 37 }), line(R, top + 152, R + 196, top + 152)] };
    // the two checks each company makes
    G[`sig${k}`] = { w: 3.4, items: [note(L, top + 196, "2 signatures", { size: 31 }), tick(L + 168, top + 196), note(R, top + 196, "2 signatures", { size: 31 }), tick(R + 168, top + 196)] };
    G[`free${k}`] = { w: 3.4, items: [note(L, top + 240, "not sold yet", { size: 31 }), tick(L + 168, top + 240), note(R, top + 240, "sold already", { size: 31 }), cross(R + 168, top + 240)] };
    // and what it concludes
    G[`ok${k}`] = { w: 3, items: [`<rect x="${L}" y="${top + 290}" width="196" height="56" rx="5"/>`, mono(L + 98, top + 328, "VALID", { anchor: "middle", size: 29, ls: 5, weight: 600 })] };
    G[`no${k}`] = { w: 2.6, items: [`<rect x="${R}" y="${top + 290}" width="196" height="56" rx="5"/>`, mono(R + 98, top + 328, "INVALID", { anchor: "middle", size: 29, ls: 5, weight: 600 })] };
    G[`keep${k}`] = { w: 4.5, items: [line(R, top + 152, R + 196, top + 152)] };
    G[`h${k}`] = { w: 0, items: [mono(x, 710, "block 8", { anchor: "middle", size: 21, ls: 3 }), mono(x, 742, "cc71c5f1fc8179b5...", { anchor: "middle", size: 27, ls: 0, weight: 500 })] };
  }
  const eq = (x) => [line(x - 20, 726, x + 20, 726), line(x - 20, 740, x + 20, 740)];
  G.eq = { w: 3.6, items: [...eq(525), ...eq(1075)] };
  appendKeyed("verdict", G);
}
