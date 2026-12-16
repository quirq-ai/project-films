// The trunk, shared by frames 02 to 19 (assets/plates/src/trunk.mjs draws it, trunk-geo.mjs measures
// it). It stands in one place, at AT, from its first frame to the last, and the fix is the one lime
// thing in the film: a sheet that waits outside (fixSheet), goes past the three shelves of rules and
// ends as a layer in the pile of code, and at last also as a card among the tests.
//
// A trunk's contents are given as a state, so that a scene starts exactly where the one before it
// stopped and the cuts inside a chapter are not seen.

import { BACK, PILE, ROOMS, SHELF, TR, VL, VR } from "../../assets/plates/src/trunk-geo.mjs";
import { JOBS, LIT, STAY } from "./_jobs.mjs";

export { JOBS, LIT, PILE, ROOMS, SHELF, STAY, TR };
/** Where the trunk stands, and where the release's trunk stands beside it. */
export const AT = { x: 120, y: 194 };
export const AT2 = { x: 1030, y: 194 };
/** Where the fix waits: outside, level with the shelf it has to pass. */
export const WAIT = { x: 936, list: 236, jobs: 372, tests: 506, w: 96, h: 120 };

const r = (n) => Math.round(n * 10) / 10;
const rand = (i, seed = 0) => ((Math.sin(i * 127.1 + seed * 311.7) * 43758.5453) % 1 + 1) % 1;
const box = (o) => Object.entries(o).map(([k, v]) => `${{ x: "left", y: "top", w: "width", h: "height" }[k]}:${r(v)}px`).join(";");

// ------------------------------------------------------------------ the pile: the code
/** One folded sheet seen from its edge, its lower line at y 0. */
const sheetPath = (i) => {
  const a = PILE.x + 2 + 9 * rand(i, 2), b = PILE.x + PILE.w - 2 - 11 * rand(i, 5);
  return `M${r(b)} -5.7H${r(a + 2.4)}a2.35 2.35 0 0 0 0 4.7H${r(b)}`;
};
const FIXH = 14;
/**
 * The pile. n sheets; fix: the place of the fix's sheet counted from the floor (or null). Every
 * sheet is a <g id="p-s<i>"> standing at its height, so a scene can let it fall there.
 */
export function pile(p, { n = 30, fix = null } = {}) {
  let y = PILE.y, out = "";
  const at = {};
  for (let i = 0; i < n; i++) {
    const mine = i === fix;
    if (!mine) out += `<g class="sh" id="${p}-s${i}"><path transform="translate(0 ${r(y)})" d="${sheetPath(i)}"/></g>`;
    else out += `<g class="fx" id="${p}-fx"><path transform="translate(0 ${r(y)})" d="M${PILE.x + PILE.w + 3} ${-FIXH + 1.4}H${PILE.x + 2}a5 5.6 0 0 0 0 11.2H${PILE.x + PILE.w + 3}z"/></g>`;
    at[i] = y;
    y -= mine ? FIXH : PILE.step;
  }
  return `<svg class="pile" id="${p}-pile" viewBox="0 0 ${TR.half} ${TR.h}" width="${TR.half}" height="${TR.h}">${out}</svg>`;
}
/** The height of the top of a pile of n sheets, from the trunk's own top. */
export const pileTop = (n, fix = false) => PILE.y - n * PILE.step - (fix ? FIXH - PILE.step : 0);

// ------------------------------------------------------------------ the rules
const listSheet = (p) => {
  const x = TR.rx + 62, y = ROOMS.list.y + 5;
  let d = "";
  for (let c = 0; c < 3; c++) for (let i = 0; i < 5; i++) d += `M${x + 18 + c * 76} ${y + 25 + i * 9.6}h${r(44 + 16 * rand(i + c * 5, 4))}`;
  return `<svg class="lst" id="${p}-list" viewBox="0 0 ${TR.w} ${TR.h}" width="${TR.w}" height="${TR.h}"><path class="pf" d="M${x} ${y}h238l20 18v58h-258z"/><path class="pf" d="M${x + 238} ${y}v18h20"/><path class="t" d="M${x + 18} ${y + 12}h66"/><path class="l" d="${d}"/></svg>`;
};
/** All the jobs as tickets in a rack: 62 columns of 20, the 257 of the release drawn over the rest. */
const RK = { cols: 62, rows: 20, px: 5.2, py: 6.1, w: 3.3, h: 4.4 };
const rackAt = (i) => [TR.rx + BACK.x + 1.5 + Math.floor(i / RK.rows) * RK.px, ROOMS.jobs.y + 2.6 + (i % RK.rows) * RK.py];
export const rack = (p) => {
  const [x0, y0] = rackAt(0), full = Math.floor(JOBS / RK.rows);
  const one = (i) => { const [x, y] = rackAt(i); return `M${r(x)} ${r(y)}h${RK.w}v${RK.h}h-${RK.w}z`; };
  let rest = "";
  for (let i = full * RK.rows; i < JOBS; i++) rest += one(i);
  return `<svg class="rck" id="${p}-rack" viewBox="0 0 ${TR.w} ${TR.h}" width="${TR.w}" height="${TR.h}"><defs><pattern id="${p}-rk" patternUnits="userSpaceOnUse" x="${r(x0)}" y="${r(y0)}" width="${RK.px}" height="${RK.py}"><rect class="m" width="${RK.w}" height="${RK.h}"/></pattern></defs><g id="${p}-rack-all"><rect x="${r(x0)}" y="${r(y0)}" width="${r(full * RK.px)}" height="${r(RK.rows * RK.py)}" fill="url(#${p}-rk)"/><path class="m" d="${rest}"/></g><path class="m" id="${p}-rack-stay" d="${STAY.map(one).join("")}"/></svg>`;
};
/** The tests as a card index: rows of cards seen over the shelf's edge, tabs showing. */
const tabsAt = (row) => [0, 1, 2, 3].map((c) => TR.rx + BACK.x + 10 + c * 78 + ((row * 29) % 60));
export const LIME_TAB = { row: 5, i: 1 };
const cardIndex = (p, lime) => {
  let out = "";
  for (let row = 0; row < 8; row++) {
    const y = ROOMS.tests.y + 18 + row * 8.2, x0 = TR.rx + BACK.x + 5 - row * 0.9, x1 = TR.rx + BACK.x + BACK.w - 5 + row * 0.9;
    let d = `M${r(x0)} ${ROOMS.tests.s - 2}V${r(y)}`;
    for (const t of tabsAt(row)) if (t + 44 < x1) d += `H${r(t)}l4 -9h34l4 9`;
    out += `<path class="pf" d="${d}H${r(x1)}V${ROOMS.tests.s - 2}z"/>`;
    if (lime && row === LIME_TAB.row) { const t = tabsAt(row)[LIME_TAB.i]; out += `<g id="${p}-tab" class="fx"><path d="M${r(t - 6)} ${r(y + 6)}v-8l7 -19h40l7 19v8z"/></g>`; }
  }
  return `<svg class="cix" id="${p}-cards" viewBox="0 0 ${TR.w} ${TR.h}" width="${TR.w}" height="${TR.h}">${out}</svg>`;
};
const shelfLabels = (p) => Object.entries({ list: "WHO MAY APPROVE", jobs: "THE JOBS", tests: "THE TESTS" }).map(([k, t]) => `<div class="slb" id="${p}-lb-${k}" style="${box({ x: TR.rx + 72, y: ROOMS[k].s + 2, w: TR.half - 144, h: SHELF - 4 })}" data-layout-allow-overlap>${t}</div>`).join("");
/** A frame round one of the three rooms. */
export const ring = (p, k) => { const up = k === "list" ? 13 : 2; return `<div class="rng" id="${p}-rg-${k}" style="${box({ x: TR.rx + 14, y: ROOMS[k].y - up, w: TR.half - 28, h: ROOMS[k].s + SHELF - ROOMS[k].y + up + 2 })}"></div>`; };

/** The tag on the handle. */
export const tag = (p, text) => `<div class="tag" id="${p}-tag"><svg viewBox="0 0 230 118" width="230" height="118"><path class="str" d="M44 -22C70 -6 24 14 26 44"/><path class="pf" d="M14 58L32 30H208a6 6 0 0 1 6 6V80a6 6 0 0 1 -6 6H32Z"/><circle class="hole" cx="33" cy="58" r="5.5"/></svg><b data-layout-allow-overlap>${text}</b></div>`;

/**
 * A whole trunk.
 *   at      where it stands (AT or AT2)      open    without it the right half is left out
 *   tag     MAIN or RELEASE (or null)        n, fix  the pile (see above)
 *   rings   rooms that can be framed         lime    the fix's own test stands among the cards
 */
export function trunk(ctx, p, { at = AT, open = true, tag: name = null, n = 30, fix = null, rings = [], lime = false } = {}) {
  const left = `<div class="half" id="${p}-L"><div class="pl" style="${box(VL)}">${ctx.plate("trunk-l")}</div>${pile(p, { n, fix })}</div>`;
  const right = open ? `<div class="half rt" id="${p}-R"><div class="pl" style="${box(VR)}">${ctx.plate("trunk-r")}</div>${listSheet(p)}${rack(p)}${cardIndex(p, lime)}${shelfLabels(p)}${rings.map((k) => ring(p, k)).join("")}</div>` : "";
  return `<div class="tk" id="${p}-tk" style="${box({ x: at.x, y: at.y, w: TR.w, h: TR.h })}">${right}${left}${name ? tag(p, name) : ""}</div>`;
}

// ------------------------------------------------------------------ the fix
/** The fix: one lime sheet. Its one bold line is the line it adds. */
export const fixSheet = (id, { x, y, w = WAIT.w, h = WAIT.h, label = "the fix" }) => `<div class="fix" id="${id}" style="${box({ x, y, w, h })}"><svg viewBox="0 0 96 120" width="${w}" height="${h}"><path class="b" d="M3 3H70L93 26V117H3Z"/><path class="f" d="M70 3V26H93"/><path class="q" d="M14 30H56M14 43H74M14 69H62M14 82H76M14 95H50"/><path class="u" d="M14 56H80"/></svg>${label ? `<span data-layout-allow-overlap>${label}</span>` : ""}</div>`;

/** Anybody else's change: the same sheet in plain paper. */
export const plainSheet = (id, { x = 0, y = 0, w = 30, h = 37.5, cls = "" } = {}) => `<div class="fix plain ${cls}" id="${id}" style="${box({ x, y, w, h })}"><svg viewBox="0 0 96 120" width="${w}" height="${h}"><path class="b" d="M3 3H70L93 26V117H3Z"/><path class="f" d="M70 3V26H93"/><path class="q" d="M14 30H56M14 43H74M14 56H80M14 69H62M14 82H76M14 95H50"/></svg></div>`;

// ------------------------------------------------------------------ lamps, and the two people
/** A lamp: dark glass until it says yes (-y, a tick on blue) or no (-n, a cross in ink). */
export const lamp = (id, { x, y, r: R = 34 }) => `<svg class="lamp" id="${id}" style="left:${r(x - R * 1.15)}px;top:${r(y - R * 1.15)}px" viewBox="-46 -46 92 92" width="${r(R * 2.3)}" height="${r(R * 2.3)}"><circle class="g" r="36"/><circle class="o" r="42"/><path class="o" d="M-22 -12a26 26 0 0 1 14 -13"/><g class="y" id="${id}-y"><circle r="36"/><path d="M-16 1L-5 13L17 -12"/></g><g class="n" id="${id}-n"><path d="M-15 -15L15 15M15 -15L-15 15"/></g></svg>`;
/** Who has to agree: two blank lines, a lamp to each. No names, ever. */
export const FORM = { y: [744, 832], line: [486, 1250], lamp: 1312, said: 1372 };
export const form = (p, said) => ["the author", "a second person"].map((who, i) => `<div class="frow" id="${p}-a${i}"><div class="word" style="left:${AT.x}px;top:${FORM.y[i] - 34}px">${who}</div><i class="blank" style="left:${FORM.line[0]}px;width:${FORM.line[1] - FORM.line[0]}px;top:${FORM.y[i] + 20}px"></i>${lamp(`${p}-l${i}`, { x: FORM.lamp, y: FORM.y[i], r: 30 })}<div class="say" id="${p}-said${i}" style="left:${FORM.said}px;top:${FORM.y[i] - 22}px">${said[i]}</div></div>`).join("");

// ------------------------------------------------------------------ small copies of the trunk
/** A small trunk, 236 by 146: the same halves, the same shelves. fix: with the lime layer in it. */
export const MINI = { w: 236, h: 146 };
export function mini(id, { fix = true, x = 0, y = 0, w = MINI.w } = {}) {
  let sheets = "", rk = "", cd = "";
  for (let i = 0; i < 13; i++) { const yy = 133 - i * 4.6 - (i > 8 ? 7 : 0); sheets += `M${r(105 - 4 * rand(i, 3))} ${r(yy)}H${r(14 + 3 * rand(i, 8))}`; }
  for (let c = 0; c < 22; c++) for (let q = 0; q < 6; q++) rk += `M${r(132 + c * 4.1)} ${r(60.5 + q * 5.2)}h2.6v3.4h-2.6z`;
  for (let i = 0; i < 4; i++) cd += `M${r(133 + i)} ${118 + i * 4}${[0, 1, 2].map((t) => `H${r(140 + t * 30 + ((i * 11) % 22))}l2 -5h12l2 5`).join("")}H${r(222 - i)}`;
  return `<div class="mn" id="${id}" style="${box({ x, y, w, h: (w * MINI.h) / MINI.w })}"><svg viewBox="0 0 ${MINI.w} ${MINI.h}" width="${w}" height="${r((w * MINI.h) / MINI.w)}"><path class="pf" d="M44 12C45 0 73 0 74 12" style="fill:none"/><rect class="pf" x="3" y="10" width="112" height="132" rx="6"/><rect class="bk" x="10" y="17" width="98" height="118" rx="2"/><rect class="pf" x="121" y="10" width="112" height="132" rx="6"/><rect class="bk" x="128" y="17" width="98" height="118" rx="2"/><path class="s" d="${sheets}"/><g class="rules" id="${id}-r"><path class="s" d="M128 52H226M128 97H226"/><path class="pf t" d="M140 23H208V50H140Z"/><path class="s" d="M146 29H168M146 35H198M146 41H190"/><path class="m" d="${rk}"/><path class="s" d="${cd}"/></g>${fix ? `<g class="fx" id="${id}-f"><path d="M108 ${88.6}H15a3.4 3.9 0 0 1 0 -7.8H108z"/></g>` : ""}<path class="s" d="M115 40h6M115 76h6M115 112h6"/></svg></div>`;
}

/** Empty places, dashed, for what comes later: a small trunk with its lamp, or a whole trunk. */
export const place = (id, d) => `<svg class="wait" id="${id}" viewBox="0 0 1920 1080"><path d="${d}"/></svg>`;
const rrect = (x, y, w, h, q) => `M${r(x + q)} ${r(y)}h${r(w - 2 * q)}a${q} ${q} 0 0 1 ${q} ${q}v${r(h - 2 * q)}a${q} ${q} 0 0 1 -${q} ${q}h${r(-(w - 2 * q))}a${q} ${q} 0 0 1 -${q} -${q}v${r(-(h - 2 * q))}a${q} ${q} 0 0 1 ${q} -${q}z`;
export const miniPlace = (id, { x, y, w, ly, lr }) => { const f = w / MINI.w; return place(id, rrect(x + 3 * f, y + 10 * f, 112 * f, 132 * f, 6) + rrect(x + 121 * f, y + 10 * f, 112 * f, 132 * f, 6) + `M${r(x + w / 2 + lr)} ${ly}a${lr} ${lr} 0 1 1 ${-2 * lr} 0a${lr} ${lr} 0 1 1 ${2 * lr} 0z`); };
export const trunkPlace = (id, at) => place(id, rrect(at.x, at.y + 24, 386, 438, 16) + rrect(at.x + 394, at.y + 24, 388, 438, 16));

// ------------------------------------------------------------------ the jobs, pulled out
/** The same 1,226 tickets in a long rack under the trunk: 205 columns of 6, in the file's order. */
export const STRIP = { x: 120, y: 760, cols: 205, rows: 6, px: 7.84, py: 18, w: 5.2, h: 13.4 };
const stripAt = (i) => [Math.floor(i / STRIP.rows) * STRIP.px, (i % STRIP.rows) * STRIP.py];
const ticket = (i, g = 0) => { const [x, y] = stripAt(i); return `M${r(x - g)} ${r(y - g)}h${r(STRIP.w + 2 * g)}v${r(STRIP.h + 2 * g)}h-${r(STRIP.w + 2 * g)}z`; };
/**
 * waves: the tickets that go out, in this many groups from left to right. lit: the fix's 28.
 * keep: the 257 that stay once more in blue, as one shape.
 */
export function strip(p, { lit = false, waves = 1, keep = false, style = "" } = {}) {
  const stay = new Set(STAY), go = Array.from({ length: waves }, () => "");
  for (let i = 0; i < JOBS; i++) if (!stay.has(i)) go[Math.min(waves - 1, Math.floor((i / JOBS) * waves))] += ticket(i);
  const W = STRIP.cols * STRIP.px, H = STRIP.rows * STRIP.py;
  return `<svg class="stp" id="${p}-strip" style="left:${STRIP.x}px;top:${STRIP.y}px;${style}" viewBox="0 0 ${r(W)} ${H}" width="${r(W)}" height="${H}">${go.map((d, i) => `<path class="m go" id="${p}-go${i}" d="${d}"/>`).join("")}<path class="m stay" id="${p}-stay" d="${STAY.map((i) => ticket(i)).join("")}"/>${keep ? `<path class="lit" id="${p}-keep" d="${STAY.map((i) => ticket(i, 0.5)).join("")}"/>` : ""}${lit ? LIT.map((i, j) => `<path class="lit" id="${p}-lit${j}" d="${ticket(i, 1.6)}"/>`).join("") : ""}</svg>`;
}
/** Screen place of one of the tickets in the long rack. */
export const ticketAt = (i) => { const [x, y] = stripAt(i); return [STRIP.x + x + STRIP.w / 2, STRIP.y + y + STRIP.h / 2]; };

// ------------------------------------------------------------------ the look
export const trunkCss = (sc) => `
${sc} { --fix: #86d93c; --fix-ink: #1c1b18; }
${sc} .tk, ${sc} .half, ${sc} .pl, ${sc} .pile, ${sc} .lst, ${sc} .rck, ${sc} .cix, ${sc} .fix, ${sc} .mn, ${sc} .stp { position: absolute; }
${sc} .half { left: 0; top: 0; width: ${TR.w}px; height: ${TR.h}px; }
${sc} .rt { transform-origin: 390px 50%; }
${sc} .pile, ${sc} .lst, ${sc} .rck, ${sc} .cix { left: 0; top: 0; overflow: visible; fill: none; stroke: var(--ink); stroke-linecap: round; stroke-linejoin: round; }
${sc} .pf { fill: var(--surface); }
${sc} .bf { fill: color-mix(in oklab, var(--ink) 9%, var(--bg)); }
${sc} .bk { fill: color-mix(in oklab, var(--ink) 3%, var(--surface)); }
${sc} .plate-svg .lin { color: var(--con); }
${sc} .sh path { fill: var(--surface); stroke-width: 1.15; }
${sc} .fx path { fill: var(--fix); stroke: var(--fix-ink); stroke-width: 1.8; }
${sc} .lst path { stroke-width: 1.7; }
${sc} .lst .t { stroke-width: 3.4; }
${sc} .lst .l { stroke-width: 1.3; stroke: var(--ink2); }
${sc} .m { fill: var(--ink2); stroke: none; }
${sc} .cix path { stroke-width: 1.5; }
${sc} .slb { position: absolute; display: flex; align-items: center; justify-content: center; border: 1.5px solid var(--ink); border-radius: 4px; background: var(--surface); font: 600 15px/1 "JetBrains Mono", monospace; letter-spacing: 2.2px; color: var(--ink); white-space: nowrap; }
${sc} .rng { position: absolute; box-sizing: border-box; border: 4px solid var(--link); border-radius: 8px; box-shadow: 0 0 0 3px color-mix(in oklab, var(--surface) 70%, transparent); }
${sc} .tag { position: absolute; left: 190px; top: 34px; width: 230px; height: 118px; transform-origin: 44px 0px; }
${sc} .tag svg { position: absolute; inset: 0; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.2; stroke-linejoin: round; stroke-linecap: round; filter: drop-shadow(0 8px 9px rgba(28,27,24,.22)); }
${sc} .tag .str { stroke-width: 1.6; }
${sc} .tag .hole { fill: var(--bg); stroke-width: 1.8; }
${sc} .tag b { position: absolute; left: 48px; top: 30px; width: 160px; height: 56px; text-align: center; font: 700 27px/57px "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink); white-space: nowrap; }
${sc} .fix svg { display: block; overflow: visible; filter: drop-shadow(0 12px 14px rgba(28,27,24,.26)); }
${sc} .fix path { fill: none; stroke: var(--fix-ink); stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
${sc} .fix .b { fill: var(--fix); }
${sc} .fix .f { fill: color-mix(in oklab, var(--fix) 62%, white); }
${sc} .fix .q { stroke-width: 1.7; opacity: .55; }
${sc} .fix .u { stroke-width: 4.6; }
${sc} .fix span { position: absolute; left: -30px; right: -30px; top: 100%; margin-top: 8px; text-align: center; font: italic var(--serif-w) 27px/1 var(--serif); color: var(--ink); white-space: nowrap; text-shadow: 0 0 5px var(--bg), 0 0 5px var(--bg), 0 0 9px var(--bg); }
${sc} .lamp { position: absolute; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
${sc} .lamp .g { fill: color-mix(in oklab, var(--ink) 7%, var(--surface)); }
${sc} .lamp .y circle { fill: var(--link); stroke: none; }
${sc} .lamp .y path { stroke: var(--surface); stroke-width: 7; }
${sc} .lamp .n path { stroke-width: 7; }
${sc} .frow .blank { position: absolute; height: 2.5px; background: var(--ink); transform-origin: 0 50%; }
${sc} .frow .say { font-size: 38px; }
${sc} .plain path { stroke: var(--ink); stroke-width: 3; }
${sc} .plain .b, ${sc} .plain .f { fill: var(--surface); }
${sc} .plain .q { stroke-width: 3; opacity: .7; }
${sc} .plain svg { filter: drop-shadow(0 6px 7px rgba(28,27,24,.2)); }
${sc} .wait { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; fill: none; stroke: var(--ink); stroke-width: 2; stroke-dasharray: 9 9; stroke-linecap: round; opacity: 0.34; }
${sc} .num { position: absolute; font: var(--display-w) 150px/1 var(--display); letter-spacing: -.01em; color: var(--ink); white-space: nowrap; }
${sc} .say { position: absolute; font: italic var(--serif-w) 34px/1.18 var(--serif); color: var(--ink); white-space: nowrap; }
${sc} .lab { position: absolute; font: 500 17.5px/1.55 "JetBrains Mono", monospace; letter-spacing: .4px; color: var(--ink2); white-space: nowrap; }
${sc} .word { position: absolute; font: var(--display-w) 58px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .wire { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; pointer-events: none; }
${sc} .wire [pathLength] { stroke-dasharray: 100 110; stroke-dashoffset: 101; }
${sc} .mn svg { display: block; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
${sc} .mn .s { stroke-width: 1.25; }
${sc} .mn .t { stroke-width: 1.4; }
${sc} .mn .m { stroke: none; }
${sc} .stp { overflow: visible; }
${sc} .stp .m { fill: color-mix(in oklab, var(--ink) 34%, var(--bg)); }
${sc} .stp .lit { fill: var(--link); }
`;
