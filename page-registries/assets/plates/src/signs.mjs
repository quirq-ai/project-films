// The map's own signs, as its style has them at v6.1.0 (lab/data/v6.1.0/symbols, CC0), placed by
// their middle. A tree is a circle there too. `cls` lets a scene bring one in by itself.
const at = (cx, cy, size, box = [14, 14]) => `transform="translate(${(cx - (size * box[0]) / Math.max(...box) / 2).toFixed(1)} ${(cy - (size * box[1]) / Math.max(...box) / 2).toFixed(1)}) scale(${(size / Math.max(...box)).toFixed(4)})"`;
const D = {
  bench: "m1,5 a.75,.75 0 0 0 0,1.5 h12 a.75,.75 0 0 0 0,-1.5 z m1,2 v3 h1.5 v-3 z m8.5,0 v3 h1.5 v-3 z",
  toilets: "m 6.25,0 0,14 1.5,0 0,-14 -1.5,0 z M 2.5,1 C 1.671573,1 1,1.6715729 1,2.5 1,3.3284271 1.671573,4 2.5,4 3.328427,4 4,3.3284271 4,2.5 4,1.6715729 3.328427,1 2.5,1 z m 9,0 C 10.671573,1 10,1.6715729 10,2.5 10,3.3284271 10.671573,4 11.5,4 12.328427,4 13,3.3284271 13,2.5 13,1.6715729 12.328427,1 11.5,1 z m -10,4 c -0.599722,0 -1,0.568545 -1,1 0,0.5273339 1.25,1.496636 1.25,2 C 1.75,8.555974 0,9 0,11 l 1.75,0 0,3 1.5,0 0,-3 L 5,11 C 5,9 3.25,8.529509 3.25,8 3.25,7.470492 4.5,6.5513036 4.5,6 4.5,5.5925147 4.075273,5 3.5,5 l -2,0 z M 10,5 C 9.472666,5 9,5.4804699 9,6 c 0,1 1.75,4.016073 1.75,5 l 0,3 1.5,0 0,-3 C 12.25,10.035543 14,7 14,6 14,5.446616 13.551304,5 13,5 l -3,0 z",
  fence: "M0,1 6,1 6,2 0,2z|M0,3 6,3 6,4 0,4z|M4,0 1,5 2,5 5,0z", // three shapes, one over the other
};
/** The sign for a ceremonial gate is five bars: two posts and three beams. */
export const FIVE = [[3, 0, 1, 14], [10, 0, 1, 14], [0, 2, 14, 1], [1, 4, 12, 1], [2, 6, 10, 1]];
export function sign(kind, cx, cy, size, cls = "") {
  const c = `class="sg sg-${kind}${cls ? ` ${cls}` : ""}" fill="currentColor" stroke="none"`;
  if (kind === "tree") return `<g ${c.replace('fill="currentColor" stroke="none"', 'fill="none" stroke="currentColor"')} stroke-width="1.8"><circle cx="${cx}" cy="${cy}" r="${size / 2}"/><path d="M${cx},${cy + size * 0.24}l${size * 0.24},${-size * 0.18}"/></g>`;
  if (kind === "cgate") return `<g ${c} ${at(cx, cy, size)}>${FIVE.map(([x, y, w, h]) => `<rect class="bar" x="${x}" y="${y}" width="${w}" height="${h}"/>`).join("")}</g>`;
  return `<g ${c} ${at(cx, cy, size, kind === "fence" ? [6, 5] : [14, 14])}>${D[kind].split("|").map((x) => `<path d="${x}"/>`).join("")}</g>`;
}
