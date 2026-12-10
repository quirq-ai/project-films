// books: THE BOOKS. What the page books every step (index.html:661 to :665): for the carbon a
// step fixes, gppStep, it counts CO₂ absorbed = gppStep / 12 · 44, O₂ released =
// gppStep / 12 · 32 (one O₂ out per CO₂ in, :661, :662) and water transpired = gppStep /
// WUE · (0.6 + 0.4 · stoma) kg, WUE 3 g C per kg (:509, :663), stoma = 0.25 + 0.75 · soil
// water (:608): 3.7 kg at the default 75 %. So twelve grams of carbon, one mole, books 44 g of CO₂ in and
// 32 g of O₂ out. Above it, the page's own equation and its worked masses (the header, :258;
// the chemistry box, :1234). The accent is the twelve grams.
//
//   node assets/plates/src/books.mjs

import { line, rect, arrow, mono, note, display, writePlate, hatch } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const inn = { tone: "main", items: [], texts: [] }, out = { tone: "main", items: [], texts: [] }, wat = { tone: "det", items: [], texts: [] };

// the equation, as the page writes it, and its masses
lbl.push(note(900, 168, "6 CO₂ + 6 H₂O + light  →  C₆H₁₂O₆ + 6 O₂", { anchor: "middle", size: 48 }));
lbl.push(mono(900, 222, "264 G + 108 G  →  180 G GLUCOSE + 192 G", { anchor: "middle", size: 20, ls: 3 }));
con.push(line(330, 262, 1470, 262));

// the ledger: twelve grams of carbon fixed in the middle (the accent)
const NX = 760, NY = 330, NW = 280, NH = 190, MY = NY + NH / 2;
acc.push(rect(NX, NY, NW, NH, 14));
lbl.push(display(NX + NW / 2, NY + 112, "12 g", { anchor: "middle", size: 92 }));
lbl.push(mono(NX + NW / 2, NY + 158, "CARBON FIXED", { anchor: "middle", size: 19, ls: 4 }));
det.push(hatch(NX + 10, NY + NH - 18, NW - 20, 8, 6, -45));

// CO₂ in, from the air (left)
inn.items.push(arrow(400, MY, NX - 16, MY, 14));
inn.texts.push(mono(400, MY - 126, "CO₂ IN", { size: 22, ls: 4 }));
inn.texts.push(display(400, MY - 34, "44 g", { size: 76 }));
inn.texts.push(note(400, MY + 48, "from the air", { size: 28 }));

// O₂ out, to the air (right)
out.items.push(arrow(NX + NW + 16, MY, 1440, MY, 14));
out.texts.push(mono(1440, MY - 126, "O₂ OUT", { anchor: "end", size: 22, ls: 4 }));
out.texts.push(display(1440, MY - 34, "32 g", { anchor: "end", size: 76 }));
out.texts.push(note(1440, MY + 48, "back to the air", { anchor: "end", size: 28 }));

// and the water the leaf lets go meanwhile, root to sky
wat.items.push(arrow(560, 652, 560, 572, 12));
wat.texts.push(note(592, 604, "and 3.7 kg of water, root to sky", { size: 28 }));
wat.texts.push(mono(592, 642, "4 KG × (0.6 + 0.4 × STOMA), AT 75 % SOIL WATER", { size: 17, ls: 2 }));

// the three lines the page runs every step
con.push(line(330, 700, 1470, 700));
lbl.push(mono(330, 752, "CO₂ ABSORBED = GPP·Δt / 12 · 44   G", { size: 22, ls: 2 }));
lbl.push(mono(330, 796, "O₂ RELEASED = GPP·Δt / 12 · 32   G", { size: 22, ls: 2 }));
lbl.push(mono(330, 840, "WATER = GPP·Δt / 3 · (0.6 + 0.4 · STOMA)   KG", { size: 22, ls: 2 }));
lbl.push(note(1470, 796, "booked every step", { anchor: "end", size: 28 }));

writePlate("books", "The books: twelve grams of carbon fixed books 44 g of CO₂ in and 32 g of O₂ out", { con, main, det, acc, lbl });
appendKeyed("books", { inn, out, wat });
