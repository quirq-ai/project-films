// The two map sheets side by side (14, 20), a glass over each, and pins. On these maps near means
// alike: every corner is a thing, joined to the things next to it. Both towns stand on the one
// coastline; A and B differ in the streets. The glass shows the corner of the violin.
import { PINS, TOWN, coast, lanes, sheet } from "../../assets/plates/src/world.mjs";
import { draw, icon, iconCss, p100 } from "./_parts.mjs";

/** Where the pair sits: the middle of each sheet (map units are scaled by s), the glasses. */
// The glasses stay clear of both coasts: that the two are one line is what the pair is for.
export const PAIR = { s: 0.88, lx: 624, rx: 1296, gl: 238, gr: 1682, r: 127, z: 2.6 };
export const at = (side, y, [u, v]) => [(side === "l" ? PAIR.lx : PAIR.rx) + u * PAIR.s, y + (v + 18) * PAIR.s];
export const mapAt = (id, side, y, inner) => `<g class="map" id="${id}" transform="translate(${side === "l" ? PAIR.lx : PAIR.rx} ${y + 18 * PAIR.s}) scale(${PAIR.s})">${inner}</g>`;
/** A thing on the map, in a small round frame. */
export const pin = (id, kind, [u, v], cls = "") => `<g class="pin ${cls}" id="${id}" transform="translate(${u} ${v})"><g class="pi"><circle r="31"/>${draw(kind, { x: 0, y: 0, fit: kind === "guitar" ? 56 : 49, sw: 1.8 })}</g></g>`;
const GROW = { guitar: 1.18, necktie: 1.06, boot: 0.95, plug: 1.05, microphone: 1.12 };
/** The corners next to the violin, nearest first, each with the thing that stands there. */
const corners = (T, kinds) => {
  const [a, b] = PINS[T].violin;
  const o = [];
  // nearest first, leaving out a corner too close to one already taken for both to be seen
  for (const p of TOWN[T].pts.slice(1).sort((p, q) => Math.hypot(p[0] - a, p[1] - b) - Math.hypot(q[0] - a, q[1] - b)))
    if (o.length < kinds.length && o.every((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) > 26.5)) o.push(p);
  return kinds.map((k, i) => [k, o[i]]);
};
/** A glass over the violin's corner of town T, with the things next to it. y: its middle. */
export const glass = (id, side, y, T, kinds) => {
  const { r, z } = PAIR, x = side === "l" ? PAIR.gl : PAIR.gr, [u, v] = PINS[T].violin;
  const thing = (k, [a, b], me) => `<g class="cor${me ? " me" : ""}"><circle cx="${a}" cy="${b}" r="${me ? 15 : 13}"/>${draw(k, { x: a, y: b, fit: (me ? 26 : 21.5) * (GROW[k] ?? 1), sw: me ? 1 : 0.88 })}</g>`;
  return `<div class="glass" id="${id}" style="left:${x - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px"><svg width="${2 * r}" height="${2 * r}" viewBox="${-r} ${-r} ${2 * r} ${2 * r}"><g class="map" transform="scale(${z}) translate(${-u} ${-v})">${lanes(T)}${corners(T, kinds).map(([k, p]) => thing(k, p)).join("")}${thing("violin", [u, v], true)}</g></svg></div>`;
};
/** The ring on the map that the glass enlarges, and two lines to the glass. */
export const sight = (id, side, y, T) => {
  const [x0, y0] = at(side, y, PINS[T].violin), r0 = (PAIR.r / PAIR.z) * PAIR.s, x1 = side === "l" ? PAIR.gl : PAIR.gr, y1 = y;
  const d = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0), b = Math.acos((r0 - PAIR.r) / d);
  const l = [b, -b].map((q) => `M${(x0 + r0 * Math.cos(a + q)).toFixed(1)} ${(y0 + r0 * Math.sin(a + q)).toFixed(1)}L${(x1 + PAIR.r * Math.cos(a + q)).toFixed(1)} ${(y1 + PAIR.r * Math.sin(a + q)).toFixed(1)}`).join("");
  return p100(`<g class="sight" id="${id}"><circle cx="${x0.toFixed(1)}" cy="${y0.toFixed(1)}" r="${r0.toFixed(1)}"/><path d="${l}"/></g>`);
};
/** Whose map is whose: the eye and the book over the two sheets. */
export const heads = (id, y) => ["sees", "reads"].map((x, i) => `<div class="hd" id="${id}-h${i + 1}" style="left:${(i ? PAIR.rx : PAIR.lx) - 282}px;top:${y - 231}px">${icon(x, 34)}<span>${x.toUpperCase()}</span></div>`).join("");
export const pairCss = (sc) => `${iconCss(sc)}
${sc} .hd { position: absolute; display: flex; align-items: center; gap: 12px; font: 500 22px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--ink); white-space: nowrap; }
${sc} .over { position: absolute; inset: 0; overflow: visible; fill: none; }
${sc} .pin circle { fill: var(--surface); stroke: var(--link); stroke-width: 2.8; }
${sc} .sight circle, ${sc} .sight path { fill: none; stroke: var(--ink); stroke-width: 2.2; stroke-dasharray: 100 110; }
${sc} .glass { position: absolute; border-radius: 50%; background: var(--surface); overflow: hidden; border: 5px solid var(--ink); margin: -5px; box-sizing: content-box; box-shadow: 0 30px 60px -28px rgba(28,27,24,.5), inset 0 0 0 3px var(--surface), inset 0 0 0 4.5px var(--con); }
${sc} .glass .m-lanes { stroke-width: 0.8; }
${sc} .glass .m-mains { stroke-width: 1.1; }
${sc} .glass .cor circle { fill: var(--surface); stroke: var(--con); stroke-width: 0.6; }
${sc} .glass .cor.me circle { stroke: var(--link); stroke-width: 1.3; }
`;
export { coast, lanes, sheet, PINS };
