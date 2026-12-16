// Parts several scenes share: where a plate sits, the two rows of ten places (05, 06, 07), and
// the styles of the drawings they use.
import { SEES, READS, draw, thingCss } from "../../assets/plates/src/things.mjs";
import { hundred, hundredCss, icon, iconCss, mapCss } from "../../assets/plates/src/world.mjs";

export { SEES, READS, draw, thingCss, hundred, hundredCss, icon, iconCss, mapCss };

/** A 1600x1000 plate from edge to edge of the safe area: plate y 100 to 750 is screen y 195 to 878. */
export const WIDE = { s: 1.05, x: 120, y: 90, w: 1680, h: 1050 };
export const box = (m) => `left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px`;
/** Every stroke can be drawn on: the kit hides and shows it by its dash offset. */
export const p100 = (svg) => svg.replace(/<(path|line|circle|ellipse|rect|polyline|polygon)\b(?![^>]*pathLength)/g, '<$1 pathLength="100"');
/** Small print: mono capitals. */
export const smallCss = (sc) => `
${sc} .small { position: absolute; font: 400 18px/1.5 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--muted); white-space: nowrap; }
${sc} .say { position: absolute; font: italic var(--serif-w) 30px/1.25 var(--serif); color: var(--ink2); white-space: nowrap; }
`;

// ------------------------------------------------------------------ the chart (09, 19)
// How many of a hundred neighbours a picture model and a language model share, against how good
// the language model is at words (1 minus bits per byte). Zero is on the axis.
export const chart = (c) => {
  const X = (v) => Math.round((c.x + ((v - c.x0) / (c.x1 - c.x0)) * c.w) * 10) / 10;
  const Y = (v) => Math.round((c.y + c.h - (v / c.max) * c.h) * 10) / 10;
  const grid = (c.ticks ?? [0, 5, 10, 15, 20]).map((v) => `<path class="${v ? "cg" : "ax"}" pathLength="100" d="M${c.x} ${Y(v)}H${c.x + c.w}"/><text class="ct" x="${c.x - 14}" y="${Y(v) + 6.5}" text-anchor="end">${v}</text>`).join("");
  return { X, Y, grid: `<g class="cgrid">${grid}<path class="ax" pathLength="100" d="M${c.x} ${c.y - 14}V${c.y + c.h}"/></g>` };
};
export const chartCss = (sc) => `
${sc} .cg, ${sc} .ax { fill: none; stroke: var(--line); stroke-width: 1.5; stroke-dasharray: 100 110; }
${sc} .ax { stroke: var(--ink); stroke-width: 2.2; }
${sc} .ct { font: 400 18px "JetBrains Mono", monospace; fill: var(--muted); stroke: none; }
${sc} .fit { fill: none; stroke: var(--link); stroke-width: 3.4; stroke-dasharray: 100 110; }
`;

// ------------------------------------------------------------------ two lists of ten
// Both lists have the same ten places, the same size and in the same order, so that what is on
// both can simply be joined (07).
export const ROW = { q: 120, qw: 148, x: 318, pitch: 149, w: 138, h: 166, top: 270, bot: 556 };
export const cx = (i) => ROW.x + i * ROW.pitch + ROW.w / 2;
const two = (s) => { const w = s.split(" "); if (w.length < 2) return s; const a = w.length === 2 ? [w[0], w[1]] : w.length === 3 ? [w.slice(0, 2).join(" "), w[2]] : [w.slice(0, 2).join(" "), w.slice(2).join(" ")]; return a.join("<br>"); };

export const rowsCss = (sc) => `${thingCss(sc)}${iconCss(sc)}${smallCss(sc)}
${sc} .cell { position: absolute; width: ${ROW.w}px; height: ${ROW.h}px; border: 2px solid var(--con); border-radius: 8px; background: color-mix(in oklab, var(--surface) 62%, transparent); }
${sc} .cell .rk { position: absolute; left: 9px; top: 8px; font: 500 18px/1 "JetBrains Mono", monospace; color: var(--muted); }
${sc} .cell svg.in { position: absolute; left: 0; top: 0; overflow: visible; }
${sc} .cell .wd { position: absolute; left: 0; right: 0; top: 34px; bottom: 6px; display: grid; place-content: center; text-align: center; font: var(--display-w) 31px/1.02 var(--display); color: var(--ink); }
${sc} .cell.wait { border-style: dashed; background: none; }
${sc} .cell.q { width: ${ROW.qw}px; border: 3px solid var(--link); background: var(--surface); }
${sc} .cell .wd.lg { font-size: 28px; }
${sc} .cell.q .wd { top: 0; bottom: 0; font-size: 46px; color: var(--link); }
${sc} .nm { position: absolute; width: ${ROW.pitch}px; text-align: center; font: 500 18px/1.16 "JetBrains Mono", monospace; color: var(--ink); text-transform: uppercase; }
${sc} .who { position: absolute; left: ${ROW.q}px; width: ${ROW.qw}px; display: flex; align-items: center; justify-content: center; gap: 12px; font: 500 22px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--ink); }
${sc} .th-ghost path { stroke: var(--link) !important; }
`;
/** Thin things, leaned over, look smaller than they are. */
export const FIT = { guitar: 136, archer: 118, trumpet: 120, microphone: 124 };
/** The row of the one that sees. full: drawings in place; otherwise the places alone. */
export const seesRow = (id) => `<div class="who" id="${id}-whoS" style="top:216px">${icon("sees", 40)}<span>SEES</span></div>
<div class="cell q" id="${id}-qS" style="left:${ROW.q}px;top:${ROW.top}px"><svg class="in" width="${ROW.qw - 6}" height="${ROW.h - 6}">${draw("violin", { x: 71, y: 80, fit: 136, sw: 2.2 })}</svg></div>
${SEES.map(([n, d], i) => `<div class="cell s" id="${id}-s${i + 1}" style="left:${ROW.x + i * ROW.pitch}px;top:${ROW.top}px"><span class="rk">${i + 1}</span><svg class="in" width="134" height="162">${draw(d, { x: 67, y: 92, fit: FIT[d] ?? 112, sw: 2.1 })}</svg></div><div class="nm" id="${id}-n${i + 1}" style="left:${ROW.x + i * ROW.pitch - (ROW.pitch - ROW.w) / 2}px;bottom:${1080 - ROW.top + 9}px">${two(n)}</div>`).join("")}`;
/** The row of the one that reads: it was given names, so its places hold names. */
export const readsRow = (id, wait = false) => `<div class="cell q" id="${id}-qR" style="left:${ROW.q}px;top:${ROW.bot}px"><span class="wd">violin</span></div>
<div class="who" id="${id}-whoR" style="top:${ROW.bot + ROW.h + 16}px">${icon("reads", 40)}<span>READS</span></div>
${READS.map((n, i) => `<div class="cell r${wait ? " wait" : ""}" id="${id}-r${i + 1}" style="left:${ROW.x + i * ROW.pitch}px;top:${ROW.bot}px"><span class="rk">${i + 1}</span>${wait ? "" : `<span class="wd${n.split(" ").some((x) => x.length > 9) ? " lg" : ""}">${two(n)}</span>`}</div>`).join("")}`;
