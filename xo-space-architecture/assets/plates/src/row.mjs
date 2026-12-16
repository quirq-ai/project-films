// row: frame 02. Five of the shops looked at straight on, standing apart, so that a bell can hang by
// the door of each. In their places, before they come, five programs that a computer has started.
// Groups: K-w0 to K-w4 (the programs), K-street, K-<shop>. In screen pixels, mounted full size.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { r1 } from "./lib.mjs";
import { shop } from "./square-geo.mjs";
import { ICONS, shopArt } from "./shops.mjs";

export const K = 1.75, FOOT = 850, LEFT = 128, GAP = 85;
export const NAMES = ["bakery", "bike-repair", "school", "tea-shop", "tailor"];
/** Where each shop stands: its left foot, its width, its middle and the wall its bell hangs on. */
export const PLACES = [];
for (const name of NAMES) { const w = shop(name).w * K, b = PLACES[PLACES.length - 1], x = b ? b.wall + GAP : LEFT; PLACES.push({ name, x, w, mid: x + w / 2, wall: x + w }); }

// seen from the front: what stands out of the wall is drawn a little lower and to the left, what lies
// behind the wall isn't seen
const front = (s, x) => (u, v, o = 0) => [x + K * (u - 0.28 * Math.max(0, o)), FOOT - K * (v - 0.3 * Math.max(0, o))];
/** Only the front: no side wall, and no roof behind the tailor's stepped one. */
const facade = (name) => shopArt(shop(name), front(shop(name), PLACES.find((p) => p.name === name).x)).split("\n").filter((l) => !/class="s"/.test(l) && !(name === "tailor" && /class="r"/.test(l))).join("\n");
const thick = (svg) => svg.replace(/stroke-width="([\d.]+)"/g, (_, v) => `stroke-width="${Math.max(0.9, +(v * 1.06).toFixed(2))}"`);

// ---------------------------------------------------------------- the programs
const W = 222, H = 158, TOP = 648;
const at = (d, x, y, k) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => `${r1(x + (a - 12) * k)} ${r1(y + (b - 12) * k)}`);
const ring = (r) => { const c = 0.5523 * r; return `M${12 + r} 12 C${12 + r} ${12 + c} ${12 + c} ${12 + r} 12 ${12 + r} C${12 - c} ${12 + r} ${12 - r} ${12 + c} ${12 - r} 12 C${12 - r} ${12 - c} ${12 - c} ${12 - r} 12 ${12 - r} C${12 + c} ${12 - r} ${12 + r} ${12 - c} ${12 + r} 12 Z`; };
const GLYPH = {
  "web browser": [[ring(9.4), "p"], ["M12 2.6 C6 6 6 18 12 21.4 C18 18 18 6 12 2.6 M2.6 12 L21.4 12 M4.4 6.6 C8 8.8 16 8.8 19.6 6.6 M4.4 17.4 C8 15.2 16 15.2 19.6 17.4"]],
  photos: [["M2.6 5 L21.4 5 L21.4 19.4 L2.6 19.4 Z", "p"], ["M2.6 16.8 L8.8 10.4 L13.4 15 L16.4 12.2 L21.4 17 L21.4 19.4 L2.6 19.4 Z", "s"], ["M16 8.4 C17.4 8.4 17.4 10.6 16 10.6 C14.6 10.6 14.6 8.4 16 8.4 Z"]],
  music: [["M8.6 17.6 C8.6 20.4 3.8 20.8 3.8 18.4 C3.8 16 8.6 15.4 8.6 17.6 Z", "k"], ["M19.4 15.4 C19.4 18.2 14.6 18.6 14.6 16.2 C14.6 13.8 19.4 13.2 19.4 15.4 Z", "k"], ["M8.6 17.8 L8.6 5.4 L19.4 3.4 L19.4 15.6 M8.6 8.6 L19.4 6.6"]],
  mail: ICONS["post-office"].map(([d], i) => (i ? [d] : [d, "p"])),
  calendar: [["M3.4 5.4 L20.6 5.4 L20.6 20.6 L3.4 20.6 Z", "p"], ["M3.4 5.4 L20.6 5.4 L20.6 9.4 L3.4 9.4 Z", "k"], ["M7.4 3.4 L7.4 7 M16.6 3.4 L16.6 7 M3.4 13.2 L20.6 13.2 M3.4 16.9 L20.6 16.9 M7.7 9.4 L7.7 20.6 M12 9.4 L12 20.6 M16.3 9.4 L16.3 20.6"]],
};
/** From the left, in the order of the list: so no line has to cross another. */
export const WINDOWS = ["calendar", "mail", "music", "photos", "web browser"].map((name, i) => ({ name, mid: PLACES[i].mid, top: TOP }));
const box = (x, y, w, h) => `M${r1(x)} ${r1(y)}H${r1(x + w)}V${r1(y + h)}H${r1(x)}Z`;
const win = ({ name, mid }) => {
  const x = mid - W / 2;
  return [`<path class="p" stroke-width="2.2" d="${box(x, TOP, W, H)}"/>`, `<path class="s" stroke-width="1.6" d="${box(x, TOP, W, 24)}"/>`,
    ...[0, 1, 2].map((i) => `<circle class="p" stroke-width="1.2" cx="${r1(x + 14 + i * 14)}" cy="${TOP + 12}" r="4"/>`),
    ...GLYPH[name].map(([d, cls]) => `<path${cls ? ` class="${cls}"` : ""} stroke-width="1.7" d="${at(d, mid, TOP + 24 + (H - 24) / 2, 4.1)}"/>`)].join("\n");
};

// ---------------------------------------------------------------- the street and the shops
const street = `<path stroke-width="2" d="M118 ${FOOT}H1802"/><path class="pv" stroke-width="1.2" d="M118 ${FOOT + 9}H1802"/>`;
const groups = { ...Object.fromEntries(WINDOWS.map((w, i) => [`w${i}`, win(w)])), street, ...Object.fromEntries(PLACES.map((p) => [p.name, thick(facade(p.name))])) };
const body = Object.entries(groups).map(([k, items]) => `<g class="K K-${k}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">\n${items}\n</g>`).join("\n");
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  fs.writeFileSync(path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../row.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" fill="none" stroke="currentColor" data-plate="row" aria-label="Five shops in a row, seen from the front, and in their places five programs">\n${body}\n</svg>\n`);
  console.log(`row.svg  ${(body.length / 1024).toFixed(1)} KB`);
}
