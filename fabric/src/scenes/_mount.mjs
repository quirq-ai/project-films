// Placement and colours shared by the scenes. PL: a 1600x1000 plate at 0.9, its y 40 at screen
// y 150. at(x, y) is the screen position of a plate point, for what a scene lays over a plate.
export const PL = { s: 0.9, x: 240, y: 114, w: 1440, h: 900 };
export const at = (x, y, m = PL) => [Math.round(m.x + x * m.s), Math.round(m.y + y * m.s)];
export const box = (m) => `left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px`;
export const pos = (x, y, m = PL) => {
  const [a, b] = at(x, y, m);
  return `left:${a}px;top:${b}px`;
};

/** Keyed groups take the ink (fine ones, whose key ends in d, a softer ink). `hl` names the
 *  groups in the accent. .solid is paper, so a thing in front hides what is behind it; .lit is a
 *  lit window; `halo` gives a group's text room on lines. */
export const plateCss = (sc, { hl = "", halo = "" } = {}) => {
  const each = (keys, css) => keys.split(" ").filter(Boolean).map((k) => css(`${sc} .plate-svg .K-${k}`)).join("\n");
  return `
${sc} .plate-svg .K { color: var(--ink); }
${sc} .plate-svg .K text { fill: var(--ink); }
${sc} .plate-svg .K[class$="d"] { color: var(--ink2); }
${sc} .plate-svg .solid { fill: var(--surface); stroke: none; }
${sc} .plate-svg .lit { fill: color-mix(in oklab, var(--link) 20%, var(--surface)); stroke: none; }
${each(hl, (q) => `${q} { color: var(--link); } ${q} text { fill: var(--link); }`)}
${each(halo, (q) => `${q} text { paint-order: stroke; stroke: var(--surface); stroke-width: 13px; stroke-linejoin: round; }`)}
`;
};

/** A plate with only the groups a scene shows: pick(ctx.plate("quay"), "hg hgd ..."). */
export const pick = (svg, use) => {
  const on = new Set(use.split(" "));
  return svg.replace(/<g class="K K-([\w-]+)"[\s\S]*?<\/g>\n?/g, (g, key) => (on.has(key) ? g : ""));
};

/** The quay's houses, and what most frames show with them. */
export const HOUSES = "hg hgd hr hrd hi hid ng nr ni fence fenced";
export const BOOKS = "bg bgd br brd bi bid";

/** Strokes of an inline drawing need pathLength, as the plates' do. */
export const ink = (items) => [].concat(items).join("").replace(/<(path|line|circle|ellipse|rect|polyline)\b(?![^>]*pathLength)/g, '<$1 pathLength="100"');
