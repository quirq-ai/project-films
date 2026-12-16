// A small copy of the slab of frame 03: a result on one solid column (its proof) and one dashed
// column (its if). Base size 390 x 430; a scene places it and may scale it.
//   slab("s04-a", { x, y, z, who, title, cond })   -> HTML
//   parts inside: .top (tilts about the solid column), .cl, .cr, .gd, .iff, .cond
const line = (x1, y1, x2, y2) => `<line pathLength="100" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
const path = (d, c = "") => `<path pathLength="100"${c ? ` class="${c}"` : ""} d="${d}"/>`;
const f = (n) => Math.round(n * 10) / 10;
const W = 390, H = 158, FOOT = 372, CW = 58, L = 52, R = W - 52 - CW;
const dash = (x1, y1, x2, y2) => { const n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / 14)); let d = ""; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 0.56) / n; d += `M${f(x1 + (x2 - x1) * a)} ${f(y1 + (y2 - y1) * a)}L${f(x1 + (x2 - x1) * b)} ${f(y1 + (y2 - y1) * b)}`; } return path(d); };
const shape = (x) => ({ cap: `M${x - 10} ${H}H${x + CW + 10}L${x + CW + 3} ${H + 14}H${x - 3}Z`, sides: `M${x} ${H + 14}L${x - 2} ${FOOT - 16}M${x + CW} ${H + 14}L${x + CW + 2} ${FOOT - 16}`, base: `M${x - 6} ${FOOT - 16}H${x + CW + 6}V${FOOT - 8}H${x - 6}ZM${x - 13} ${FOOT - 8}H${x + CW + 13}V${FOOT}H${x - 13}Z` });
export const column = (x) => {
  const s = shape(x);
  let fl = "", sh = "";
  for (let i = 1; i < 5; i++) { const xx = x + CW * (0.5 - 0.5 * Math.cos((Math.PI * i) / 5)); fl += `M${f(xx)} ${H + 20}V${FOOT - 20}`; }
  for (let i = 0; i < 18; i++) sh += `M${f(x + CW * 0.72)} ${f(H + 30 + i * 8.6)}L${x + CW} ${f(H + 25 + i * 8.6)}`;
  return `${path(s.cap)}${path(s.sides)}${path(s.base)}${path(fl, "thin")}${path(sh, "thin")}`;
};
const ghost = (x) => `${dash(x - 10, H + 1, x - 3, H + 14)}${dash(x + CW + 10, H + 1, x + CW + 3, H + 14)}${dash(x - 3, H + 14, x + CW + 3, H + 14)}${dash(x, H + 14, x - 2, FOOT - 16)}${dash(x + CW, H + 14, x + CW + 2, FOOT - 16)}${dash(x - 6, FOOT - 16, x + CW + 6, FOOT - 16)}${dash(x - 13, FOOT, x + CW + 13, FOOT)}`;
const soil = (a, b) => { let d = ""; for (let x = a; x < b - 8; x += 12) d += `M${x} ${FOOT + 20}L${x + 14} ${FOOT + 4}`; return path(d, "thin"); };
export const PIVOT = `${L + CW / 2}px ${H}px`;
export function slab(id, { x, y, z = 1, who, title, cond, size = 27, solid = false, wide = false, cls = "" }) {
  const svg = (c, body) => `<svg class="${c}" viewBox="0 0 ${W} 430" width="${W}" height="430">${body}</svg>`;
  let side = "";
  for (let i = 1; i < 9; i++) side += `M${W} ${f((H * i) / 9)}l16 -16`;
  return `<div class="sl ${cls}" id="${id}" style="left:${x}px;top:${y}px;transform:scale(${z})">
${svg("gd", `${path(`M-22 ${FOOT}H${wide ? W + 40 : 190}`)}${soil(-20, wide ? W + 32 : 182)}`)}${svg("cl", column(L))}${svg("cr", ghost(R))}${solid ? svg("cs", column(R)) : ""}
<div class="iff">IF</div>
<div class="top">${svg("bx", `${path(`M0 0H${W}V${H}H0Z`)}${path(`M0 0L16 -16H${W + 16}L${W} 0M${W + 16} -16V${H - 16}L${W} ${H}`)}${path(side, "thin")}`)}<div class="tx"><span class="lab sm" data-layout-allow-overlap>${who}</span><b data-layout-allow-overlap style="font-size:${size}px">${title}</b></div></div>
${cond ? `<div class="cond">${cond}</div>` : ""}</div>`;
}
export const slabCss = (s) => `
${s} .sl { position: absolute; width: ${W}px; height: 430px; transform-origin: 0 0; }
${s} .sl svg { position: absolute; left: 0; top: 0; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.3; stroke-linecap: round; stroke-linejoin: round; }
${s} .sl svg path { stroke-dasharray: 100 110; }
${s} .sl svg .thin { stroke: var(--ink2); stroke-width: 1.1; }
${s} .sl .cr { stroke: var(--link); stroke-width: 2.5; }
${s} .sl .iff { position: absolute; left: ${R - 20}px; width: ${CW + 40}px; top: 206px; text-align: center; font: var(--display-w) 58px/1 var(--display); color: var(--link); }
${s} .sl .top { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; transform-origin: ${PIVOT}; }
${s} .sl .tx { position: absolute; inset: 0; padding: 14px 18px 0; }
${s} .sl .tx .lab { position: static; display: block; }
${s} .sl .tx b { display: block; margin-top: 9px; font: var(--serif-w) 27px/1.16 var(--serif); color: var(--ink); }
${s} .sl .cond { position: absolute; left: -20px; width: ${W + 40}px; top: 408px; text-align: center; font: italic var(--serif-w) 27px/1.15 var(--serif); color: var(--link); white-space: nowrap; }
`;
