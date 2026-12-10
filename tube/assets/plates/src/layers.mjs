// layers: ONE LAYER PER FILM. How the site ships (FACTS.md): one image whose layers are, from
// the bottom, Node 22 on Alpine (with Alpine's latest fixes, and without npm, npx, corepack or
// yarn: the site runs on node alone), then one layer per film (its video, captions and poster),
// in a stable order by name, then the small parts that change: the share image, the
// thumbnails, the catalog, the server and its pages. An unchanged film keeps identical files,
// so its layer stays as it was; a re-cut film changes only its own layer, and a push uploads
// only that (plus the small parts on top). The highlighted layer is an example.
//
// Drawn at full size: keep the drawing inside x 20 to 1580, y 190 to 840. Keyed groups land
// on the narrator's words: films, recut, push.

import { W, H, line, circle, rect, path_, P, centreLine, ticks, hatch, arrowHead, register, mono, note, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const K = {};
const key = (name, tone = "main") => (K[name] = K[name] || { tone, items: [], texts: [] });

// the films in the image's order (sorted by id), on 10 Dec 2026 (FACTS.md)
const IDS = ["bench", "book", "cricket", "docs", "earth", "euler", "fabric-chat", "flow-lab", "galaxy", "galileo", "grovesong", "heartwood", "hub", "instants", "kurukshetra", "lockstep", "monitoring", "notebook-chess", "openworld", "paper", "quantum-lab", "quirq-orbit", "quirq-voice", "quirqy", "quitter", "research", "rosin", "solar-system", "space-drift", "space-hub", "tech-atlas", "trees", "website", "wiki", "wildfire", "writings", "xo", "xo-builders", "xo-cowork-api", "xo-labs", "xo-space"];

// an oblique slab: front face, right face, and (for the top one) its top
const DX = 54, DY = -30;
const slab = (x, y, w, t, top = false) => {
  let d = `M${P(x, y)}L${P(x + w, y)}L${P(x + w, y + t)}L${P(x, y + t)}Z`;
  d += `M${P(x + w, y)}L${P(x + w + DX, y + DY)}L${P(x + w + DX, y + DY + t)}L${P(x + w, y + t)}`;
  if (top) d += `M${P(x, y)}L${P(x + DX, y + DY)}L${P(x + w + DX, y + DY)}`;
  return path_(d);
};

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(centreLine(620, 200, 620, 836));
con.push(line(250, 826, 1060, 826));
con.push(ticks(250, 826, 1060, 826, 30, 5, 5, 1));

// ---------------------------------------------------------------- the base
const X = 360, WD = 520, T = 8, GAP = 4, BASE_Y = 776, BASE_T = 40;
main.push(slab(X, BASE_Y, WD, BASE_T));
det.push(hatch(X + 4, BASE_Y + 4, WD - 8, BASE_T - 8, 10, -40));
lbl.push(mono(X - 22, BASE_Y + 18, "NODE 22 ON ALPINE", { anchor: "end", size: 15, ls: 2 }));
lbl.push(mono(X - 22, BASE_Y + 38, "NO NPM, NPX OR YARN", { anchor: "end", size: 13, ls: 1.5 }));

// ---------------------------------------------------------------- one layer per film (keyed: films)
const films = key("films", "main");
const RECUT = 20; // the example: the 21st layer from the bottom
const yOf = (i) => BASE_Y - (i + 1) * (T + GAP);
IDS.forEach((id, i) => {
  if (i === RECUT) return;
  films.items.push(slab(X, yOf(i), WD, T));
});
const TOPF = yOf(IDS.length - 1);
// a dimension down the stack's left side: 41 films, bench at the bottom, xo-space at the top
{
  const dx = X - 26, y1 = TOPF, y2 = yOf(0) + T;
  films.items.push(path_(`M${P(dx, y1)}L${P(dx, y2)}` + arrowHead(dx, y2, Math.PI / 2, 9) + arrowHead(dx, y1, -Math.PI / 2, 9)));
  films.items.push(path_(`M${P(dx - 8, y1)}L${P(X - 6, y1)}M${P(dx - 8, y2)}L${P(X - 6, y2)}`));
  films.texts.push(mono(dx - 16, y1 + 10, "xo-space", { anchor: "end", size: 14, ls: 0.5 }));
  films.texts.push(mono(dx - 16, y2 + 2, "bench", { anchor: "end", size: 14, ls: 0.5 }));
  const my = (y1 + y2) / 2;
  films.texts.push(mono(dx - 16, my - 14, "41 FILMS", { anchor: "end", size: 18, ls: 3 }));
  films.texts.push(note(dx - 16, my + 16, "one layer each,", { anchor: "end", size: 20 }));
  films.texts.push(note(dx - 16, my + 42, "in alphabetical order", { anchor: "end", size: 20 }));
}

// ---------------------------------------------------------------- the small parts that change, last
const TOP_Y = TOPF - 2 * (T + 14) - 4;
main.push(slab(X, TOP_Y + 22, WD, 14));
main.push(slab(X, TOP_Y, WD, 14, true));
lbl.push(mono(X - 22, TOP_Y + 12, "THE SERVER, ITS PAGES", { anchor: "end", size: 13, ls: 1.5 }));
lbl.push(mono(X - 22, TOP_Y + 34, "CATALOG, THUMBNAILS", { anchor: "end", size: 13, ls: 1.5 }));
lbl.push(note(X + WD / 2 + DX / 2, TOP_Y + DY - 14, "the small parts that change go last", { anchor: "middle", size: 20 }));

// ---------------------------------------------------------------- the re-cut film (keyed: recut, accent)
const OFF = 190;
{
  const g = key("recut", "acc");
  const y = yOf(RECUT);
  g.items.push(slab(X + OFF, y, WD, T));
  g.items.push(path_(`M${P(X + 8, y + T / 2)}L${P(X + OFF - 10, y + T / 2)}`));
  g.texts.push(mono(X + OFF + WD + DX + 18, y + 2, "A RE-CUT FILM", { size: 15, ls: 2 }));
  g.texts.push(note(X + OFF + WD + DX + 18, y + 30, "only its own layer changes", { size: 20 }));
}

// ---------------------------------------------------------------- the push (keyed: push, accent)
{
  const g = key("push", "acc");
  const RX = 1250, RY = 226, RW = 310, RH = 104;
  g.items.push(rect(RX, RY, RW, RH, 12));
  for (let i = 0; i < 5; i++) g.items.push(rect(RX + 24 + i * 54, RY + 52, 42, 30, 4));
  g.items.push(hatch(RX + 24 + 2 * 54 + 2, RY + 54, 38, 26, 7, -45));
  g.texts.push(mono(RX + 24, RY + 34, "THE PUSH", { size: 15, ls: 2 }));
  const y = yOf(RECUT) + DY / 2, x0 = X + OFF + WD + DX + 4;
  // from above the re-cut slab's end, up into the push's left side
  const ex = RX - 14, ey = RY + RH / 2 + 6;
  g.items.push(path_(`M${P(x0 + 6, y - 44)}Q${P(x0 + 30, ey + 10)} ${P(ex, ey)}` + arrowHead(ex, ey, Math.atan2(ey - (ey + 10), ex - (x0 + 30)), 13)));
  g.texts.push(note(RX + RW, RY + RH + 50, "only that film goes up again,", { anchor: "end", size: 20 }));
  g.texts.push(note(RX + RW, RY + RH + 76, "with the small parts on top:", { anchor: "end", size: 20 }));
  g.texts.push(note(RX + RW, RY + RH + 102, "the other forty are already there", { anchor: "end", size: 20 }));
}

writePlate("layers", "One layer per film: a re-cut film re-uploads only itself", { con, main, det, acc, lbl });
appendKeyed("layers", K);
