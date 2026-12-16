// The small things that move through the film, as SVG in plate units: the receipts, the program on the
// small computer's screen with its total, the two thin arrows.
import { B, at, rectAt } from "./_mount.mjs";

const r = (n) => Math.round(n * 10) / 10;

/** A receipt with its amount, centred on (x, y); w is its width. */
export function slip(id, n, x, y, { w = 58, on = false, size, rot = 0 } = {}) {
  const h = w * 1.32, t = w / 6;
  let zig = "";
  for (let i = 0; i < 6; i++) zig += `L${r(w / 2 - (i + 0.5) * t)} ${r(h / 2 - (i % 2 ? 0 : 6))}L${r(w / 2 - (i + 1) * t)} ${r(h / 2)}`;
  return `<g class="slip${on ? " on" : ""}" id="${id}"><g transform="translate(${r(x)} ${r(y)})${rot ? ` rotate(${rot})` : ""}"><path class="p" d="M${r(-w / 2)} ${r(h / 2)}L${r(-w / 2)} ${r(-h / 2)}L${r(w / 2)} ${r(-h / 2)}L${r(w / 2)} ${r(h / 2)}${zig}Z"/><path class="l" d="M${r(-w * 0.3)} ${r(-h * 0.33)}H${r(w * 0.3)}M${r(-w * 0.3)} ${r(-h * 0.24)}H${r(w * 0.08)}"/><text class="num" text-anchor="middle" y="${r(h * 0.27)}" font-size="${size ?? r(w * 0.72)}">${n}</text></g></g>`;
}

/** The six lines of the program, as strokes, in a box [x, y, w, h]. Their lengths are those of the real lines. */
export const CODE = [["total=0", 0], ["while read n", 0], ["do", 0], ["total=$((total + n))", 1], ['echo "total $total"', 1], ["done", 0]];
export function codeLines(id, [x, y, w, h], cls = "code") {
  const u = w / 24, g = h / 6;
  return `<g class="${cls}" id="${id}">${CODE.map(([t, ind], i) => `<path class="dr" pathLength="100" d="M${r(x + ind * 2 * u)} ${r(y + (i + 0.5) * g)}H${r(x + (ind * 2 + t.length) * u)}"/>`).join("")}</g>`;
}

/** The screen of the small computer: the program above, its last answer below. totals: { id: value }. */
export function screen(b, p, totals, { size = 62, cls = "" } = {}) {
  const [x, y, w, h] = rectAt(b, B.SCR), s = b.s;
  const label = `<text class="mo tot" x="${r(x + 16 * s)}" y="${r(y + h - 20 * s)}" font-size="${r(19 * s)}" letter-spacing="${r(1.2 * s)}">total</text>`;
  const nums = Object.entries(totals).map(([id, v]) => `<text class="num tot ${cls}" id="${p}-${id}" x="${r(x + w - 18 * s)}" y="${r(y + h - 18 * s)}" text-anchor="end" font-size="${r(size * s)}">${v}</text>`).join("");
  return codeLines(`${p}-code`, [x + 16 * s, y + 10 * s, 118 * s, 62 * s]) + `<g id="${p}-lab">${label}</g>` + nums;
}

/** How far below the top of its bay a value lies in the memory bar: clear of the word MEMORY. */
export const MEM_Y = 51;
/** A value lying in the memory bar, or a note in the disk's bay. */
export function inMemory(b, id, v, { w = 62 } = {}) {
  const [x, y] = at(b, B.MEM[0] + B.MEM[2] / 2, B.MEM[1] + MEM_Y), s = b.s;
  return `<g class="cell" id="${id}"><rect class="dr" pathLength="100" x="${r(x - (w / 2) * s)}" y="${r(y - 23 * s)}" width="${r(w * s)}" height="${r(46 * s)}" rx="${r(4 * s)}"/><text class="num" x="${r(x)}" y="${r(y + 13.5 * s)}" text-anchor="middle" font-size="${r(42 * s)}">${v}</text></g>`;
}

/** The two thin arrows: one in on the left, one out on the right. Both end short of what they reach. */
export function arrow(id, x1, x2, y, { head = 11 } = {}) {
  const d = x2 > x1 ? 1 : -1;
  return `<path class="dr ar" pathLength="100" id="${id}" d="M${r(x1)} ${r(y)}H${r(x2)}M${r(x2 - d * head)} ${r(y - head * 0.62)}L${r(x2)} ${r(y)}L${r(x2 - d * head)} ${r(y + head * 0.62)}"/>`;
}

/** A message: a small envelope, centred on (x, y). */
export function message(id, x, y, { w = 54, on = false } = {}) {
  const h = w * 0.66;
  return `<g class="slip${on ? " on" : ""}" id="${id}"><g transform="translate(${r(x)} ${r(y)})"><rect class="p" x="${r(-w / 2)}" y="${r(-h / 2)}" width="${r(w)}" height="${r(h)}" rx="3"/><path class="p" style="fill:none" d="M${r(-w / 2)} ${r(-h / 2 + 2)}L0 ${r(h * 0.14)}L${r(w / 2)} ${r(-h / 2 + 2)}"/></g></g>`;
}

/** The place where something is stopped. */
export const cross = (id, x, y, n = 13) => `<path class="dr" pathLength="100" id="${id}" d="M${r(x - n)} ${r(y - n)}L${r(x + n)} ${r(y + n)}M${r(x + n)} ${r(y - n)}L${r(x - n)} ${r(y + n)}"/>`;

/** A password, which the film only ever shows as dots. */
export const DOTS = "\u2022".repeat(8);
export function tag(id, x, y, { w = 112, on = false } = {}) {
  const h = 38, d = Array.from({ length: 8 }, (_, i) => `<circle class="dot" cx="${r(-w / 2 + 26 + i * ((w - 38) / 7))}" cy="0" r="3.6"/>`).join("");
  return `<g class="slip tag${on ? " on" : ""}" id="${id}"><g transform="translate(${r(x)} ${r(y)})"><rect class="p" x="${r(-w / 2)}" y="${-h / 2}" width="${w}" height="${h}" rx="6"/><circle class="l" cx="${r(-w / 2 + 11)}" cy="0" r="4"/>${d}</g></g>`;
}

/** The agent's board: what it sent, and what came back. rows: [[id, left, right], ...]; top is the first row's. */
export const boardCss = (sc, [left, top], width, height = 376) => `
${sc} .board { position: absolute; left: ${left}px; top: ${top}px; width: ${width}px; height: ${height}px; background: var(--surface); border: 2.5px solid var(--ink); border-radius: 10px; box-shadow: 0 24px 50px -30px rgba(28,27,24,.4); }
${sc} .board .h { position: absolute; left: 22px; top: 20px; font: 600 19px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--ink); white-space: nowrap; }
${sc} .board .r { position: absolute; left: 22px; right: 22px; display: flex; justify-content: space-between; font: 400 23px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
${sc} .board .r b { font-weight: 500; color: var(--ink); }
${sc} .board .r.on b { color: var(--link); font-weight: 600; }`;
export const board = (p, rows, { top = 238, step = 46, extra = "" } = {}) => `<div class="board" id="${p}-b"><div class="h">THE AGENT</div>${rows.map(([id, a, b, cls = ""], i) => `<div class="r ${cls}" id="${p}-${id}" style="top:${top + i * step}px"><span>${a}</span><b>${b}</b></div>`).join("")}${extra}</div>`;
