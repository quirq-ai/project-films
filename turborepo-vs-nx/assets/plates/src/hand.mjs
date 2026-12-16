// Plate "hand": a printer's fist, pointing down at the flag on the tax's house (frame 18). It is drawn
// lying down, pointing right, in a box of its own, then turned and put in its place.
import { P, rand, writePlate } from "./lib.mjs";

const TIP = [151, 672]; // where the finger points, on the screen
const K = 0.82;
const L = (d, w, cls = "") => `<path${cls ? ` class="${cls}"` : ""} stroke-width="${w}" d="${d}"/>`;
const main = [], det = [];

// the sleeve and the cuff
main.push(L("M-8,4C-4,50 -4,110 -8,158L40,154C44,110 44,52 40,8Z", 3, "sleeve"));
main.push(L("M38,16C42,52 42,108 38,146L72,142C76,106 76,56 72,20Z", 2.8, "skin"));
main.push(`<circle class="sleeve" stroke-width="2" cx="57" cy="118" r="5"/>`);
// the hand: wrist, thumb, pointing finger, three folded fingers, heel
main.push(L("M72,32C92,24 108,20 124,20C142,10 168,2 190,4C204,6 208,16 202,24C194,32 178,34 166,42L304,40C322,41 326,50 324,57C322,66 312,69 300,69L206,70C216,74 220,82 216,90C213,96 206,98 198,98C206,103 208,111 203,118C199,124 190,125 182,124C188,130 188,138 181,143C172,149 150,148 132,144C112,142 92,136 72,132Z", 3.2, "skin"));
// inside the outline: the thumb's fold, the finger's root, the folds between the curled fingers
main.push(L("M166,42C154,46 142,52 136,62", 2.4), L("M206,70C188,71 172,72 158,76C148,80 144,86 148,92", 2.4), L("M198,98C182,99 166,98 152,96C144,98 142,106 148,112", 2.2), L("M182,124C170,124 158,121 148,117", 2.2));
// nail, knuckles, creases
det.push(L("M324,55C316,46 306,44 298,46C296,52 300,57 308,58C314,59 320,59 324,57", 1.6), L("M196,8C190,8 184,12 184,17C190,20 198,20 203,18", 1.4));
det.push(L("M246,42C243,48 243,58 246,68M250,43C248,49 248,58 250,67M212,42C209,48 209,60 212,69M284,42C282,48 282,60 284,67", 1.3));
det.push(L("M206,76C210,79 211,84 208,89M194,103C198,106 199,111 196,116M174,129C178,132 178,137 174,141", 1.3));
// shading: under the finger, along the heel, on the back of the hand, in the sleeve
let h = "";
for (let i = 0; i < 26; i++) h += `M${P(176 + i * 4.8, 67)}l3,${(-5 - rand(i, 1) * 5).toFixed(1)}`;
for (let i = 0; i < 14; i++) h += `M${P(154 + i * 3.6, 93)}l3,${(-5 - rand(i, 2) * 6).toFixed(1)}`;
for (let i = 0; i < 12; i++) h += `M${P(152 + i * 3.6, 117 + i * 0.4)}l3,${(-5 - rand(i, 3) * 6).toFixed(1)}`;
for (let i = 0; i < 25; i++) h += `M${P(78 + i * 4, 130 + i * 0.55)}l3.4,${(-8 - rand(i, 4) * 12).toFixed(1)}`;
for (let i = 0; i < 12; i++) h += `M${P(80 + i * 5, 36 - i * 0.9)}q4,6 ${P(3, 10 + rand(i, 5) * 8)}`;
det.push(L(h, 1.2));
let s = "";
for (let i = 0; i < 15; i++) { const y = 14 + i * 9.4; s += `M${P(-3, y)}q${P(18, -2)} ${P(38 - rand(i, 6) * 10, 0)}`; if (i > 8) s += `M${P(2, y + 4)}q${P(16, -2)} ${P(30 - rand(i, 7) * 8, 0)}`; }
det.push(L(s, 1.1));
let c = "";
for (let i = 0; i < 7; i++) c += `M${P(48 + i * 1.2, 138 - i * 4)}h${(16 - i).toFixed(1)}`;
det.push(L(c, 1.1));

const g = (items) => [`<g transform="translate(${TIP[0]} ${TIP[1]}) rotate(90) scale(${K}) translate(-324 -56)">${items.join("")}</g>`];
writePlate("hand", "A printer's fist, pointing down", { main: g(main), det: g(det) });
