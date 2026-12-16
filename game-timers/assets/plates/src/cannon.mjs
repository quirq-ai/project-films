// Plate "cannon": a sundial that does ring. A round stone with the hours on it, a small cannon, and a
// lens on two arms that throws the noon sun onto the fuse. Such dials were popular in the 18th
// century (Royal Museums Greenwich has one); this one is drawn for the film, after no single dial.
// Keyed groups: stone (the round base), hours, arms (with the lens), gun, fuse, ray, smoke belongs to
// the stage. Screen pixels, as the other plates.
import { P, r1, rand, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { C, L } from "./stone.mjs";

export const DISC = { x: 548, y: 706, rx: 408, ry: 112, h: 38 };
export const MUZZLE = [768, 530], FUSE = [450, 535], LENS = [394, 356];
const D = DISC, E = (rx, ry, y = D.y) => `M${P(D.x - rx, y)}A${r1(rx)},${r1(ry)} 0 1 0 ${P(D.x + rx, y)}A${r1(rx)},${r1(ry)} 0 1 0 ${P(D.x - rx, y)}Z`;
// ---------------------------------------------------------------- the round stone, on a drum
const stone = [];
stone.push(L(`M${P(D.x - D.rx, D.y)}v${D.h}A${D.rx},${D.ry} 0 0 0 ${P(D.x + D.rx, D.y + D.h)}v${-D.h}Z`, 2.4, "stone"));
let rim = "";
for (let i = 1; i < 70; i++) { const a = Math.PI * (i / 70), x = D.x - D.rx * Math.cos(a), y = D.y + D.ry * Math.sin(a); if (i > 34 || i % 3 === 0) rim += `M${P(x, y + 5)}v${r1(D.h - 10 - rand(i, 3) * 12)}`; }
stone.push(L(rim, 0.9), L(E(D.rx, D.ry), 2.6, "plain"), L(E(D.rx - 12, D.ry - 4), 1.1));
// veins in the stone
let veins = "";
for (let i = 0; i < 34; i++) { const a = rand(i, 41) * Math.PI * 2, q = 0.16 + rand(i, 42) * 0.4, x = D.x + D.rx * q * Math.cos(a), y = D.y + D.ry * q * Math.sin(a); veins += `M${P(x, y)}q${P(8 + rand(i, 43) * 14, -2 + rand(i, 44) * 5)} ${P(18 + rand(i, 45) * 26, (rand(i, 46) - 0.5) * 7)}`; }
stone.push(L(veins, 0.7));

// ---------------------------------------------------------------- the hours, flat on the stone: a horizontal dial at 47 degrees north
const hours = [];
// The viewer stands east of it: north, and with it XII, is to the right, the way the cannon points,
// and the afternoon hours come towards the viewer.
const at = (h, q) => { const a = Math.atan2(Math.sin((47 * Math.PI) / 180) * Math.sin((h * Math.PI) / 12), Math.cos((h * Math.PI) / 12)); return [D.x + (D.rx - 18) * q * Math.cos(a), D.y + (D.ry - 7) * q * Math.sin(a)]; };
let hl = "", hs = "";
for (let h = -7; h <= 7; h++) { hl += `M${P(...at(h, 0.6))}L${P(...at(h, 0.8))}`; if (h < 7) hs += `M${P(...at(h + 0.5, 0.73))}L${P(...at(h + 0.5, 0.8))}`; }
hours.push(L(hl, 1.7), L(hs, 1), L(E((D.rx - 18) * 0.8, (D.ry - 7) * 0.8), 1.4), L(E((D.rx - 18) * 0.98, (D.ry - 7) * 0.98), 1.1));
const NM = { "-3": "IX", "-2": "X", "-1": "XI", 0: "XII", 1: "I", 2: "II", 3: "III", 4: "IIII", 5: "V", 6: "VI", 7: "VII" };
for (const [h, n] of Object.entries(NM)) { const [x, y] = at(+h, 0.89); hours.push(`<text data-layout-allow-overlap="" class="display" x="${r1(x)}" y="${r1(y + 6)}" text-anchor="middle" font-size="20" font-family="Instrument Serif, serif" fill="currentColor" stroke="none">${n}</text>`); }

// ---------------------------------------------------------------- the cannon, seen from its side
const gun = [];
// its wooden carriage with two wheels
gun.push(L(`M${P(388, 628)}L${P(404, 568)}L${P(470, 564)}L${P(600, 560)}L${P(612, 584)}L${P(590, 628)}Z`, 2.2, "wood"), L(`M${P(404, 586)}H596M${P(400, 606)}H594M${P(470, 566)}V626M${P(540, 564)}V626`, 1), L(`M${P(414, 596)}h40M${P(480, 614)}h44M${P(552, 576)}h34`, 0.8));
const wheel = (x, y, r) => { const o = [C(x, y, r, 2.3, "wood"), C(x, y, r - 7, 1.3, "plain"), C(x, y, 8, 1.7, "stone"), C(x, y, 2.6, 1.2, "iron")]; let s = ""; for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 + 0.2; s += `M${P(x + 8 * Math.cos(a), y + 8 * Math.sin(a))}L${P(x + (r - 7) * Math.cos(a), y + (r - 7) * Math.sin(a))}`; } o.push(L(s, 2)); return o; };
// the barrel, drawn level and then raised a little
const bar = [];
bar.push(L(`M-72,-33C-30,-32 60,-27 214,-21V21C60,27 -30,32 -72,33Z`, 2.4, "bronze"), L(`M214,-21q10,-8 22,-9v60q-12,-1 -22,-9Z`, 2.2, "bronze"), L(`M236,-30v60q7,0 7,-8v-44q0,-8 -7,-8Z`, 1.8, "bronze"));
bar.push(L(`M-72,-36h-12q-9,0 -9,9v54q0,9 9,9h12Z`, 2.2, "bronze"), L(`M-93,-9q-10,0 -10,9t10,9Z`, 1.8, "bronze"), C(-112, 0, 10, 2, "bronze"));
for (const [x, h] of [[-40, 34.5], [-30, 34], [50, 29.500], [60, 29], [142, 25], [150, 24.6], [204, 22.800]]) bar.push(L(`M${P(x, -h)}v${r1(2 * h)}`, 1.9));
let sh = "";
for (let i = 0; i < 12; i++) { const y = 5 + i * 2.1, a = -66 + rand(i, 51) * 40, b = 205 - rand(i, 52) * 120 - i * 6; if (y < 31 - Math.max(0, b) * 0.045) sh += `M${P(a, y)}H${r1(b)}`; }
bar.push(L(sh, 0.9), L(`M-60,-22C0,-21 80,-17 196,-12`, 1), L(`M86,-14q14,-9 30,-1t30,3M92,-6h44`, 1.1));
gun.push(`<g transform="translate(538 560) rotate(-7.5)">${bar.join("")}</g>`);
gun.push(...wheel(438, 650, 46), ...wheel(594, 658, 38));
// the shadow under the wheels
gun.push(L(`M${P(392, 695)}h96M${P(404, 700)}h74M${P(556, 695)}h80M${P(566, 700)}h62`, 1));

// ---------------------------------------------------------------- the fuse on top of the barrel
const fuse = [L(`M${P(FUSE[0] - 5, FUSE[1] + 7)}h13l-2,-8h-9Z`, 1.6, "iron"), L(`M${P(FUSE[0] + 1, FUSE[1] - 1)}q3,-7 -2,-12`, 1.8)];

// ---------------------------------------------------------------- two arms that hold the lens
const arms = [];
const pivot = [[372, 640], [470, 654]];
for (const [i, [px, py]] of pivot.entries()) {
  const tx = LENS[0] + (i ? 44 : -44), ty = LENS[1] + (i ? 17 : -17), bx = i ? 74 : -62;
  arms.push(L(`M${P(px - 5, py)}C${P(px + bx - 5, py - 110)} ${P(tx + bx * 0.5 - 4, ty + 110)} ${P(tx - 4, ty)}h9C${P(tx + bx * 0.5 + 5, ty + 110)} ${P(px + bx + 5, py - 110)} ${P(px + 6, py)}Z`, 1.9, "bronze"));
  let tk = "";
  for (let j = 1; j < 16; j++) { const t = j / 16, u = 1 - t, X = u ** 3 * px + 3 * u * u * t * (px + bx) + 3 * u * t * t * (tx + bx * 0.5) + t ** 3 * tx, Y = u ** 3 * py + 3 * u * u * t * (py - 110) + 3 * u * t * t * (ty + 110) + t ** 3 * ty; tk += `M${P(X - 4, Y)}h${j % 4 ? 5 : 9}`; }
  arms.push(L(tk, 0.9), C(px, py, 7, 1.7, "bronze"), C(tx, ty, 5.500, 1.6, "bronze"));
}
arms.push(`<g transform="translate(${LENS[0]} ${LENS[1]}) rotate(21)">${L("M-50,0A50,17 0 1 0 50,0A50,17 0 1 0 -50,0Z", 2.6, "bronze")}${L("M-42,0A42,12.500 0 1 0 42,0A42,12.500 0 1 0 -42,0Z", 1.5, "glassy")}${L("M-30,-3q10,-6 24,-6M-22,2q6,-4 14,-4", 1.1)}</g>`);

// ---------------------------------------------------------------- the sun at noon: level rays to the lens, then one point
const ray = [];
const dir = [0.36, 0.933], beam = (o) => { const cx = LENS[0] + o * 0.92, cy = LENS[1] + o * 0.35; return [cx, cy]; };
for (const o of [-40, -20, 0, 20, 40]) { const [cx, cy] = beam(o), len = (cy - 208) / dir[1]; ray.push(L(`M${P(cx - dir[0] * len, 208)}L${P(cx, cy)}`, o ? 1.8 : 2.4)); }
for (const o of [-40, -20, 0, 20, 40]) { const [cx, cy] = beam(o); ray.push(L(`M${P(cx, cy)}L${P(FUSE[0] + 1, FUSE[1] - 12)}`, o ? 1.8 : 2.4)); }

writePlate("cannon", "A sundial with a small cannon and a lens that fires it at noon", {});
appendKeyed("cannon", { stone: { w: 2, items: stone }, hours: { w: 1.5, items: hours }, arms: { w: 2, items: arms }, gun: { w: 2, items: gun }, fuse: { w: 1.6, items: fuse }, ray: { w: 2, items: ray } });
