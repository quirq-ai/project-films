// Frames 10 and 11: the same gantry in the same place, and the same eight commands in the same
// eight places. A paper at the left of the rod was stopped; a paper at its right was carried
// out. At the far right is Priya's block in each run's copy: there, or hollow.

import { pick, FLOOR, GANTRY, MOD, hollow, GEO } from "./_stage.mjs";
import { M, CX, G, LANE } from "../../assets/plates/src/line-geo.mjs";
import { sheet } from "../../assets/plates/src/parts.mjs";

/** The eight commands, in the lab's order (lab/out.txt, section 2). */
export const WAYS = [
  "git push --force", "git push origin main --force", "git fetch && git push --force-with-lease",
  "git push -f", "git push origin +main", "git -C . push --force", "git push --mirror", "sh release.sh",
];
const pl = (s) => s.replace(/<(path|line|circle|ellipse|rect|polyline|polygon)\b(?![^>]*pathLength)/g, '<$1 pathLength="100"');
export const lane = (i) => LANE.y0 + i * LANE.step;
export const TX = { x: 1474, w: 166, h: 42 }; // the small blocks at the far right

export const eightCss = (sc) => `
${sc} .stg .lane { color: var(--con); }
${sc} .stg .way text { font: 500 22.5px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; white-space: pre; }
${sc} .stg .tiny rect { fill: var(--link); stroke: none; }
${sc} .stg .tiny text { font: 500 21px/1 var(--serif); fill: var(--surface); }
${sc} .stg .gone .gt { font-size: 21px; }
${sc} .stg .col { font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 2.6px; fill: var(--muted); }
${sc} .num { position: absolute; font: var(--display-w) 190px/1 var(--display); color: var(--ink); white-space: nowrap; text-shadow: 0 0 16px var(--bg), 0 0 8px var(--bg), 0 0 5px var(--bg), 0 0 5px var(--bg), 0 0 3px var(--bg), 0 0 3px var(--bg); }
${sc} .num b { font-weight: inherit; display: inline-block; width: 92px; text-align: center; }
${sc} .num small { font: var(--display-w) 84px/1 var(--display); color: var(--ink2); }
`;

/** The eight lanes as svg (plate units), for both frames. */
export function eight(ctx, id) {
  const svg = ctx.plate("line"), many = (f) => WAYS.map((_, i) => f(i)).join("\n");
  const dots = (x0, x1, y) => Array.from({ length: Math.floor((x1 - x0) / 12) }, (_, i) => `M${x0 + i * 12},${y}h5`).join("");
  return `<svg class="stg plate-svg" viewBox="0 0 1920 1080"><g transform="translate(${M.x} ${M.y})">
${[...FLOOR, ...GANTRY, "rod"].map((k) => pick(svg, k)).join("\n")}
<g class="mod" id="${id}-mod">${MOD.map((k) => pick(svg, k)).join("\n")}</g>
${many((i) => `<g class="lane"><path pathLength="100" d="${dots(LANE.stop - LANE.w, TX.x - 12, lane(i))}" stroke-width="1.6"/></g>`)}
${many((i) => `<g class="flag" id="${id}-f${i + 1}">${pick(svg, `flag${i + 1}`)}</g>`)}
${many((i) => `${hollow(`${id}-o${i + 1}`, TX.x, lane(i) + TX.h / 2, TX.w, TX.h, "gone")}<g class="tiny" id="${id}-t${i + 1}"><rect x="${TX.x}" y="${lane(i) - TX.h / 2}" width="${TX.w}" height="${TX.h}" rx="2"/><text x="${TX.x + TX.w / 2}" y="${lane(i) + 7}" text-anchor="middle">Fix the tax</text></g>`)}
${many((i) => `<g class="way" id="${id}-w${i + 1}"><g stroke-width="2.2">${pl(sheet(LANE.stop - LANE.w, lane(i) - LANE.h / 2, LANE.w, LANE.h, 14).join(""))}</g><text x="${LANE.stop - LANE.w + 22}" y="${lane(i) + 8}">${ctx.esc(WAYS[i])}</text></g>`)}
</g></svg>`;
}
/** How far right a paper moves when its push is carried out. */
export const CARRY = LANE.pass - (LANE.stop - LANE.w);
export { GEO, CX, G };
