// The letter: the film's one drawing. A sheet folded in three, a postmark with its number, and a
// part in each third: your sentence (the one blue line), the instructions, the tools. It keeps
// these marks at every size, so that it is always the same letter: written in 05, piled in 06 and
// 14, missing a page in 07, answered in 09, and sent three times in 13.
import { L } from "./_mount.mjs";

export const ASPECT = 0.85; // width over height
const n1 = (v) => Math.round(v * 10) / 10;

/** A letter drawn in strokes, at (x, y) with height h. n is the number in its postmark.
 *  o: { text: false } leaves the three parts empty (for a scene that writes them itself);
 *  tall: the sheet's whole height when something was added under the first h. */
export function letter(x, y, h, { n = 1, parts = true, tall = h, id = "", sw = 1 } = {}) {
  const w = h * ASPECT, t = h / 3, m = w * 0.1, r = w * 0.072, cx = x + w - m - r, cy = y + m * 0.62 + r;
  const tick = Math.max(5, w * 0.03);
  const crease = (yy) => `<path ${L} class="lt-c" d="M${n1(x - tick)} ${n1(yy)}H${n1(x + w + tick)}"/>`;
  const line = (cls, yy, x0, len) => `<path ${L} class="${cls}" d="M${n1(x + m + x0 * w)} ${n1(yy)}h${n1(len * w)}"/>`;
  const s = [
    `<rect ${L} class="lt-o" x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(tall)}"/>`,
    crease(y + t), crease(y + 2 * t),
    `<circle ${L} class="lt-m" cx="${n1(cx)}" cy="${n1(cy)}" r="${n1(r)}"/>`,
    `<circle ${L} class="lt-m2" cx="${n1(cx)}" cy="${n1(cy)}" r="${n1(r * 0.7)}"/>`,
  ];
  if (tall > h + 1) s.push(crease(y + h));
  for (const k of [-0.42, 0, 0.42]) s.push(`<path ${L} class="lt-m2" d="M${n1(cx - r * 2.9)} ${n1(cy + k * r)}q${n1(r * 0.24)} ${n1(-r * 0.2)} ${n1(r * 0.48)} 0t${n1(r * 0.48)} 0t${n1(r * 0.48)} 0t${n1(r * 0.48)} 0"/>`);
  if (n) s.push(`<text class="lt-n" x="${n1(cx)}" y="${n1(cy + r * 0.27)}" font-size="${n1(r * 0.82)}" text-anchor="middle">${n}</text>`);
  if (parts) {
    s.push(line("lt-s", y + t * 0.7, 0, 0.74));
    s.push(line("lt-i", y + t * 1.34, 0, 0.8), line("lt-i", y + t * 1.56, 0, 0.72), line("lt-i", y + t * 1.78, 0, 0.5));
    for (const [k, len] of [[2.34, 0.52], [2.6, 0.64], [2.86, 0.44]].slice(0, h > 70 ? 3 : 2)) {
      const q = Math.max(4, w * 0.045);
      s.push(`<rect ${L} class="lt-t" x="${n1(x + m)}" y="${n1(y + t * k - q)}" width="${n1(q * 1.5)}" height="${n1(q * 1.5)}"/>`, line("lt-t", y + t * k - q * 0.25, 0.12, len));
    }
  }
  return `<g class="letter"${id ? ` id="${id}"` : ""} style="--sw:${sw}">${s.join("")}</g>`;
}

/** The letter's look. Keep the blue for your sentence. */
export const letterCss = (sc) => `
${sc} .ink .letter { stroke-width: calc(2.6px * var(--sw)); }
${sc} .ink .lt-o { fill: var(--surface); }
${sc} .ink .lt-c { stroke: var(--con); stroke-width: calc(1.5px * var(--sw)); }
${sc} .ink .lt-m { stroke: var(--ink); stroke-width: calc(2px * var(--sw)); }
${sc} .ink .lt-m2 { stroke: var(--ink2); stroke-width: calc(1.3px * var(--sw)); }
${sc} .ink .lt-n { fill: var(--ink); stroke: none; font-family: "JetBrains Mono", monospace; font-weight: 600; }
${sc} .ink .lt-s { stroke: var(--link); stroke-width: calc(5px * var(--sw)); }
${sc} .ink .lt-i { stroke: var(--ink2); stroke-width: calc(2px * var(--sw)); }
${sc} .ink .lt-t { stroke: var(--ink2); stroke-width: calc(1.7px * var(--sw)); }
`;

/** The slip: the model's answer, a ticket with bitten corners. The path of its outline. */
export const slipPath = (x, y, w, h, q = 14) => `M${n1(x + q)} ${n1(y)}H${n1(x + w - q)}A${q} ${q} 0 0 0 ${n1(x + w)} ${n1(y + q)}V${n1(y + h - q)}A${q} ${q} 0 0 0 ${n1(x + w - q)} ${n1(y + h)}H${n1(x + q)}A${q} ${q} 0 0 0 ${n1(x)} ${n1(y + h - q)}V${n1(y + q)}A${q} ${q} 0 0 0 ${n1(x + q)} ${n1(y)}Z`;
