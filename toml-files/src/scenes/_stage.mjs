// The stage. Everything keeps its place from the first frame to the last:
//
//   the file        left, at the top. Six lines, never moved and never resized
//   the tree        right, at the top: what TOML makes of the file
//   the ground      under the tree. Above it is TOML's work, below it the program's
//   the low card    left, under the file: the program's own words, or its questions
//   the strip       your line of code, across the whole frame, with a ruler along it
//
// The words on the cards are the lab's (lab/out.txt, lab/pyproject.toml, lab/week.py).

import { apple, banana, picker, tag, cake, star, pl } from "../../assets/plates/src/grow.mjs";
import { BLACK, HANG } from "../../assets/plates/src/tree-geo.mjs";

export const FILE = { x: 120, y: 206, w: 560, h: 332, bar: 44, lh: 44, fs: 29, tx: 64 };
export const CH = FILE.fs * 0.6; // one character of the file
export const LOW = { x: 120, y: 566, w: 560, h: 312 };
export const STRIP = { x: 120, y: 698, w: 1680, h: 70, fs: 31, tx: 22 };
export const SC = STRIP.fs * 0.6; // one character of the strip
/** The right edge of the nth character of your line. */
export const CHAR = (n) => STRIP.x + STRIP.tx + n * SC;
export const RULE = { y: 648, h: 44 };
export const ZONE = { x: 760, y: 628, w: 1040, h: 250 }; // the program's side, right
export const CODE = 'week = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]';
/** Where a line of the file sits: its middle, and the left edge of its nth character. */
export const lineY = (n) => FILE.y + FILE.bar + 12 + (n - 0.5) * FILE.lh;
export const charX = (n) => FILE.x + FILE.tx + n * CH;

const box = (o) => `left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px`;
// a terminal is ink on paper turned round; at night it is simply a dark card
const DARK = "color-mix(in oklab, var(--ink) calc((1 - var(--night)) * 100%), var(--surface))";
const PALE = "color-mix(in oklab, var(--bg) calc((1 - var(--night)) * 100%), var(--ink))";

/** The look of every part, scoped to one scene (sc is "#s05"). */
export const stageCss = (sc) => `
${sc} .tree { position: absolute; inset: 0; }
${sc} .plate-svg .G { color: var(--ink); }
${sc} .plate-svg text { fill: currentColor; stroke: none; }
${sc} .plate-svg .G-wall, ${sc} .plate-svg .G-wires { opacity: .3; }
${sc} .plate-svg .G-soil { opacity: .6; }
${sc} .plate-svg .G-moon { display: none; }
${sc} .m { fill: var(--bg); stroke: none; }
${sc} .b { stroke-width: 1.2; opacity: .8; }
${sc} .lf .o { fill: var(--bg); stroke-width: 1.9; }
${sc} .body { fill: var(--surface); }
${sc} .hot { stroke: var(--link); stroke-width: 3.6; opacity: 0; }
${sc} .hot.fill { fill: color-mix(in oklab, var(--link) 16%, transparent); }
${sc} .th { position: absolute; width: 1px; height: 1px; overflow: visible; fill: none; stroke: currentColor; stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; color: var(--ink); }
${sc} .th path, ${sc} .th circle, ${sc} .th rect, ${sc} .th line { stroke-dasharray: 100 110; }
${sc} .th text { fill: currentColor; stroke: none; }
${sc} .th .m, ${sc} .th .body { stroke-dasharray: none; }
${sc} .th.fruit { color: var(--link); stroke-width: 3; }
${sc} .pit { position: absolute; left: 0; top: 0; width: 1920px; height: 884px; overflow: hidden; -webkit-mask-image: linear-gradient(to bottom, #000 800px, transparent 880px); mask-image: linear-gradient(to bottom, #000 800px, transparent 880px); }
${sc} .file, ${sc} .low { position: absolute; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 12px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 36px 70px -34px rgba(28,27,24,.4); overflow: hidden; }
${sc} .file { ${box(FILE)}; }
${sc} .low { ${box(LOW)}; }
${sc} .fbar { height: ${FILE.bar - 2}px; display: flex; align-items: center; gap: 12px; padding: 0 20px; border-bottom: 1.5px solid var(--line); font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: .5px; color: var(--ink2); white-space: nowrap; }
${sc} .fbar svg { width: 19px; height: 22px; fill: none; stroke: var(--ink2); stroke-width: 1.8; flex: none; }
${sc} .fbody { padding-top: 12px; }
${sc} .fl { position: relative; height: ${FILE.lh}px; font: 500 ${FILE.fs}px/${FILE.lh}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
${sc} .fl .no { position: absolute; left: 0; top: 0; width: 40px; text-align: right; font-size: 17px; font-weight: 400; color: var(--muted); }
${sc} .fl .t { position: absolute; left: ${FILE.tx - 2}px; top: 0; }
${sc} .fl .hl { position: absolute; left: 50px; right: 12px; top: 3px; bottom: 3px; border-radius: 6px; background: color-mix(in oklab, var(--link) 15%, transparent); box-shadow: inset 4px 0 0 var(--link); opacity: 0; }
${sc} .fl .v { color: var(--link); font-weight: 700; }
${sc} .fl .sw { display: inline-grid; } ${sc} .fl .sw > * { grid-area: 1 / 1; font-style: normal; }
${sc} .low.dk { background: ${DARK}; border-color: ${DARK}; color: ${PALE}; }
@supports (color: red) { ${sc} .low.dk { border-color: color-mix(in oklab, var(--ink) 70%, var(--surface)); } }
${sc} .low.dk .fbar { color: ${PALE}; border-color: color-mix(in oklab, ${PALE} 26%, transparent); font-size: 17px; letter-spacing: 2px; }
${sc} .low.dk .fbar i { width: 11px; height: 11px; border-radius: 50%; border: 1.5px solid currentColor; opacity: .7; flex: none; margin-right: -4px; }
${sc} .out { padding: 18px 26px 0; font: 500 28px/46px "JetBrains Mono", monospace; font-variant-ligatures: none; white-space: pre; }
${sc} .out .ps { opacity: .6; }
${sc} .out .row { position: relative; height: 50px; display: flex; align-items: center; }
${sc} .cake { display: inline-block; width: 114px; height: 50px; margin: -4px 0 0 16px; overflow: visible; fill: none; stroke: currentColor; stroke-width: 2.1; stroke-linecap: round; stroke-linejoin: round; }
${sc} .cake .body { fill: transparent; } ${sc} .cake path, ${sc} .cake circle { stroke-dasharray: 100 110; }
${sc} .strip { position: absolute; ${box(STRIP)}; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 8px; background: var(--surface); box-shadow: 0 26px 50px -30px rgba(28,27,24,.4); }
${sc} .code { position: absolute; left: ${STRIP.tx - 2}px; top: 0; font: 500 ${STRIP.fs}px/${STRIP.h - 4}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
${sc} .rule { position: absolute; left: ${STRIP.x}px; top: ${RULE.y}px; width: ${STRIP.w}px; height: ${RULE.h}px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 1.6; }
${sc} .rule .bd { fill: var(--surface); stroke-width: 2; }
${sc} .rule text { fill: var(--ink2); stroke: none; font: 500 17px/1 "JetBrains Mono", monospace; }
${sc} .mono-l { position: absolute; font: 500 20px/1.3 "JetBrains Mono", monospace; letter-spacing: 2.5px; color: var(--ink2); white-space: nowrap; }
${sc} .ser { position: absolute; font: italic var(--serif-w) 36px/1.15 var(--serif); color: var(--ink2); white-space: nowrap; }
${sc} .big { position: absolute; font: var(--display-w) 100px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .lk { color: var(--link); }
${sc} .small { position: absolute; left: ${ZONE.x}px; width: 820px; font: 500 21px/31px "JetBrains Mono", monospace; letter-spacing: 1.2px; color: var(--ink2); }
${sc} .small b { color: var(--link); font-weight: 600; letter-spacing: 0; }
${sc} .ov { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 3.2; stroke-linecap: round; stroke-linejoin: round; }
${sc} .ov path, ${sc} .ov ellipse, ${sc} .ov rect { stroke-dasharray: 100 110; }
${sc} .cap { bottom: 210px; width: ${LOW.w}px; }
${sc} .cap .cap-big { font-size: 132px; }
`;

/** The banana is the moon of chapter III: filled with pale light, rings around it, and the bricks
 *  near it lit (the group "moon" in the espalier plate). */
export const MOON = { x: 1668, y: 372 };
export const moonCss = (sc) => `
${sc} .plate-svg .G-moon { display: inline; color: var(--link); }
${sc} .moon .body { fill: color-mix(in oklab, var(--link) 46%, var(--ink)); stroke: var(--ink); }
${sc} .moon { color: color-mix(in oklab, var(--bg) 78%, var(--link)); } ${sc} .moon .o { stroke: var(--ink); }
${sc} .ring { position: absolute; border-radius: 50%; border: 1.5px solid var(--link); box-sizing: border-box; }
${sc} .glow { position: absolute; left: ${MOON.x - 330}px; top: ${MOON.y - 330}px; width: 660px; height: 660px; border-radius: 50%; background: radial-gradient(circle, color-mix(in oklab, var(--link) 34%, transparent) 0, color-mix(in oklab, var(--link) 11%, transparent) 38%, transparent 68%); }
`;
export const moon = (p) => `<div class="glow" id="${p}-glow"></div>${[128, 178, 236].map((r, i) => `<div class="ring" style="left:${MOON.x - r}px;top:${MOON.y - r}px;width:${2 * r}px;height:${2 * r}px;opacity:${[0.4, 0.24, 0.13][i]}"></div>`).join("")}`;

const DOC = `<svg viewBox="0 0 19 22"><path d="M2 1H12L17 6V21H2ZM12 1V6H17"/></svg>`;
/** The file. head: "balck" or "black"; val: "40" or "banana". Both spellings are in the markup, so
 *  that a scene can change one for the other: .wr and .rt in the heading, .n and .f in the value. */
export function file(p, { head = "balck", val = "40" } = {}) {
  const off = ' style="opacity:0"', ov = "data-layout-allow-overlap";
  const L = [
    "[project]",
    'name = "week"',
    'version = "1.0"',
    "",
    `<span class="br">[</span>tool.<span class="sw"><i class="wr" ${ov}${head === "balck" ? "" : off}>balck</i><i class="rt" ${ov}${head === "black" ? "" : off}>black</i></span><span class="br">]</span>`,
    `<span class="nm">line-length</span> <span class="eq">=</span> <span class="sw v"><i class="n" ${ov}${val === "40" ? "" : off}>40</i><i class="f" ${ov}${val === "banana" ? "" : off}>"banana"</i></span>`,
  ];
  return `<div class="file" id="${p}-file"><div class="fbar">${DOC}pyproject.toml</div><div class="fbody">${L.map((s, i) => `<div class="fl" id="${p}-l${i + 1}"><span class="no">${i + 1}</span><span class="hl"></span><span class="t">${s}</span></div>`).join("")}</div></div>`;
}

/** The tree on its wall. The plate carries both spellings of the name; a scene keeps the one it needs,
 *  and only 15, where the letters trade places, keeps "both". */
export const tree = (ctx, p, spell = "balck") => {
  const drop = { balck: "right", black: "wrong" }[spell], svg = ctx.plate("espalier");
  return `<div class="tree" id="${p}-tree">${drop ? svg.replace(new RegExp(`<g class="np ${drop}"[\\s\\S]*?</g>\\n?`), "") : svg}</div>`;
};

/** A thing that moves: its own small drawing, put at x, y. */
export const thing = (id, x, y, svg, cls = "") => `<svg class="th ${cls}" id="${id}" style="left:${x}px;top:${y}px" data-layout-ignore>${pl(svg)}</svg>`;
export const theApple = (id) => thing(id, ...HANG.apple, apple("40"), "fruit");
export const theBanana = (id) => thing(id, ...HANG.apple, banana(), "fruit moon");
const LEN = 876;
/** Black's picker, at its stop under the branch for tools. What it holds goes between back and front. */
export const thePicker = (p, held = "", y = BLACK.stop) => {
  const a = picker(LEN - BLACK.stop + 200); // longer than the frame needs, so that it can go up
  return `<div class="pit" id="${p}-pit" data-layout-ignore>${thing(`${p}-pb`, BLACK.x, y, a.back, "pk")}${held}${thing(`${p}-pf`, BLACK.x, y, a.front + `<g transform="translate(-62 2)">${tag("Black")}</g>`, "pk")}</div>`;
};

export const cakeSvg = (id = "") => `<svg class="cake"${id ? ` id="${id}"` : ""} viewBox="-34 -4 132 58">${pl(star(-18, 26, 12) + cake() + star(84, 26, 12))}</svg>`;
/** Black's words in a terminal. rows: [class, html]; "c" is a command, which can be typed. */
export const term = (p, label, rows, cls = "") => `<div class="low dk ${cls}" id="${p}-term"><div class="fbar"><i></i><i></i><i></i><span style="margin-left:12px">${label}</span></div><div class="out">${rows.map(([c, s], i) => (c === "c" ? `<div class="row" id="${p}-r${i}"><span class="ps">$ </span><span class="cmd">${s}</span></div>` : `<div class="row ${c}" id="${p}-r${i}">${s}</div>`)).join("")}</div></div>`;

/** One name plate, enlarged: five letters, each of which can move. The line comes from the heading
 *  in the file, through the gutter between the cards. */
export const BIG = { x: 792, y: 640, w: 776, h: 232, cw: 138, fs: 200 };
export const letterX = (i) => BIG.x + 43 + i * BIG.cw;
export function bigPlate(p, word = "balck") {
  const y5 = lineY(5), mid = BIG.y + BIG.h / 2;
  return `<svg class="ov" viewBox="0 0 1920 1080"><path pathLength="100" id="${p}-lead" d="M${charX(12) + 6} ${y5}H698Q712 ${y5} 712 ${y5 + 14}V${mid - 14}Q712 ${mid} 726 ${mid}H${BIG.x - 4}"/></svg>
<div class="bp" id="${p}-bp"><i></i><i></i></div>
${[...word].map((c, i) => `<div class="ltr" id="${p}-c${i}" style="left:${letterX(i)}px">${c}</div>`).join("")}`;
}
export const bigCss = (sc) => `
${sc} .bp { position: absolute; left: ${BIG.x}px; top: ${BIG.y}px; width: ${BIG.w}px; height: ${BIG.h}px; box-sizing: border-box; border: 3px solid var(--ink); border-radius: 18px; background: var(--surface); box-shadow: 0 30px 60px -34px rgba(28,27,24,.5); }
${sc} .bp i { position: absolute; top: ${BIG.h / 2 - 12}px; width: 14px; height: 14px; border: 2.5px solid var(--ink); border-radius: 50%; } ${sc} .bp i:first-child { left: 14px; } ${sc} .bp i:last-child { right: 14px; }
${sc} .ltr { position: absolute; top: ${BIG.y + 16}px; width: ${BIG.cw}px; text-align: center; font: 600 ${BIG.fs}px/1 "JetBrains Mono", monospace; color: var(--ink); }
`;

/** The terminal of 01 and 18: the same words at the same place, with the question beside them. */
export const wideCss = (sc) => `
${sc} .wide { left: 740px; top: 206px; width: 1060px; height: 332px; }
${sc} .wide .out { padding: 30px 36px 0; font-size: 35px; line-height: 60px; }
${sc} .wide .out .row { height: 72px; }
${sc} .wide .cake { width: 158px; height: 70px; }
${sc} .why { position: absolute; left: 1362px; top: 266px; font: italic 400 212px/1 "Instrument Serif", serif; color: ${PALE}; letter-spacing: -.01em; }
${sc} .same { right: 120px; top: 638px; font-size: 40px; color: var(--link); }
${sc} .same-u { position: absolute; left: ${STRIP.x + STRIP.tx}px; top: 752px; width: ${(85 * SC).toFixed(1)}px; height: 4px; background: var(--link); transform-origin: 0 50%; }
`;
export const wideTerm = (p) => `<div class="low dk wide" id="${p}-term"><div class="fbar"><i></i><i></i><i></i><span style="margin-left:12px">LOCAL RUN · BLACK 24.8.0</span></div><div class="out"><div class="row"><span class="ps">$ </span><span class="cmd" id="${p}-cmd">black week.py</span></div><div class="row" id="${p}-r1">All done!${cakeSvg(`${p}-cake`)}</div><div class="row" id="${p}-r2">1 file left unchanged.</div></div></div>
<div class="why" id="${p}-why" data-layout-allow-overlap>Why?</div>`;
export const sameAsBefore = (p) => `<div class="ser same" id="${p}-same">the same as before</div>`;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
/** Your line of code, across the frame. */
export const strip = (p) => `<div class="strip" id="${p}-strip"><div class="code" id="${p}-code">${esc(CODE)}</div></div>`;
/** A ruler that counts characters: a line for each, a number for each ten. */
export function ruler(p) {
  let d = "", t = "";
  for (let i = 0; i <= 89; i++) {
    const x = STRIP.tx + i * SC, h = i % 10 === 0 ? 20 : i % 5 === 0 ? 14 : 9;
    d += `M${x.toFixed(1)} ${RULE.h}V${RULE.h - h}`;
    if (i % 10 === 0 && i) t += `<text x="${x.toFixed(1)}" y="19" text-anchor="middle">${i}</text>`;
  }
  return `<svg class="rule" id="${p}-rule" viewBox="0 0 ${STRIP.w} ${RULE.h}"><rect class="bd" x="1" y="0" width="${STRIP.w - 2}" height="${RULE.h + 8}" rx="6"/><path d="${d}"/>${t}</svg>`;
}
