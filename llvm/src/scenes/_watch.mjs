// The stage of frames 11, 12 and 14: one stopwatch (watch.mjs) and one field of exactly 1,000
// cells, 16 rows by 62 columns and 8 more. The hand turns at the same speed in all three: 60
// billionths of a second for every second of film, about 17 million times slower than the chip.
// Each scene works the hand, the readout, the field and the total out from one clock.
import { box } from "./_mount.mjs";
import { MOUNT, WATCH, onDial } from "../../assets/plates/src/watch-geo.mjs";

export const M = { ...MOUNT, w: 1600 * MOUNT.s, h: 1000 * MOUNT.s };
const sx = (x) => +(M.x + x * M.s).toFixed(1), sy = (y) => +(M.y + y * M.s).toFixed(1);
export const C = { x: sx(WATCH.cx), y: sy(WATCH.cy), r: WATCH.r * M.s };
export const FIELD = { x: 640, y: 524, px: 14.6, py: 20, cw: 11.4, ch: 15.4 };
const cell = (i) => `M${(FIELD.x + Math.floor(i / 16) * FIELD.px).toFixed(1)} ${(FIELD.y + (i % 16) * FIELD.py).toFixed(1)}h${FIELD.cw}v${FIELD.ch}h${-FIELD.cw}z`;

export const watchCss = (sc) => `
${sc} .pw { position: absolute; ${box(M)}; }
${sc} .wv { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke-linecap: round; stroke-linejoin: round; }
${sc} .hand { stroke: var(--link); stroke-width: 4.6; }
${sc} .swept { stroke: var(--link); stroke-width: 7; stroke-linecap: butt; opacity: .85; }
${sc} .mark { stroke: var(--ink); stroke-width: 3; }
${sc} .mt { position: absolute; font: 600 21px/24px "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
${sc} .ns { position: absolute; left: 120px; top: 776px; width: 300px; font: var(--display-w) 104px/96px var(--display); color: var(--ink); font-variant-numeric: lining-nums tabular-nums; white-space: nowrap; }
${sc} .ns span { font: 500 24px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); margin-left: 12px; }
${sc} .slow { position: absolute; left: 336px; top: 808px; font: 400 17px/24px "JetBrains Mono", monospace; letter-spacing: .5px; color: var(--muted); white-space: nowrap; }
${sc} .grid { stroke: var(--ink2); stroke-width: 1; opacity: .42; }
${sc} .fill { fill: var(--ink); stroke: none; opacity: .86; }
${sc} .now { fill: var(--link); stroke: none; }
${sc} .ft { position: absolute; left: ${FIELD.x}px; top: ${FIELD.y + 16 * FIELD.py + 10}px; font: 500 19px/24px "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
${sc} .tt { position: absolute; left: ${FIELD.x + 63 * FIELD.px + 24}px; top: ${FIELD.y + 96}px; width: 220px; font: var(--display-w) 84px/80px var(--display); color: var(--ink); font-variant-numeric: lining-nums tabular-nums; white-space: nowrap; }
${sc} .tl { position: absolute; left: ${FIELD.x + 63 * FIELD.px + 26}px; top: ${FIELD.y + 182}px; font: 500 19px/24px "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
`;
/** Earlier runs stay on the dial: marks is a list of { ns, text, side } with side "l" or "r". */
export const watchHtml = (ctx, p, { marks = [], field = "1,000 NUMBERS, ONE CELL EACH", total = true } = {}) => {
  const at = (ns, r) => onDial(ns, r).map((v, i) => (i ? sy(v) : sx(v)));
  const mk = marks.map((m, i) => { const [a, b] = [at(m.ns, WATCH.r - 11), at(m.ns, WATCH.r + 22)]; return `<path class="mark" id="${p}-mk${i}" d="M${a.join(" ")}L${b.join(" ")}"/>`; }).join("");
  const mt = marks.map((m, i) => { const [x, y] = at(m.ns, WATCH.r + 34); return `<div class="mt" id="${p}-mt${i}" style="${m.side === "l" ? `right:${1920 - x}px` : `left:${x}px`};top:${y - 12}px">${m.text}</div>`; }).join("");
  return `<div class="pw" id="${p}-pw">${ctx.plate("watch")}</div>
<svg class="wv" id="${p}-wv" viewBox="0 0 1920 1080" data-cx="${C.x}" data-cy="${C.y}" data-x="${FIELD.x}" data-y="${FIELD.y}" data-px="${FIELD.px}" data-py="${FIELD.py}" data-cw="${FIELD.cw}" data-ch="${FIELD.ch}">
<path class="swept" id="${p}-arc" d=""/>${mk}<g id="${p}-hand" class="hand"><path d="M${C.x} ${C.y + 34}L${C.x} ${C.y - 172}"/><circle cx="${C.x}" cy="${C.y}" r="8" fill="var(--link)"/></g>
<path class="grid" id="${p}-grid" d="${Array.from({ length: 1000 }, (_, i) => cell(i)).join("")}"/><path class="fill" id="${p}-fill" d=""/><path class="now" id="${p}-now" d=""/></svg>${mt}
<div class="ns" id="${p}-ns"><b style="font-weight:inherit" id="${p}-nsv">0</b><span>ns</span></div>
<div class="slow" id="${p}-slow">SLOWED 17 MILLION TIMES,<br>THE SAME IN EVERY RUN</div>
<div class="ft" id="${p}-ft">${field}</div>${total ? `<div class="tt" id="${p}-tt" data-layout-allow-overlap>0</div><div class="tl" id="${p}-tl">TOTAL SO FAR</div>` : ""}`;
};
