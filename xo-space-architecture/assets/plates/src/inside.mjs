// inside: the tea shop of the square, looked at straight on and four times as large. Its front lifts
// away and shows who is at work: a plain screen on a desk, and a printer that keeps the log.
// Groups: K-shell (roof, wall, name), K-room, K-paper (the log, folded beside the desk), K-front.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { facing, shop } from "./square-geo.mjs";
import { parts, tools } from "./shops.mjs";

export const AT = { x: 146, y: 852, k: 3.7 };
const s = shop("tea-shop"), { w, h } = s, L = facing(s, AT.x, AT.y, AT.k), T = tools(L);
const thin = (svg) => svg.replace(/stroke-width="([\d.]+)"/g, (_, v) => `stroke-width="${Math.max(1, +(v * 1.15).toFixed(2))}"`);

const shell = [T.face([[24, h + 8, -20], [38, h + 8, -20], [38, h + 34, -20], [24, h + 34, -20]], "f", 1.8), ...parts.slope(T, w, h, 26), T.face([[0, 0, 0], [w, 0, 0], [w, h, 0], [0, h, 0]], "f", 2.2), ...parts.fascia(T, s, 83, 106), ...parts.disc(T, s, h + 21, 21)];

// ---------------------------------------------------------------- the room behind the front
const tin = (u, v, a, b) => [T.box(u, v, u + a, v + b, "p", 1.5), T.lines([[[u, v + b - 3], [u + a, v + b - 3]]].map((l) => l.map(([x, y]) => [x, y, 0])), 1), T.box(u + a * 0.2, v + b * 0.2, u + a * 0.8, v + b * 0.55, "", 0.9)];
const room = [T.box(6, 7, w - 6, 79, "in", 2), T.lines([[[6, 15, 0], [w - 6, 15, 0]], [[6, 18, 0], [w - 6, 18, 0]]], 1),
  T.lines(Array.from({ length: 10 }, (_, i) => [[12 + i * 14, 7, 0], [15 + i * 13.4, 15, 0]]), 0.8),
  // a shelf with tins and a pot
  T.box(78, 58, 138, 60, "p", 1.5), T.lines([[[84, 58, 0], [84, 54, 0]], [[132, 58, 0], [132, 54, 0]]], 1.5),
  ...tin(82, 60, 9, 13), ...tin(93, 60, 9, 11), ...tin(104, 60, 9, 13),
  T.icon([["M7.4 9.6 C5.2 12 5.6 16.6 8.6 18.6 L14.8 18.6 C17.8 16.6 18.2 12 16 9.6 Z", "p"], ["M7.8 9.6 C9 7.2 14.4 7.2 15.6 9.6 M11.7 7.8 L11.7 6.2"], ["M6.2 14.6 C3.8 14.2 3.6 11.2 2 10.4"], ["M17 11.2 C21.2 10.4 21 16.4 16.8 15.8"]], 127, 66, 0.92, 1.5),
  // the desk
  T.box(20, 10, 23.5, 34, "f", 1.6), T.box(112.5, 10, 116, 34, "f", 1.6), T.box(80, 18, 112.5, 34, "f", 1.5), T.lines([[[80, 26, 0], [112.5, 26, 0]], [[94, 22, 0], [99, 22, 0]], [[94, 30, 0], [99, 30, 0]]], 1.2), T.box(15, 34, 121, 38, "p", 2),
  // the plain screen, and its keys
  T.box(40, 38, 54, 41, "s", 1.5), T.box(45, 41, 49, 45, "s", 1.5), T.box(22, 45, 72, 77, "s", 2.2), T.box(25, 48, 69, 74, "p", 1.5), T.box(26, 38, 37, 40, "p", 1.2), T.lines([[[58, 39.4, 0], [71, 39.4, 0]]], 2),
  // the printer
  T.box(84, 38, 108, 50, "s", 2), T.box(87, 50, 105, 52.4, "k", 1.4), T.lines([[[87, 42, 0], [93, 42, 0]], [[87, 45, 0], [93, 45, 0]]], 1.2), T.circle(103, 43.4, 1.3, "p", 1)];
// the paper: up out of the printer, over its back, and folded on the floor beside the desk
const pile = Array.from({ length: 6 }, (_, i) => T.face([[119 + (i % 2) * 1.2, 9 + i * 2.2, 0], [139 + (i % 2) * 1.2, 9 + i * 2.2, 0], [139 - (i % 2) * 1.2, 11.2 + i * 2.2, 0], [119 - (i % 2) * 1.2, 11.2 + i * 2.2, 0]], "p", 1.3));
const paper = [T.path("M90 52 C90 60 94 64 102 64 C116 64 121 54 121 40 L121 22 L137 22 L137 40 C137 58 126 70 106 70 C92 70 88 62 88 52 Z", 1.8, "p"), T.path("M92.5 53.5 C93 60 97 62 102 62 M123.4 40 L123.4 23 M134.6 40 L134.6 23", 1), T.lines([[[125, 26, 0], [133, 26, 0]], [[125, 29, 0], [131, 29, 0]], [[125, 32, 0], [133, 32, 0]], [[125, 35, 0], [129, 35, 0]], [[125, 38, 0], [133, 38, 0]]], 1.1), ...pile];

// ---------------------------------------------------------------- the front that lifts away
const front = [T.box(6, 7, w - 6, 79, "f", 1.6), ...parts.win(T, 12, 13, 96, 60, 1, 1, "g lit"), ...parts.door(T, 108, 136, 60), ...parts.awning(T, 6, 102, 80, 62, 22, 8)];

const groups = { shell: [1.5, shell], room: [1.5, room], paper: [1.5, paper], front: [1.5, front] };
const body = Object.entries(groups).map(([k, [sw, items]]) => `<g class="K K-${k}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">\n${thin(items.join("\n"))}\n</g>`).join("\n");
fs.writeFileSync(path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../inside.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" fill="none" stroke="currentColor" data-plate="inside" aria-label="The tea shop with its front taken away: a screen on a desk, and a printer with a long folded paper">\n${body}\n</svg>\n`);
console.log(`inside.svg  ${(body.length / 1024).toFixed(1)} KB`);
