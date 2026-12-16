// The map: a round chart on which each description is one dot. Its rim is the edge of the toy's
// world: descriptions there are scaled to one size (length 2.83, the root of 8), so on any flat
// view of them no dot can lie further out. Drawn around (0, 0).

const n = (v) => Math.round(v * 10) / 10;
export const RIM = Math.sqrt(8);

export function chartSvg({ r, lod = 2 }) {
  const o = [];
  const ring = r * (lod ? 0.047 : 0.07), c = (a) => Math.cos((a * Math.PI) / 180), s = (a) => Math.sin((a * Math.PI) / 180);
  // the dial: an outer line, a chequered border like a chart's, an inner line
  const r0 = r + ring, rm = r + ring * 0.45;
  o.push(`<circle class="fb m" cx="0" cy="0" r="${n(r0)}"/>`);
  let d = "";
  const step = lod ? 5 : 10;
  for (let a = 0; a < 360; a += step * 2) d += `M${n(r0 * c(a))},${n(r0 * s(a))}A${n(r0)},${n(r0)} 0 0,1 ${n(r0 * c(a + step))},${n(r0 * s(a + step))}L${n(rm * c(a + step))},${n(rm * s(a + step))}A${n(rm)},${n(rm)} 0 0,0 ${n(rm * c(a))},${n(rm * s(a))}Z`;
  o.push(`<path class="blk" d="${d}"/>`);
  o.push(`<circle class="d" cx="0" cy="0" r="${n(rm)}"/><circle class="m" cx="0" cy="0" r="${n(r)}"/>`);
  // inside: two faint circles, the cross lines, ticks on them
  d = `M${n(-r)},0H${n(r)}M0,${n(-r)}V${n(r)}`;
  o.push(`<path class="c" d="${d}"/><circle class="c" cx="0" cy="0" r="${n(r / 3)}"/><circle class="c" cx="0" cy="0" r="${n((2 * r) / 3)}"/>`);
  if (lod > 1) {
    d = "";
    for (let i = -11; i <= 11; i++) if (i) { const x = (i * r) / 12, t = i % 4 ? 4 : 8; d += `M${n(x)},${-t}V${t}M${-t},${n(x)}H${t}`; }
    o.push(`<path class="c" d="${d}"/>`);
    d = "";
    for (let a = 45; a < 360; a += 90) d += `M${n(r * 0.36 * c(a))},${n(r * 0.36 * s(a))}L${n(r * c(a))},${n(r * s(a))}`;
    o.push(`<path class="c" d="${d}"/>`);
  }
  return o.join("");
}
