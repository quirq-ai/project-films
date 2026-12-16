// airfield: THE AIRPORT ITSELF, what the settings are about. A tower, a terminal with its cafe, a
// windsock and one runway. The planes, the cafe's shutter and the snow are the scenes'.
//
//   node assets/plates/src/airfield.mjs

import { line, circle, rect, path_, hatch, display, writePlate } from "./lib.mjs";
import { GROUND, CAFE, onScreen } from "./stage-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const G = GROUND;

// ---------------------------------------------------------------- the land: two low hills behind, the ground
con.push(path_(`M110,${G - 34}C250,${G - 78} 420,${G - 66} 560,${G - 40}S880,${G - 60} 1010,${G - 46}S1330,${G - 74} 1500,${G - 50}S1720,${G - 58} 1810,${G - 40}`));
main.push(path_(`M110,${G}L1810,${G}`));
let d = "";
for (let x = 118; x < 1806; x += 11) d += `M${x},${G + 14}L${x + 10},${G + 4}`;
det.push(path_(d));

// ---------------------------------------------------------------- the tower
const t = 214;
con.push(`<path class="F" d="M${t - 24},${G}L${t - 17},${G - 136}H${t + 17}L${t + 24},${G}Z"/>`);
main.push(path_(`M${t - 24},${G}L${t - 17},${G - 136}M${t + 17},${G - 136}L${t + 24},${G}`));
for (let i = 0; i < 4; i++) det.push(line(t - 23 + i * 1.6, G - 24 - i * 30, t + 23 - i * 1.6, G - 24 - i * 30));
det.push(hatch(t + 4, G - 132, 12, 128, 7, -50));
main.push(path_(`M${t - 8},${G}L${t - 8},${G - 20}L${t + 6},${G - 20}L${t + 6},${G}`));
for (let i = 0; i < 3; i++) det.push(rect(t - 9, G - 46 - i * 30, 9, 13, 1));
con.push(`<path class="F" d="M${t - 36},${G - 148}H${t + 36}V${G - 136}H${t - 36}Z"/>`);
main.push(rect(t - 36, G - 148, 72, 12, 2));
con.push(`<path class="F" d="M${t - 30},${G - 148}L${t - 42},${G - 188}H${t + 42}L${t + 30},${G - 148}Z"/>`);
main.push(path_(`M${t - 30},${G - 148}L${t - 42},${G - 188}L${t + 42},${G - 188}L${t + 30},${G - 148}`));
for (const q of [-18, -4, 10, 24]) det.push(line(t + q * 0.75, G - 148, t + q * 1.02, G - 188));
det.push(path_(`M${t - 30},${G - 156}L${t + 32},${G - 156}`), path_(`M${t - 22},${G - 160}L${t - 12},${G - 182}`), path_(`M${t - 15},${G - 160}L${t - 6},${G - 180}`));
con.push(`<path class="F" d="M${t - 47},${G - 188}L${t - 34},${G - 200}H${t + 34}L${t + 47},${G - 188}Z"/>`);
main.push(path_(`M${t - 47},${G - 188}L${t - 34},${G - 200}L${t + 34},${G - 200}L${t + 47},${G - 188}Z`));
main.push(line(t, G - 200, t, G - 216));
det.push(line(t - 14, G - 200, t - 14, G - 210), line(t + 16, G - 200, t + 16, G - 208));

// ---------------------------------------------------------------- the terminal
const a = 300, b = CAFE.x - 8;
con.push(`<path class="F" d="M${a},${G - 74}H${b}V${G}H${a}Z"/>`);
main.push(path_(`M${a},${G}L${a},${G - 74}L${b},${G - 74}L${b},${G}`), rect(a - 8, G - 84, b - a + 12, 10, 1));
for (let x = a + 14; x < b - 24; x += 30) { det.push(rect(x, G - 58, 20, 24, 1)); det.push(line(x + 3, G - 38, x + 12, G - 54)); }
main.push(path_(`M${a + 60},${G}L${a + 60},${G - 24}L${a + 92},${G - 24}L${a + 92},${G}M${a + 76},${G - 24}L${a + 76},${G}`));
det.push(line(a, G - 28, b, G - 28));

// ---------------------------------------------------------------- the cafe
const { x, w, top, door, win, sh } = CAFE;
con.push(`<path class="F" d="M${x},${top}H${x + w}V${G}H${x}Z"/>`);
main.push(path_(`M${x},${G}L${x},${top}L${x + w},${top}L${x + w},${G}`), rect(x - 6, top - 9, w + 12, 9, 1));
// its sign on the roof
const cx = x + w / 2;
con.push(`<path class="F" d="M${cx - 66},${top - 56}H${cx + 66}V${top - 15}H${cx - 66}Z"/>`);
main.push(rect(cx - 66, top - 56, 132, 41, 4));
det.push(rect(cx - 61, top - 51, 122, 31, 2), line(cx - 44, top - 15, cx - 44, top - 9), line(cx + 44, top - 15, cx + 44, top - 9));
lbl.push(display(cx, top - 24, "CAFE", { anchor: "middle", size: 36 }).replace("<text ", '<text letter-spacing="6" '));
// the window, with two cups on the sill, and the door
main.push(rect(win[0], sh.y + 4, win[1] - win[0], 46, 1));
det.push(path_(`M${win[0] + 14},${sh.y + 30}L${win[0] + 34},${sh.y + 8}M${win[0] + 24},${sh.y + 32}L${win[0] + 46},${sh.y + 8}`));
for (const q of [win[1] - 62, win[1] - 30]) det.push(path_(`M${q},${sh.y + 34}L${q + 2},${sh.y + 48}L${q + 14},${sh.y + 48}L${q + 16},${sh.y + 34}ZM${q + 16},${sh.y + 37}q7,0 5,6q-2,3 -6,2`), path_(`M${q + 5},${sh.y + 30}q-3,-5 1,-9M${q + 11},${sh.y + 30}q-3,-5 1,-9`));
main.push(path_(`M${door[0]},${G}L${door[0]},${sh.y + 4}L${door[1]},${sh.y + 4}L${door[1]},${G}`));
det.push(rect(door[0] + 7, sh.y + 12, door[1] - door[0] - 14, 30, 1), circle(door[1] - 9, G - 22, 2.4));
det.push(line(win[0] - 2, sh.y + 56, win[1] + 2, sh.y + 56));
// the awning
con.push(`<path class="F" d="M${x + 4},${top + 10}H${x + w - 4}L${x + w + 8},${top + 34}H${x - 8}Z"/>`);
main.push(path_(`M${x + 4},${top + 10}L${x + w - 4},${top + 10}L${x + w + 8},${top + 34}L${x - 8},${top + 34}Z`));
const n = 12, aw = (w + 16) / n;
let sc = `M${x - 8},${top + 34}`;
for (let i = 0; i < n; i++) sc += `q${aw / 2},13 ${aw},0`;
main.push(path_(sc));
for (let i = 1; i < n; i++) det.push(line(x + 4 + ((w - 8) / n) * i, top + 10, x - 8 + aw * i, top + 34));

// ---------------------------------------------------------------- the windsock, and the lamps along the runway
const s = 812;
main.push(line(s, G, s, G - 112));
con.push(`<path class="F" d="M${s},${G - 112}L${s + 64},${G - 102}V${G - 92}L${s},${G - 86}Z"/>`);
main.push(path_(`M${s},${G - 112}L${s + 64},${G - 102}L${s + 64},${G - 92}L${s},${G - 86}`));
for (const q of [16, 32, 48]) det.push(path_(`M${s + q},${G - 112 + q * 0.156}L${s + q},${G - 86 - q * 0.094}`));
det.push(hatch(s + 17, G - 108, 14, 18, 5, -50), hatch(s + 49, G - 103, 14, 10, 5, -50));
for (let q = 880; q < 1800; q += 56) main.push(path_(`M${q},${G}L${q},${G - 8}`), circle(q, G - 11, 2.6));

writePlate("airfield", "A small airport", { con, main, det, acc, lbl });
onScreen("airfield");
