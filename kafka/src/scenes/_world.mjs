// The parts of the film's one world that move: cells of the paper, the stamp, the crank, slips of
// paper, the reader's ribbon and lantern. They are drawn over a plate in the plate's own
// coordinates (an <svg class="ov"> with the same 1600x1000 view), so a cell lands on the paper.
// Objects that pass over the plate carry the surface colour, so the lines behind them go.

import { M, cellAt, crankD, viewOf } from "../../assets/plates/src/world.mjs";

/** Where plates sit: 1600x1000 at 0.9, so that plate y 100 to 850 is screen y 204 to 879. */
export const PL = { s: 0.9, x: 240, y: 114, w: 1440, h: 900 };
export const place = (m) => `left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px`;
/** A plate point on the screen. */
export const on = ([x, y], m = PL) => [Math.round(m.x + x * m.s), Math.round(m.y + y * m.s)];
const f = (n) => +n.toFixed(1);
const list = (q) => q.map(([x, y]) => `${f(x)},${f(y)}`).join(" ");

export const worldCss = (sc, m = PL) => `
${sc} .pw { position: absolute; ${place(m)}; }
${sc} .ov { position: absolute; left: 0; top: 0; width: 100%; height: 100%; overflow: visible; fill: none; stroke: var(--ink); stroke-linecap: round; stroke-linejoin: round; }
${sc} .ov text { stroke: none; fill: var(--ink); font-family: "JetBrains Mono", monospace; }
${sc} .ov .dr { stroke-dasharray: 100 110; }
${sc} .plate-svg .K { color: var(--ink); }
${sc} .plate-svg .K-light .cone, ${sc} .plate-svg .K-light .pool, ${sc} .plate-svg .K-light0 .cone, ${sc} .plate-svg .K-light0 .pool, ${sc} .plate-svg .K-light1 .cone, ${sc} .plate-svg .K-light1 .pool, ${sc} .plate-svg .K-light2 .cone, ${sc} .plate-svg .K-light2 .pool { fill: var(--surface); }
${sc} .plate-svg .ray { stroke: var(--ink2); stroke-opacity: 0.75; }
${sc} .cell .q { fill: var(--surface); stroke: var(--ink); stroke-width: 2.4; }
${sc} .cell text { font-weight: 500; }
${sc} .cell .w { stroke: var(--ink2); stroke-width: 2; stroke-opacity: 0.6; }
${sc} .cell.me .q { fill: color-mix(in oklab, var(--link) 15%, var(--surface)); stroke: var(--link); stroke-width: 3.4; }
${sc} .cell.me text { fill: var(--link); font-weight: 700; }
${sc} .stamp .b { fill: var(--surface); stroke: var(--ink); stroke-width: 2.4; }
${sc} .stamp .t { stroke: var(--ink2); stroke-width: 1.3; }
${sc} .stamp text { font-weight: 700; }
${sc} .crank .b { fill: var(--surface); stroke: var(--ink); stroke-width: 2.4; }
${sc} .slip .b { fill: var(--surface); stroke: var(--link); stroke-width: 2.8; }
${sc} .slip text { fill: var(--link); font-weight: 600; }
${sc} .slip.ink .b { stroke: var(--ink); stroke-width: 2.2; }
${sc} .slip.ink text { fill: var(--ink); }
${sc} .ribbon .b { fill: color-mix(in oklab, var(--link) 34%, var(--bg)); stroke: var(--link); stroke-width: 2.6; }
${sc} .lantern .b { fill: var(--bg); stroke: var(--ink); stroke-width: 2.4; }
${sc} .lantern .t { stroke: var(--ink2); stroke-width: 1.3; }
${sc} .lantern .flame { fill: var(--link); stroke: none; }
${sc} .lab { position: absolute; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
${sc} .lab.k { color: var(--link); }
${sc} .it { position: absolute; font: italic var(--serif-w) 36px/1.15 var(--serif); color: var(--ink2); white-space: nowrap; }
${sc} .it.k { color: var(--link); }
${sc} .ttl { position: absolute; font: var(--display-w) 60px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .rule { position: absolute; height: 3px; background: var(--ink); transform-origin: 0 50%; }
${sc} .rule.k { background: var(--link); }
${sc} .card { position: absolute; background: var(--surface); border: 2.4px solid var(--ink); border-radius: 12px; box-shadow: 0 24px 50px -28px rgba(28,27,24,.45); }
${sc} .card.k { border-color: var(--link); }
${sc} .card .h { position: absolute; left: 22px; top: 18px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
${sc} .card .v { position: absolute; left: 22px; bottom: 18px; font: 500 30px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
${sc} .card.k .v { color: var(--link); }
`;
/** The moving layer: same view as the plate. */
export const ov = (body, cls = "") => `<svg class="ov ${cls}" viewBox="0 0 1600 1000">${body}</svg>`;

/** A written cell of the paper. `me` is our message. `text` is its words; `ruled` stands for
 *  somebody else's. The number is #<id>-n and the words #<id>-t. */
export function cell(m, i, { id = "", n = i, me = false, cls = "", size = 46, text = "", ruled = false, at = i } = {}) {
  const { quad, mid } = cellAt(m, at), z = size * m.s, t = id ? ` id="${id}-t"` : "";
  const X = (dy) => f(mid[0] - dy * (0.3 / 0.62)); // the paper leans, so what is lower sits further left
  const low = text ? `<text${t} x="${X(z * 0.74)}" y="${f(mid[1] + z * 0.86)}" text-anchor="middle" font-size="${f(15.5 * m.s)}">${text}</text>` : ruled ? `<path${t} class="w" d="M${X(z * 0.56) - 28 * m.s} ${f(mid[1] + z * 0.56)}h${f(56 * m.s)}M${X(z * 0.8) - 28 * m.s} ${f(mid[1] + z * 0.8)}h${f(38 * m.s)}"/>` : "";
  return `<g class="cell${me ? " me" : ""} ${cls}"${id ? ` id="${id}"` : ""}><polygon class="q" points="${list(quad)}"/><text${id ? ` id="${id}-n"` : ""} x="${X(low ? -z * 0.22 : 0)}" y="${f(mid[1] + z * (low ? 0.12 : 0.36))}" text-anchor="middle" font-size="${f(z)}">${n}</text>${low}</g>`;
}
/** The middle of a cell, where the stamp stands. */
export const midOf = (m, i) => cellAt(m, i).mid;

/** The numbering stamp, standing at (x, y). `ns` are the numbers its drum can show: the scene
 *  shows one at a time (#<id>-n<i>). The scene moves #<id>, in stamp units, and turns #<id>-r. */
export function stamp({ id, x, y, s = 1, ns = [0], label = "KAFKA" }) {
  const side = (x0, y0, h) => `<path class="t" d="M${x0} ${y0}l8 -14v${h}l-8 14"/>`;
  const drum = ns.map((n, i) => `<text id="${id}-n${i}" x="0" y="-27" text-anchor="middle" font-size="36"${i ? ' opacity="0"' : ""}>${n}</text>`).join("");
  return `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><g class="stamp" id="${id}"><g id="${id}-r">
${side(46, -106, 24)}<path class="b" d="M-46 -106l8 -14h92l-8 14Z"/>
<path class="b" d="M-27 -153C-27 -171 -16 -177 0 -177C16 -177 27 -171 27 -153C27 -141 12 -139 9 -128H-9C-12 -139 -27 -141 -27 -153Z"/><path class="t" d="M-19 -153C-19 -164 -12 -169 -4 -170M-12 -133H12"/>
<rect class="b" x="-7" y="-129" width="14" height="22"/><rect class="b" x="-15" y="-114" width="30" height="8" rx="2"/>
<rect class="b" x="-41" y="-84" width="12" height="76"/><rect class="b" x="29" y="-84" width="12" height="76"/>
<rect class="b" x="-28" y="-72" width="56" height="60" rx="5"/><path class="t" d="M-28 -62H28M-28 -20H28M-28 -66H28M-28 -16H28"/>${drum}
<rect class="b" x="-46" y="-106" width="92" height="24" rx="2"/><text x="1" y="-88" text-anchor="middle" font-size="17" letter-spacing="3">${label}</text>
<rect class="b" x="-46" y="-10" width="92" height="10" rx="2"/></g></g></g>`;
}

/** The crank on a chest's reel. Turn #<id> about crankD(m).cx, .cy (svgOrigin). */
export function crank(m, id) {
  const c = crankD(m), [x, y, w, h] = c.body;
  return `<g class="crank" id="${id}" data-o="${f(c.cx)} ${f(c.cy)}"><rect class="b" x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(w / 2)}"/><circle class="b" cx="${f(c.knob[0])}" cy="${f(c.knob[1])}" r="${f(c.knob[2])}"/><circle class="b" cx="${f(c.cx)}" cy="${f(c.cy)}" r="${f(c.hub[2])}"/></g>`;
}

/** A slip of paper with a few words on it, centred on (x, y). The scene moves #<id>. */
export const slip = ({ id, x, y, text, w = 190, h = 54, size = 25, ink = false, cls = "" }) =>
  `<g transform="translate(${f(x)} ${f(y)})"><g class="slip${ink ? " ink" : ""} ${cls}" id="${id}"><rect class="b" x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="5"/><text x="0" y="${f(size * 0.35)}" text-anchor="middle" font-size="${size}">${text}</text></g></g>`;

/** The reader's ribbon, laid across the paper just before cell i, its end over the desk's edge. */
export function ribbon(m, i, { id, w = 22, drop = 96 }) {
  const p = viewOf(m), X = M.x0 + i * M.cell + 4, a = X - w / 2, b = X + w / 2;
  const top = [p(a, M.T1 + 12, M.H), p(b, M.T1 + 12, M.H), p(b, 0, M.H), p(a, 0, M.H)];
  const fall = [p(a, 0, M.H), p(b, 0, M.H), p(b, 0, M.H - drop), p(X, 0, M.H - drop + 15), p(a, 0, M.H - drop)];
  return `<g class="ribbon" id="${id}"><polygon class="b" points="${list(top)}"/><polygon class="b" points="${list(fall)}"/></g>`;
}
export const ribbonEnd = (m, i, drop = 96) => viewOf(m)(M.x0 + i * M.cell + 4, 0, M.H - drop);

/** A storm lantern hanging from (x, y). Its flame is #<id>-f and its glow #<id>-g. */
export const lantern = ({ id, x, y, s = 1 }) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><circle id="${id}-g" r="190" cy="92" fill="url(#${id}-rg)" stroke="none"/><g class="lantern" id="${id}">
<path class="t" d="M-34 64C-40 20 -22 4 0 4C22 4 40 20 34 64" style="stroke:var(--ink);stroke-width:2.4"/><circle class="b" cx="0" cy="2" r="7"/>
<path class="b" d="M-13 30H13L18 42H-18Z"/><path class="b" d="M-26 42H26L32 58H-32Z"/>
<path class="b" d="M-24 58C-40 84 -40 108 -24 132H24C40 108 40 84 24 58Z"/>
<path class="flame" id="${id}-f" d="M0 80C9 94 13 102 13 111C13 121 7 127 0 127C-7 127 -13 121 -13 111C-13 102 -9 94 0 80Z"/>
<path class="t" d="M-36 95H36M-12 58C-18 84 -18 108 -12 132M12 58C18 84 18 108 12 132"/>
<path class="b" d="M-30 132H30V141H-30Z"/><path class="b" d="M-38 141H38C42 141 44 145 44 149V162C44 167 41 170 37 170H-37C-41 170 -44 167 -44 162V149C-44 145 -42 141 -38 141Z"/><path class="t" d="M-34 151H34M-34 160H34"/></g></g>`;
/** Its glow, once per <svg>. */
export const glowDef = (id) => `<defs><radialGradient id="${id}-rg"><stop offset="0" stop-color="var(--link)" stop-opacity="0.34"/><stop offset="0.45" stop-color="var(--link)" stop-opacity="0.12"/><stop offset="1" stop-color="var(--link)" stop-opacity="0"/></radialGradient></defs>`;
