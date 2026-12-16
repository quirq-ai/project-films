// The board on the hall's wall: six jobs, one under the other. The job's name is painted on a board that
// stays. Beside it hangs a wooden slat with three painted sides, WAITING, IN PROGRESS and DONE, on a pin at
// each end. Like the hall it is only proposed, so it's blue, and every edge is dashed.
//
// The slats turn in _motion.mjs (H.slats): a slat is a three-sided bar seen from the front, so while it
// turns two of its sides show, one getting narrower and one wider.
import { ME, dashD, dbox, dpoly, hatch, p, pt, r1, ring } from "../../assets/plates/src/kit.mjs";
import { JOBS } from "../../assets/plates/src/market-geo.mjs";

export const WORDS = { w: "WAITING", p: "IN PROGRESS", d: "DONE" };
const SHAPES = /<(path|line|circle|ellipse|rect|polyline|polygon)\b(?![^>]*pathLength)/g;
/** Every line can be drawn on (film.css counts a path as 100 long). */
export const dress = (s) => s.replace(SHAPES, '<$1 pathLength="100"');
/** A drawing of a scene's own, on the same sheet of 1920 x 1080. */
export const sheet = (id, body, more = "") => `<svg class="plate-svg own" id="${id}" viewBox="0 0 1920 1080" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"${more}>${dress(body)}</svg>`;

/** Where things are on a board: the middle of row i, the slats' left end, middle and right end. */
export const boardAt = (B) => ({ row: (i) => B.y + i * B.pitch, sl: B.x + B.names + B.gap, sm: B.x + B.names + B.gap + B.slats / 2, sr: B.x + B.names + B.gap + B.slats, top: B.y - B.h / 2, foot: B.y + 5 * B.pitch + B.h / 2 });

const txt = (cls, x, y, s, size, more = "") => `<text class="${cls}" x="${r1(x)}" y="${r1(y)}" font-size="${r1(size)}"${more}>${s}</text>`;
/** One side of a slat, round its own middle. */
function side(state, w, h) {
  const on = h > 34 ? 12 : 8, off = h > 34 ? 7 : 5, i = h > 34 ? 5 : 3, x = -w / 2, y = -h / 2, size = h * (h > 34 ? 0.72 : 0.8);
  const panel = [[x + i, y + i], [-x - i, y + i], [-x - i, -y - i], [x + i, -y - i]];
  return `<g class="fc ${state}"><path class="bk" d="M${[[x, y], [-x, y], [-x, -y], [x, -y]].map(pt).join("L")}Z"/>`
    + `<path class="pn" d="M${panel.map(pt).join("L")}Z"/>${state === "p" ? `<path class="ht" stroke-width="1" d="${hatch(panel, h > 34 ? 9 : 6, -45)}"/>` : ""}`
    + `<path class="ed" stroke-width="${h > 34 ? 2.2 : 1.6}" d="${dashD([[x, y], [-x, y], [-x, -y], [x, -y], [x, y]], on, off)}"/>`
    + `${state === "p" ? `<path class="pl" d="M${[[-size * 2.62, -size * 0.42], [size * 2.62, -size * 0.42], [size * 2.62, size * 0.42], [-size * 2.62, size * 0.42]].map(pt).join("L")}Z"/>` : ""}`
    + txt("display", h > 34 ? 2 : 1, size * 0.34, WORDS[state], size, ` text-anchor="middle" letter-spacing="${r1(size * 0.08)}"`) + `</g>`;
}
/** One slat. id-rN. states: the sides it needs in this scene, the one that shows at the start first. */
export const slat = (id, i, cx, cy, w, h, states) => `<g class="sl" id="${id}-r${i}" transform="translate(${r1(cx)} ${r1(cy)})">${[...states].map((s, j) => side(s, w, h).replace('<g class="fc', `<g${j ? ' transform="scale(1 0)"' : ""} class="fc`)).join("")}</g>`;

/** The grain of the wood, at the empty end of a name board. */
const grain = (B, i, y) => { const x1 = B.x + B.names - 12, x0 = x1 - B.names * 0.2, k = (i * 37) % 11; return `<path class="gr" stroke-width="1" d="M${r1(x0 + k * 3)} ${r1(y - B.h * 0.26)}Q${r1((x0 + x1) / 2)} ${r1(y - B.h * 0.26 - 4 + k * 0.6)} ${r1(x1)} ${r1(y - B.h * 0.24)}M${r1(x0 + 26 - k)} ${r1(y - 2)}Q${r1((x0 + x1) / 2 + 14)} ${r1(y + 4 - k * 0.5)} ${r1(x1)} ${r1(y - 1)}M${r1(x0 + 8 + k * 2)} ${r1(y + B.h * 0.25)}Q${r1((x0 + x1) / 2)} ${r1(y + B.h * 0.2)} ${r1(x1)} ${r1(y + B.h * 0.26)}"/>`; };
/** The whole board. states: for each job the sides it needs, e.g. ["pd", "p", "p", "d", "d", "d"]. */
export function board(id, B, states, { frame = true } = {}) {
  const a = boardAt(B), big = B.h > 34, f = ME, s = [], on = big ? 12 : 8, off = big ? 7 : 5;
  if (frame) {
    const t = a.top - (big ? 19 : 10), b = a.foot + (big ? 19 : 10), l = B.x - (big ? 24 : 13), r = a.sr + (big ? 34 : 18), th = big ? 10 : 6;
    s.push(`<g class="fr" id="${id}-fr">`, dpoly(f, [[l, b], [l, t], [r, t], [r, b], [l, b]], big ? 2.4 : 1.8, "", false, on + 2, off), dpoly(f, [[l + th, b - th], [l + th, t + th], [r - th, t + th], [r - th, b - th], [l + th, b - th]], big ? 1.4 : 1, "", false, on, off), "</g>");
  }
  for (let i = 0; i < 6; i++) {
    const y = a.row(i), size = B.h * (big ? 0.56 : 0.76);
    s.push(`<g class="nm" id="${id}-n${i}">`, dbox(f, B.x, y - B.h / 2, B.names, B.h, big ? 1.8 : 1.3, "bg", on, off), big ? grain(B, i, y) : "", txt("serif", B.x + (big ? 18 : 9), y + size * 0.33, JOBS[i], size), "</g>");
    const q = big ? 3.6 : 2.2, e = a.sr + (big ? 12 : 6);
    s.push(`<g class="pins" id="${id}-p${i}">`, p(f, `M${a.sl - B.gap} ${y}L${a.sl} ${y}M${a.sr} ${y}L${a.sr + (big ? 24 : 12)} ${y}`, big ? 2 : 1.3), ring(f, a.sl - B.gap / 2, y, q, q, 1.4, "bg"), ring(f, e, y, q, q, 1.4, "bg"), "</g>");
    s.push(slat(id, i, a.sm, y, B.slats, B.h, states[i]));
  }
  return `<g class="board">${s.join("\n")}</g>`;
}

export const boardCss = (sc) => `
${sc} .board { color: var(--link); }
${sc} .plate-svg .board .gr { stroke: color-mix(in oklab, var(--link) 34%, var(--bg)); }
${sc} .plate-svg .board text { fill: var(--link); }
${sc} .plate-svg .sl { color: var(--link); }
${sc} .plate-svg .fc .bk { fill: var(--bg); stroke: none; }
${sc} .plate-svg .fc .pn { stroke: none; }
${sc} .plate-svg .fc.w .pn { fill: var(--surface); }
${sc} .plate-svg .fc.p .pn { fill: color-mix(in oklab, var(--link) 15%, var(--bg)); }
${sc} .plate-svg .fc.p .pl { stroke: none; fill: color-mix(in oklab, var(--link) 15%, var(--bg)); }
${sc} .plate-svg .fc.p .ht { stroke: color-mix(in oklab, var(--link) 46%, var(--bg)); }
${sc} .plate-svg .fc.d .pn { fill: var(--link); }
${sc} .plate-svg .sl .fc text { fill: var(--link); }
${sc} .plate-svg .sl .fc.d text { fill: var(--bg); }
`;
