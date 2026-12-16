// The enlarged floor with its pointers and numbers. The same twelve dials in 02, 04 and 05.
import { RACK, cell } from "../../assets/plates/src/rack-geo.mjs";
import { ink, MOUNT, PAT, r1 } from "./_world.mjs";
export { RACK, cell, PAT };

// where the dials stand before anything is done to them: an example, and labelled as one
export const REST = [31, -47, 66, 12, -24, 55, -63, 8, 38, -15, -52, 44];
export const val = (a) => (a < 0 ? "-" : "+") + Math.abs(a / 40).toFixed(2);

/** sw: line weights, fs: size of the numbers (for a rack mounted smaller). */
export const rackCss = (s, sw = 1, fs = 28) => `
${s} .rk { position: absolute; transform-origin: 0 0; }
${s} .rk .L-main > * { stroke-width: ${r1(2.2 * sw)}; }
${s} .rk .L-det > * { stroke-width: ${r1(1.2 * sw)}; }
${s} .rk .K-holders { color: var(--link); }
${s} .rk .sheet { fill: color-mix(in oklab, var(--surface) 70%, var(--bg)); }
${s} .rk .pts { position: absolute; left: 0; top: 0; overflow: visible; stroke: var(--ink); stroke-width: ${r1(5 * sw)}; stroke-linecap: round; fill: none; }
${s} .rk .num { position: absolute; width: 128px; text-align: center; font: 500 ${fs}px/1 "JetBrains Mono", monospace; color: var(--ink); }
`;

/** s: scale. (x, y): the screen position of the rack's top left corner. */
export const rack = (ctx, { id, x = RACK.x, y = RACK.y, s = 1, at = REST, nums = true, fs = 28, over = "" }) => {
  const c = Array.from({ length: 12 }, (_, i) => cell(i));
  const pts = c.map((p, i) => `<line id="${id}-p${i}" x1="${p.x - MOUNT.x}" y1="${p.y - MOUNT.y + 9}" x2="${p.x - MOUNT.x}" y2="${p.y - MOUNT.y - 40}"/>`);
  const num = (p, i) => `<div class="num" id="${id}-v${i}" style="left:${p.x - MOUNT.x - 64}px;top:${r1(p.y - MOUNT.y + 88.5 - fs / 2)}px">${val(at[i])}</div>`;
  return `<div class="rk" id="${id}" style="left:${r1(x - (RACK.x - MOUNT.x) * s)}px;top:${r1(y - (RACK.y - MOUNT.y) * s)}px;width:1600px;height:1000px;transform:scale(${s})">${ctx.plate("rack")}
<svg class="pts" viewBox="0 0 1600 1000" width="1600" height="1000">${ink(pts)}${over}</svg>
${nums ? c.map(num).join("") : ""}</div>`;
};
/** The centre of dial i in the plate's own coordinates, for svgOrigin. */
export const ORIGINS = Array.from({ length: 12 }, (_, i) => `${cell(i).x - MOUNT.x} ${cell(i).y - MOUNT.y}`);

// ---------------------------------------------------------------- the words beside it (04, 05)
export const SMALL = { x: 600, y: 222, s: 0.66 }; // the rack's corner in 04 and 05
export const LIST = { x: 1462, y: 272, gap: 54, bar: 1612 };
/** word, its bar before the push, its bar after it. An example. */
export const WORDS = [["rain", 78, 78], ["web", 60, 118], ["spider", 34, 112], ["silk", 24, 66], ["morning", 52, 52]];
export const listCss = (s) => `
${s} .wd { position: absolute; left: ${LIST.x}px; font: var(--serif-w) 35px/1 var(--serif); color: var(--ink); white-space: nowrap; }
${s} .br { position: absolute; left: ${LIST.bar}px; height: 18px; background: var(--ink2); transform-origin: 0 50%; }
${s} .br.up { background: var(--link); }
${s} .base { position: absolute; left: ${LIST.bar - 2}px; top: ${LIST.y - 8}px; width: 2px; height: ${LIST.gap * 5 - 4}px; background: var(--ink); transform-origin: 50% 0; }
`;
/** The words it might say, with a bar for how likely each is (an example). */
export const list = (id) => {
  const row = ([w, a, b], i) => {
    const y = LIST.y + i * LIST.gap;
    const up = b > a ? `<div class="br up" id="${id}-u${i}" style="top:${y + 11}px;width:${b}px"></div>` : "";
    return `<div class="wd ${w === "spider" ? "sp" : ""}" id="${id}-w${i}" style="top:${y}px">${w}</div>${up}<div class="br" id="${id}-b${i}" style="top:${y + 11}px;width:${a}px"></div>`;
  };
  return `<div class="base" id="${id}-base"></div>${WORDS.map(row).join("")}`;
};

// ---------------------------------------------------------------- the average (04, 05)
export const AVG = { x: 766, y: 596, w: 452 };
/** How one text leans the same twelve dials: the common lean, and something of its own. */
export const own = (seed) => PAT.spider.map((v, i) => {
  const r = (((Math.sin((i + 1) * 91.7 + seed * 47.3) * 9631.7) % 1) + 1) % 1;
  return Math.round(v + 104 * (r - 0.5));
});
/** The twelve small dials of a card, with the pointers of eight texts laid over each other. */
export const fans = (id) => {
  const at = (i) => [18 + (i % 6) * 40, 18 + Math.floor(i / 6) * 42];
  const d = (v, i, len) => {
    const [x, y] = at(i), t = (v * Math.PI) / 180;
    return `M${x},${y}L${r1(x + len * Math.sin(t))},${r1(y - len * Math.cos(t))}`;
  };
  const rings = PAT.spider.map((_, i) => `<circle cx="${at(i)[0]}" cy="${at(i)[1]}" r="17" stroke-width="1.5"/>`).join("");
  const faint = Array.from({ length: 8 }, (_, n) => `<path class="own" d="${own(n + 1).map((v, i) => d(v, i, 14.6)).join("")}" stroke-width="1.5"/>`).join("");
  return `<svg class="fan" id="${id}" viewBox="0 0 236 78" preserveAspectRatio="xMidYMax meet">${rings}${faint}<path class="mean" d="${PAT.spider.map((v, i) => d(v, i, 13.6)).join("")}" stroke-width="3.6"/></svg>`;
};
/** Its styles: the label on top, the dials below. */
export const avgCss = (s) => `
${s} .cd.av span { top: 3%; height: 33%; font: italic var(--serif-w) 46px/1 var(--serif); }
${s} .cd.av svg.fan { left: 7%; width: 86%; bottom: 8%; height: 53%; }
${s} .cd .own { stroke: var(--ink2); opacity: .55; }
${s} .cd .mean { stroke: var(--link); }
`;
