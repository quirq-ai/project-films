// What moves on the airfield: the planes, the cafe's shutter and the snow. The airfield itself is a
// plate (assets/plates/src/airfield.mjs).
import { GROUND, CAFE } from "../../assets/plates/src/stage-geo.mjs";
export { GROUND, CAFE };

/** A small plane with its nose to the right, drawn about (0, 0): its middle. Its wheels (.gear) stand
 *  on the ground when its middle is WHEELS above it. */
export const WHEELS = 41;
export const plane = (id, x, y, turn = 0, size = 1, wheels = true) => `<svg class="plane" id="${id}" viewBox="-110 -60 220 120" style="left:${x - 110 * size}px;top:${y - 60 * size}px;width:${220 * size}px;height:${120 * size}px"><g transform="rotate(${turn})">
${wheels ? '<g class="gear"><path d="M50 12V31M-9 18V31"/><circle cx="50" cy="35" r="5"/><circle cx="-9" cy="35" r="5.5"/></g>' : ""}<path d="M4 -14L-12 -28L-22 -28L-16 -14"/>
<path class="B" d="M84 3C82 -6 66 -14 50 -15H-38C-52 -15 -60 -17 -66 -21L-80 -46H-93L-84 -12C-87 -8 -86 -4 -82 -2C-60 6 -40 13 -20 14H48C66 14 84 11 84 3Z"/>
<path class="H" d="M53 -13V-5H71Q66 -10 53 -13ZM58 -13V-5"/>
<path class="H" d="M-82 2C-50 4 30 5 83 5"/>
<g class="W">${Array.from({ length: 9 }, (_, i) => `<circle cx="${40 - i * 10.5}" cy="-5" r="2.5"/>`).join("")}</g>
<path class="B" d="M-70 -9L-94 4H-105L-87 -12Z"/>
<path class="B" d="M-14 14C-14 8 14 8 18 13V22C12 27 -12 27 -14 21Z"/><path class="H" d="M12 10V26"/>
<path class="B" d="M14 5L-22 34H-39L-20 5Z"/><path class="H" d="M4 9L-28 32"/></g></svg>`;

export const airCss = (r) => `
${r} .plane { position: absolute; fill: none; stroke: var(--ink); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; overflow: visible; }
${r} .plane .B { fill: var(--surface); } ${r} .plane .H { stroke-width: 1.5; stroke: var(--ink2); } ${r} .plane .W circle { fill: var(--ink); stroke: none; } ${r} .plane .gear circle { fill: var(--surface); }
${r} .plate-airfield .L-lbl { color: var(--ink); }
${r} .shut { position: absolute; left: ${CAFE.sh.x}px; top: ${CAFE.sh.y - 4}px; width: ${CAFE.sh.w}px; height: ${CAFE.sh.h + 3}px; overflow: hidden; }
${r} .shut i { position: absolute; inset: 0; box-sizing: border-box; border: 2.6px solid var(--ink); border-bottom-width: 6px; background: repeating-linear-gradient(color-mix(in oklab, var(--ink) 60%, var(--surface)) 0 1.6px, var(--surface) 1.6px 8px); }
${r} .sky { position: absolute; left: 110px; top: 628px; width: 1700px; height: 252px; overflow: hidden; }
${r} .snow { position: absolute; left: 0; top: 0; width: 1700px; height: 504px; overflow: visible; fill: var(--ink); }
`;
export const shutter = (p) => `<div class="shut"><i id="${p}-shut"></i></div>`;

// Three sheets of flakes, each twice as high as the sky and the same in both halves, so that a sheet
// can fall by half its height and be where it began.
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const snow = (p) => `<div class="sky" id="${p}-sky" data-layout-ignore>${[[46, 1.5, 0.5], [40, 2.3, 0.7], [26, 3.4, 0.9]].map(([n, r, o], s) => `<svg class="snow" id="${p}-snow${s}" viewBox="0 0 1700 504" style="opacity:${o}">${Array.from({ length: n }, (_, i) => { const x = rnd(i + s * 100) * 1700, y = rnd(i * 3.7 + s * 50 + 7) * 252; return [0, 252].map((d) => `<circle cx="${x.toFixed(0)}" cy="${(y + d).toFixed(0)}" r="${(r * (0.8 + 0.4 * rnd(i + 900))).toFixed(1)}"/>`).join(""); }).join("")}</svg>`).join("")}</div>`;
