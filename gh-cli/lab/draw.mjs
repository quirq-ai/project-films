// The drawing the story is about: a heron for a bird guide, with short legs and then with long ones.
// Writes heron-short and heron-long as .svg (the lines) and .png (the file that goes into the project).
//   node lab/draw.mjs
import { writeFileSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chrome } from "../scripts/chrome.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const W = 600, H = 800, WATER = 690;
const INK = "#2b2a27", SLATE = "#8fa0a8", PALE = "#e9e6dc", BILL = "#d9a441", REED = "#7d8b5a", WET = "#9db7bd";

/** `leg` is the length of the legs. The feet always stand on the same spot in the water. */
export function heron(leg) {
  const hip = 452, lift = WATER - hip - leg;           // move the bird down so that its feet reach the water
  const one = (x, lean) => {
    const knee = hip + leg * 0.48, foot = hip + leg;
    return `<path d="M${x} ${hip} L${x + lean} ${knee} L${x - 2} ${foot}" stroke="${INK}" stroke-width="7" fill="none"/>
    <circle cx="${x + lean}" cy="${knee}" r="6.5" fill="${INK}"/>
    <path d="M${x - 2} ${foot} l-34 7 M${x - 2} ${foot} l-22 15 M${x - 2} ${foot} l22 8" stroke="${INK}" stroke-width="5" fill="none"/>`;
  };
  return `<g transform="translate(0 ${lift})" stroke-linecap="round" stroke-linejoin="round">
    ${one(322, 13)}
    ${one(362, 15)}
    <path d="M238 322 C262 270 336 262 398 306 C452 344 500 398 548 452 C500 446 470 456 430 462 C352 478 262 458 240 392 C232 366 230 342 238 322 Z" fill="${SLATE}" stroke="${INK}" stroke-width="6"/>
    <path d="M238 330 C236 388 262 430 314 452 C276 450 246 424 240 390 Z" fill="${PALE}" stroke="none"/>
    <path d="M300 318 C372 322 436 372 486 432 M302 350 C356 356 406 390 446 438 M300 384 C340 390 374 410 398 440" stroke="${INK}" stroke-width="4" fill="none" opacity=".72"/>
    <path d="M250 352 C186 316 188 262 226 226 C256 198 254 162 226 142 C208 130 182 136 176 154 C172 168 182 180 196 184 C212 190 212 202 196 218 C146 268 150 344 240 396 Z" fill="${PALE}" stroke="${INK}" stroke-width="6"/>
    <path d="M196 236 C180 258 176 280 182 304 M212 246 C200 266 198 288 206 312" stroke="${INK}" stroke-width="4" fill="none" stroke-dasharray="10 12"/>
    <path d="M180 148 C206 124 238 138 254 160 C282 168 308 188 326 214 C296 196 270 186 244 182 C238 160 212 146 180 148 Z" fill="${INK}" stroke="${INK}" stroke-width="3"/>
    <path d="M178 150 L52 172 L180 174 Z" fill="${BILL}" stroke="${INK}" stroke-width="5"/>
    <circle cx="200" cy="158" r="6" fill="${INK}"/>
  </g>`;
}

export const page = (leg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="#fbf8ef"/>
  <path d="M470 ${WATER + 6} C474 600 462 520 480 430 M500 ${WATER + 4} C500 610 520 560 512 480 M528 ${WATER + 8} C524 640 538 590 546 540" stroke="${REED}" stroke-width="8" fill="none" stroke-linecap="round"/>
  <path d="M480 430 q-9 -42 4 -72 q13 32 -4 72 Z" fill="#7a5a38" stroke="${INK}" stroke-width="3"/>
  ${heron(leg)}
  <path d="M60 ${WATER + 10} h150 M236 ${WATER + 14} h190 M452 ${WATER + 12} h96 M110 ${WATER + 36} h120 M270 ${WATER + 38} h210 M190 ${WATER + 62} h160" stroke="${WET}" stroke-width="7" fill="none" stroke-linecap="round"/>
</svg>
`;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const [name, leg] of [["heron-short", 84], ["heron-long", 238]]) {
    writeFileSync(join(here, `${name}.svg`), page(leg));
    const html = join(here, `.${name}.html`);
    writeFileSync(html, `<style>*{margin:0}svg{display:block;width:900px;height:1200px}</style>${page(leg)}`);
    execFileSync(chrome(), ["--headless", "--disable-gpu", "--hide-scrollbars", "--window-size=900,1200", `--screenshot=${join(here, `${name}.png`)}`, `file://${html}`], { stdio: "ignore" });
    rmSync(html);
  }
}
