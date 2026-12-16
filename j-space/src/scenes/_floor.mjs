// Floor 67 pulled out of the tower (08, 14), and the two ways the answer could come about
// (08, 10, 11): through the room, or past it, with the room only an echo.
import { box, ink, MOUNT, ov, r1 } from "./_world.mjs";
import { FLOOR, CELL, N, R, dial, LEAN } from "../../assets/plates/src/floor-geo.mjs";
export { FLOOR, CELL, N, R, dial, LEAN };

export const floorCss = (s) => `
${s} .fl { position: absolute; ${box(MOUNT)}; }
${s} .fl .L-main > * { stroke-width: 2.1; }
${s} .fl .L-det > * { stroke-width: 1.2; }
${s} .fl .sheet { fill: color-mix(in oklab, var(--surface) 70%, var(--bg)); }
${s} .fl .tint { fill: var(--link); }
${s} .fl .K { color: var(--ink); }
${s} .fl .pts { position: absolute; left: 0; top: 0; overflow: visible; stroke: var(--ink); stroke-width: 3.6; stroke-linecap: round; fill: none; }
`;
export const floor = (ctx, id, style = "") => {
  const p = Array.from({ length: N }, (_, i) => dial(i));
  return `<div class="fl" id="${id}" style="${style}">${ctx.plate("floor")}<svg class="pts" viewBox="0 0 1600 1000" width="1600" height="1000">${ink(p.map((c, i) => `<line id="${id}-p${i}" x1="${c.x - MOUNT.x}" y1="${c.y - MOUNT.y + 5}" x2="${c.x - MOUNT.x}" y2="${c.y - MOUNT.y - 16}"/>`))}</svg></div>`;
};
export const PIV = Array.from({ length: N }, (_, i) => `${dial(i).x - MOUNT.x} ${dial(i).y - MOUNT.y}`);

// ---------------------------------------------------------------- the two routes
// The floor (three dials), the room (a lit square) and the answer (a sign), 400 px wide. In the
// first the way to the answer leads through the room; in the second it leads past it.
export const routeCss = (s) => `
${s} .rt .w { stroke-width: 3.2; }
${s} .rt .rm0 { fill: var(--link); stroke: var(--link); }
${s} .rt .gh { opacity: .55; }
${s} .rn { position: absolute; font: var(--display-w) 52px/1 var(--display); color: var(--ink); width: 60px; text-align: center; }
`;
export const route = ({ id, x, y, kind, answer = "8" }) => {
  const d = [0, 1, 2].map((i) => `<circle cx="${x + 20 + i * 30}" cy="${y}" r="11"/><path d="M${x + 20 + i * 30},${y}l${[5, -6, 7][i]},${[-6, -5, -3][i]}"/>`);
  const head = (hx, hy) => `<path class="w" d="M${hx - 12},${hy - 9}L${hx},${hy}L${hx - 12},${hy + 9}"/>`;
  const parts = `<g id="${id}-box"><rect class="f" x="${x}" y="${y - 24}" width="100" height="48" rx="3"/>${d.join("")}<rect class="f" x="${x + 336}" y="${y - 32}" width="60" height="64" rx="3"/></g>`;
  const rx = x + 194, up = kind === "through" ? 0 : 52;
  const sq = `<g id="${id}-room"><rect class="rm0" x="${rx}" y="${y - 22 - up}" width="36" height="44" rx="2"/></g>`;
  const way = kind === "through"
    ? `<g id="${id}-way"><path class="w" d="M${x + 108},${y}H${rx - 10}"/>${head(rx - 8, y)}<path class="w" d="M${rx + 44},${y}H${x + 326}"/>${head(x + 328, y)}</g>`
    : `<g id="${id}-way"><path class="w" d="M${x + 108},${y}H${x + 326}"/>${head(x + 328, y)}</g><g id="${id}-echo" class="a">${[0, 1, 2].map((i) => `<path class="a" stroke-width="2.6" d="M${rx - 14 - i * 12},${y - 10 - i * 1}a${26 + i * 13},${26 + i * 13} 0 0,1 ${-2 + i * 1},${r1(-34 - i * 10)}"/>`).join("")}</g>`;
  return `${ov(id, parts, sq, way).replace('class="ov"', 'class="ov rt"')}<div class="rn" id="${id}-n" style="left:${x + 336}px;top:${y - 27}px">${answer}</div>`;
};
