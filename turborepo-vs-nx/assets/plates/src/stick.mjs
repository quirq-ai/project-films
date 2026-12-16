// Plate "stick": a composing stick, the tray in which a printer sets a line of type letter by
// letter. The letters are the scene's, because one of them falls out.
import { P, rand, writePlate } from "./lib.mjs";
import { STICK } from "./stick-geo.mjs";

const L = (d, w, cls = "") => `<path${cls ? ` class="${cls}"` : ""} stroke-width="${w}" d="${d}"/>`;
const box = (x, y, w, h) => `M${P(x, y)}h${w}v${h}h${-w}Z`;
const { x0, x1, y, h, floor } = STICK, W = x1 - x0, top = y - 14, bot = y + h;
const main = [], det = [];

main.push(L(box(x0 + 22, y - 4, W - 44, h + 8), 2, "room"));
main.push(L(box(x0 + 6, top - 4, W - 12, 14), 2.2, "wood"));
main.push(L(`M${P(x0 + 4, bot)}H${x1 - 4}v24q0,7 -7,7H${x0 + 11}q-7,0 -7,-7Z`, 2.4, "wood"));
// the head at the left, and the knee that slides, with its screw, at the right
main.push(L(`M${P(x0, top - 8)}h26v${h + 52}q0,8 -8,8h-10q-8,0 -8,-8Z`, 2.4, "stone"));
main.push(L(`M${P(x1 - 26, top - 8)}h26v${h + 52}q0,8 -8,8h-10q-8,0 -8,-8Z`, 2.4, "stone"));
main.push(L(`M${P(x1 - 92, bot + 10)}h74v14h-74q-9,0 -9,-7t9,-7Z`, 2, "stone"));
main.push(`<circle class="wall" stroke-width="2.2" cx="${x1 - 84}" cy="${bot + 17}" r="14"/>`);
det.push(L(`M${P(x1 - 92, bot + 11)}l16,12`, 2.2));
let holes = "", brush = "", sh = "";
for (let i = 0; i < 22; i++) holes += `M${P(x0 + 50 + i * 29.6, bot + 17)}a3.4,3.4 0 1 0 6.8,0a3.4,3.4 0 1 0 -6.8,0`;
for (let i = 0; i < 60; i++) { const q = x0 + 34 + rand(i, 1) * (W - 190); brush += `M${P(q, bot + 5 + (i % 2 ? 22 : 0))}h${(12 + rand(i, 2) * 40).toFixed(1)}`; }
for (let i = 0; i < 48; i++) brush += `M${P(x0 + 34 + rand(i, 3) * (W - 110), top + 1 + rand(i, 4) * 5)}h${(10 + rand(i, 5) * 34).toFixed(1)}`;
for (const s of [x0, x1 - 26]) for (let i = 0; i < 20; i++) sh += `M${P(s + 4, top - 2 + i * 6.4)}h${(5 + rand(i, 6 + s) * 13).toFixed(1)}`;
for (let i = 0; i < 100; i++) sh += `M${P(x0 + 28 + i * 7.5, y - 3)}v${(3 + rand(i, 9) * 4).toFixed(1)}`;
det.push(L(holes, 1.1), L(brush, 0.8), L(sh, 0.9));
// the bench under it
main.push(L(`M${x0},${floor}H${x1}`, 2.4));
let foot = "";
for (let i = 0; i < 46; i++) foot += `M${P(x0 + 6 + i * 17.2 + rand(i, 12) * 6, floor + 5 + rand(i, 13) * 5)}h${(6 + rand(i, 14) * 11).toFixed(1)}`;
det.push(L(foot, 1));
writePlate("stick", "A composing stick, for one line of type", { main, det });
