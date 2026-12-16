// The workshop, shared by frames 03 to 18 (assets/plates/src/shop.mjs draws it, shop-geo.mjs
// measures it). One world of 6,120 by 640 units; a scene puts in the rooms it needs, in the state
// they are in, and moves the camera. A room's contents are its final state: the scene that fills
// the room hides and shows the parts by id, and the next scene starts from the same state, so the
// cuts inside a chapter are not seen. The card that was clicked sits in the same case in every
// room: text, look, box, list, dots. Blue is only what the click changed.

import { BRASS, CARD, DRAWERS, H, IN, LETTERS, RULER, X } from "../../assets/plates/src/shop-geo.mjs";

export { IN, X };
export const QUESTION = "How does a page become a picture?";
export const ANSWER = "Step by step, always in the same order, and each step uses only finished work from the steps before it.";
export const A1 = "Step by step, always in the same order, and each step uses only";
export const A2 = "finished work from the steps before it.";

// ------------------------------------------------------------------ the camera
// A view is [scale, x, y]: a world point w shows at x + w * scale.
const r = (n) => Math.round(n * 1000) / 1000;
/** The whole building, its ceiling at screen height `top`. */
export const strip = (top) => [0.2722, 127, top];
/** One room, full size. */
export const near = (room, dx = 0) => [1, r(960 - (X[room] + 580) + dx), 222];
/** From world x a to b, across the frame. */
export const span = (a, b, top = 222) => { const s = r(1690 / (b - a)); return [s, r(115 - a * s), top]; };
/** Where a world point shows in a view. */
export const at = ([s, x, y], wx, wy = 0) => [r(x + wx * s), r(y + wy * s)];

const box = (o) => Object.entries(o).map(([k, v]) => `${{ x: "left", y: "top", w: "width", h: "height" }[k]}:${v}px`).join(";");
const part = (ctx, id, x, y, w, h, cls = "", attr = "") => `<div class="pl ${cls}" ${attr} style="${box({ x, y, w, h })}">${ctx.plate(id)}</div>`;
const VEIL = { page: [0, 1145], style: [-15, 1160], layout: [-15, 1148], paint: [-113, 1373], far: [0, 1160] };

/**
 * The world.
 *   rooms  { page: html, style: html, ... } what stands in each room
 *   views  { name: view } for the scene's camera; at: the one it starts from
 *   names  the step names on the wall; bare: without the small STEP 1 over them
 *   dark   { room: opacity } of the veils at the start (a room not named has none)
 *   read   the rooms whose text is there to be read; the others are scenery
 *   glass  rooms whose case is shut; roof; over: html in world units, above it all
 */
export function world(ctx, p, { rooms, views, at: from, names = [], bare = false, dark = {}, read = [], glass = [], roof = false, over = "" }) {
  const all = Object.keys(rooms);
  const [s, x, y] = views[from];
  return `<div class="stage"><div class="world" id="${p}-w" data-v='${JSON.stringify(views)}' data-at="${from}" style="transform:translate(${x}px,${y}px) scale(${s})">
${all.map((k) => `<div class="bg" style="${box({ x: X[k] + IN.x, y: IN.y, w: IN.w, h: IN.h })}"></div>`).join("")}
${part(ctx, "shop-shell", -40, -40, X.end + 80, H + 80, "shell", `id="${p}-shell"`)}
${roof ? part(ctx, "shop-roof", -60, -260, X.end + 120, 240, "roof", `id="${p}-roof"`) : ""}
${all.map((k) => `<div class="rm" id="${p}-${k}"${read.includes(k) ? "" : " data-layout-ignore"} style="left:${X[k]}px">${part(ctx, "shop-" + k, 0, 0, 1160, H)}${rooms[k] ?? ""}</div>`).join("\n")}
${glass.map((k) => `<div class="rm gla" id="${p}-g-${k}" data-layout-ignore style="left:${X[k]}px">${part(ctx, "shop-glass", 0, 0, 1160, H)}</div>`).join("")}
${all.map((k) => `<div class="veil" id="${p}-v-${k}" data-layout-allow-occlusion style="${box({ x: X[k] + VEIL[k][0], y: 0, w: VEIL[k][1], h: H })};opacity:${dark[k] ?? 0}"></div>`).join("")}
${names.map((k) => nameHtml(p, k, bare)).join("")}
${over}
</div></div>`;
}

// ------------------------------------------------------------------ the names on the wall
const NAMES = { style: ["1", "Style"], layout: ["2", "Layout"], paint: ["3", "Paint"] };
const nameHtml = (p, k, bare) => `<div class="nm${bare ? " bare" : ""}" id="${p}-n-${k}" style="left:${X[k] + 54}px">${bare ? "" : `<i id="${p}-n-${k}-i" data-layout-allow-overlap>STEP ${NAMES[k][0]}</i>`}<b id="${p}-n-${k}-b" data-layout-allow-overlap>${NAMES[k][1]}</b></div>`;
/** What the step answers, on the wall beside its name. */
const ASKS = { style: "What should things look like?", layout: "Where does everything go?", paint: "What is there to draw?", far: "What colour is each dot?" };
export const gloss = (p, k, text = ASKS[k]) => `<div class="gls" id="${p}-gl-${k}">${text}</div>`;
export const note = (id, text, y = 90) => `<div class="sm" id="${id}" style="top:${y}px">${text}</div>`;
export const CONTAINER = "Some rules ask a box's size first (container queries). Then style<br>and layout take turns, box by box, in the same order.";
/** The brass plate on the case's base. */
export const brass = (id, text) => `<div class="brs" id="${id}" style="${box(BRASS)}"><u></u><span>${text}</span><u></u></div>`;
export const inside = (id, html, cls = "", attr = "") => `<div class="in ${cls}" id="${id}" ${attr} style="${box(IN)}">${html}</div>`;

// ------------------------------------------------------------------ the case, room by room
/** What is written on the furniture: the letters on the drawers, the numbers on the ruler. */
const letters = () => `<div class="ltr" data-layout-ignore>${LETTERS.map((c, i) => { const row = Math.floor(i / DRAWERS.nx); return `<span class="f${(i * 7 + row) % 3}" style="left:${DRAWERS.x + (i % DRAWERS.nx) * DRAWERS.w}px;top:${DRAWERS.y + row * DRAWERS.h + 12}px">${c === "&" ? "&amp;" : c}</span>`; }).join("")}</div>`;
export const numbers = () => `<div class="rul" data-layout-ignore>${[0, 100, 200, 300].map((v) => `<span style="top:${RULER.zero + v - (v ? 9 : 2)}px">${v}</span>`).join("")}</div>`;
const lockIcon = `<svg viewBox="0 0 16 18"><rect x="2" y="8" width="12" height="9" rx="1.5"/><path d="M4.5 8V5.5a3.5 3.5 0 0 1 7 0V8"/></svg>`;

/** The page: words, and rules for them. open: with the word the click put in. */
export function pageIn(ctx, p, { open = true, plate = "THE PAGE: WORDS, AND RULES FOR THEM" } = {}) {
  const e = ctx.esc;
  const l = (s) => `<div class="cl">${s}</div>`;
  return inside(`${p}-pg`, `<div class="code pg">${[
    l(`${e('<div class="card')}${open ? `<em id="${p}-op"> open</em>` : ""}${e('" id="first">')}`),
    l(e("  <b>How does a page become a picture?</b>")),
    l(e("  <p>Step by step, always in the same ...</p>")),
    l(e("</div>")),
    l(e('<div class="card"><b>Question 2</b> ...</div>')),
    `<div class="cl m">...</div>`,
    l("body         { font: 20px/1.5 Georgia; ... }"),
    l(".card p      { display: none; ... }"),
    l(".card.open p { display: block; }"),
    `<div class="cl m">...</div>`,
  ].join("")}</div>`, "", "data-layout-allow-overflow") + brass(`${p}-pg-br`, plate);
}

/** Style: the page's rules, and the look they give the answer. Nothing has a place yet, so the
 *  answer is one long line that runs out of the case. hid: with the blank that stands there while
 *  the card is closed (the scene then hides what is blue: BLUE). */
export function styleIn(ctx, p, { hid = false } = {}) {
  return letters() + `<div class="pull" id="${p}-pull" data-layout-allow-overlap>G<u></u></div>` + inside(`${p}-st`, `<div class="code st">
<div class="cl">body         { font: 20px/1.5 Georgia; ... }</div>
<div class="cl">.card        { border: 1px solid #bbb; ... }</div>
<div class="cl">.card p      { display: none; ... }</div>
<div class="cl"><span class="hl">.card.open p { display: block; }<u id="${p}-r4u"></u></span></div></div>
<div class="why" id="${p}-why">an open card shows its answer</div>
<div class="hr"></div>
<div class="q" style="left:26px;top:222px" id="${p}-q">${QUESTION}</div>
${hid ? `<div class="hid" id="${p}-hid" data-layout-allow-overlap>its answer, not shown</div>` : ""}<div class="a" style="left:26px;top:262px" id="${p}-a" data-layout-allow-overflow data-layout-allow-overlap>${ANSWER}</div>
<div class="tag" style="left:26px;top:314px" id="${p}-tf"><i>FONT</i><b>Georgia</b></div>
<div class="tag" style="left:262px;top:314px" id="${p}-ts"><i>SIZE</i><b>20 px</b></div>`, "run", "data-layout-allow-overflow")
    + brass(`${p}-st-br`, "1 OF 3,007 PARTS GOT A NEW LOOK");
}

/** What the click changes in style. */
export const BLUE = ["r4u", "why", "a", "tf", "ts", "pull"];

/** Layout: the cards at their true size, 1 unit to a pixel, under the ruler's zero.
 *  side: html for the wall left of the ruler (the sum, unless the scene brings its own).
 *  seals: every card that only moved keeps its height, 64, under a lock of its own. */
export function layoutIn(ctx, p, { side, seals = false, plate = "999 CARDS MOVED DOWN, 100 PIXELS" } = {}) {
  const seal = (n) => (seals ? `<span class="sl" id="${p}-sl${n}" data-layout-allow-overlap>${lockIcon}64</span>` : "");
  const row = (y, n) => `<div class="cd" id="${p}-c${n}" style="${box({ x: CARD.x, y, w: CARD.w, h: 64 })}"><span class="q" data-layout-allow-overlap>Question ${n}</span>${seal(n)}</div>`;
  const sum = `<div class="sum" id="${p}-sum"><div id="${p}-s0"><b>64</b><span>its question</span></div><div class="blue" id="${p}-s1"><b>60</b><span>two lines of 30</span></div><div class="blue" id="${p}-s2"><b>40</b><span>20 above, 20 below</span></div></div>
<div class="tall" id="${p}-tall"><b class="blue" id="${p}-tn" data-layout-allow-overlap>164</b><i>PIXELS TALL</i></div>`;
  return (side ?? sum) + numbers() + inside(`${p}-ly`, `<div class="cd one" id="${p}-c1" style="${box({ x: CARD.x, y: CARD.y, w: CARD.w, h: 164 })}"></div>
<div class="tint" id="${p}-tint" style="${box({ x: CARD.x + 1, y: 78, w: CARD.w - 2, h: 99 })}"></div>
<div class="edge" id="${p}-edge" style="${box({ x: CARD.x, y: CARD.y + 162.5, w: CARD.w })}"></div>
<div class="q" style="left:51px;top:31px">${QUESTION}</div>
<div class="below" id="${p}-below">${row(194, 2)}${row(274, 3)}${row(354, 4)}${row(434, 5)}</div>
<div class="a two" id="${p}-a2" style="left:51px;top:81px" data-layout-allow-overlap>${A1}<br>${A2}</div>
<svg class="two30" viewBox="0 0 12 60"><path pathLength="100" id="${p}-b1" d="M12 3H2V28H12"/><path pathLength="100" id="${p}-b2" d="M12 32H2V57H12"/></svg>
<div class="plus" id="${p}-plus"><svg viewBox="0 0 20 100"><path pathLength="100" d="M10 2V98M4 10L10 2L16 10M4 90L10 98L16 90"/></svg><b>100</b></div>`, "", "data-layout-allow-overflow")
    + brass(`${p}-ly-br`, plate);
}

/** Paint: the list, read back from Chrome (lab/out.txt, part 4; its colours are left out). */
export const LIST = [
  ["1", "drawPaint", ""],
  ["2", "drawRect", "0, 0 to 800, 80164"],
  ["3", "drawRect", "80.5, 40.5 to 719.5, 203.5", "a border here"],
  ["4", "drawRect", "80.5, 220.5 to 719.5, 283.5"],
  ["5", "drawRect", "80.5, 300.5 to 719.5, 363.5"],
  ["", "...", ""],
  ["109", "drawTextBlob", "105, 79"],
  ["110", "drawTextBlob", "105, 129", "these words there"],
  ["111", "drawTextBlob", "105, 159", ""],
  ["", "...", ""],
  ["216", "drawTextBlob", "105, 8579"],
];
/** The same list before the click: the card is closed, and what is below it stands 100 higher. */
const LIST0 = [["1", "drawPaint", ""], ["2", "drawRect", "0, 0 to 800, 80064"], ["3", "drawRect", "80.5, 40.5 to 719.5, 103.5"], ["4", "drawRect", "80.5, 120.5 to 719.5, 183.5"], ["5", "drawRect", "80.5, 200.5 to 719.5, 263.5"], ["", "...", ""], ["110", "drawTextBlob", "105, 79"], ["111", "drawTextBlob", "105, 159"], ["112", "drawTextBlob", "105, 239"], ["", "...", ""], ["216", "drawTextBlob", "105, 8559"]];
export function paintIn(ctx, p, { under = "", closed = false, plate = "216 LINES IN ALL · COLOURS LEFT OUT HERE" } = {}) {
  const cells = ([n, m, a, g]) => `<i>${n}</i><b>${m}</b><span>${a}</span>${g ? `<em>${g}</em>` : ""}`;
  return `<div class="none" id="${p}-none"><b>0</b><i>DOTS PAINTED</i></div>` + inside(`${p}-pt`, `${under}<div class="list" id="${p}-list">${(closed ? LIST0 : LIST).map((l, i) => `<div class="li" id="${p}-li${i}">${cells(l.slice(0, 3))}${l[3] !== undefined ? `<div class="lo" id="${p}-lo${i}" data-layout-allow-overlap>${cells(l)}</div>` : ""}</div>`).join("")}</div>`)
    + brass(`${p}-pt-br`, plate);
}

/** The far side: the picture itself. */
export function farIn(ctx, p, { img = "open.png", plate = "113,124 OF 1,920,000 DOTS CHANGED", extra = "" } = {}) {
  return inside(`${p}-fr`, `${img ? `<img id="${p}-pic" src="${ctx.capture(img)}" alt="">` : ""}${extra}`, "pic") + brass(`${p}-fr-br`, plate);
}
export const emptyIn = (p, k) => (k === "style" ? letters() : k === "layout" ? numbers() : "") + inside(`${p}-${k}-in`, "") + brass(`${p}-${k}-br`, "");

/** The list on its way through the hatch: a roll, 96 units wide, standing on the shelf at world x. */
export const roll = (id, x) => `<svg class="roll" id="${id}" style="left:${x}px;top:349px" viewBox="0 0 96 98"><path class="fl" d="M14 8H82A8 41 0 0 1 82 90H14A8 41 0 0 1 14 8Z"/><path d="M14 8H82A8 41 0 0 1 82 90H14M14 8A8 41 0 0 0 14 90A8 41 0 0 0 14 8"/><path class="d" d="M32 24H78M32 34H72M32 44H80M32 54H68M32 64H78M32 74H74"/><path class="b" d="M32 39H76M32 69H70"/></svg>`;

// ------------------------------------------------------------------ who may look at what (10, 11)
// Arcs under the floor, from the work that is used to the step that uses it. f: forward, as it is
// now. w: what Chrome once allowed, back from a later step (not finished, dashed) and round to the
// same step (its own old answer).
const FLOOR = 664;
const ARCS = { f12: [2060, 2740, 170], f23: [3240, 3990, 170], f13: [1960, 4110, 400], w22: [3150, 2900, 120], w21: [2620, 1700, 280, 1], w32: [3870, 3060, 250, 1], w31: [4330, 1560, 560, 1] };
export const arcs = (p, which = Object.keys(ARCS)) => which.map((k) => {
  const [a, b, d, dashed] = ARCS[k];
  const x0 = Math.min(a, b) - 30, w = Math.abs(a - b) + 60, h = d + 40, u = a - x0, v = b - x0;
  // a dash is 15 long and a gap 19 on every curve; the path counts 100 from end to end
  let len = 0;
  for (let i = 1, px = u, py = 4; i <= 60; i++) {
    const t = i / 60, q = 1 - t, x = (q ** 3 + 3 * q * q * t) * u + (3 * q * t * t + t ** 3) * v, y = q ** 3 * 4 + 3 * q * t * d * 1.33 + t ** 3 * 12;
    len += Math.hypot(x - px, y - py);
    [px, py] = [x, y];
  }
  const ds = dashed ? ` style="stroke-dasharray:${((1500 / len)).toFixed(3)} ${((1900 / len)).toFixed(3)}"` : "";
  return `<svg class="arc ${k[0]}${dashed ? " dash" : ""}" id="${p}-${k}" style="left:${x0}px;top:${FLOOR}px;width:${w}px;height:${h}px" viewBox="0 0 ${w} ${h}"><path class="cv"${ds} pathLength="100" d="M${u} 4C${u} ${r(d * 1.33)} ${v} ${r(d * 1.33)} ${v} 12"/><path class="hd" pathLength="100" d="M${v - 19} 44L${v} 10L${v + 19} 44"/></svg>`;
}).join("");

// ------------------------------------------------------------------ the look
/** scale: of the view the scene stands in, for the weight of the lines. */
export const shopCss = (sc, { scale = 1 } = {}) => {
  const [m, d, c] = scale < 0.35 ? [4.4, 2.6, 2] : scale < 0.8 ? [3.4, 1.8, 1.6] : [2.6, 1.3, 1.2];
  return `
${sc} .stage { position: absolute; inset: 0; overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent 46px, #000 112px, #000 1808px, transparent 1874px); mask-image: linear-gradient(90deg, transparent 46px, #000 112px, #000 1808px, transparent 1874px); }
${sc} .world { position: absolute; left: 0; top: 0; width: ${X.end}px; height: ${H}px; transform-origin: 0 0; --m: ${m}; --d: ${d}; --c: ${c}; }
${sc} .pl, ${sc} .rm, ${sc} .in, ${sc} .bg, ${sc} .veil, ${sc} .nm { position: absolute; }
${sc} .rm { top: 0; width: 1160px; height: ${H}px; }
${sc} .bg { background: var(--surface); }
${sc} .veil { background: var(--bg); }
${sc} .world .L-main { stroke-width: var(--m); }
${sc} .world .L-det { stroke-width: var(--d); }
${sc} .world .L-con { stroke-width: var(--c); }
${sc} .world .K { color: var(--ink); }
${sc} .world .K-ra, ${sc} .world .K-rb { color: var(--ink2); }
${sc} .world .solid { fill: var(--surface); }
${sc} .in { overflow: hidden; clip-path: inset(1.6px); }
${sc} .ltr span { position: absolute; width: ${DRAWERS.w}px; height: 34px; text-align: center; color: var(--ink); white-space: nowrap; }
${sc} .ltr .f0 { font: var(--display-w) 33px/34px var(--display); }
${sc} .ltr .f1 { font: italic var(--serif-w) 28px/32px var(--serif); }
${sc} .ltr .f2 { font: 400 25px/34px "JetBrains Mono", monospace; }
${sc} .pull { position: absolute; left: 190px; top: 358px; width: 78px; height: 86px; box-sizing: border-box; border: 3px solid var(--link); border-radius: 5px; background: var(--surface); box-shadow: 0 16px 26px -12px rgba(28,27,24,.5); font: 400 46px/68px Georgia, serif; color: var(--link); text-align: center; }
${sc} .pull u { position: absolute; left: 31px; bottom: 7px; width: 9px; height: 9px; border: 2px solid var(--link); border-radius: 50%; }
${sc} .rul span { position: absolute; left: ${RULER.x}px; width: 35px; text-align: right; font: 400 17px/18px "JetBrains Mono", monospace; letter-spacing: -0.5px; color: var(--ink); }
${sc} .nm i { position: absolute; left: 4px; top: 22px; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); white-space: nowrap; }
${sc} .nm b { position: absolute; left: 0; top: 46px; font: var(--display-w) 112px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .nm.bare b { top: 22px; font-size: 138px; }
${sc} .gls { position: absolute; left: 414px; top: 34px; font: italic var(--serif-w) 43px/1.15 var(--serif); color: var(--ink2); white-space: nowrap; }
${sc} .sm { position: absolute; left: 414px; width: 712px; font: 400 17px/1.45 "JetBrains Mono", monospace; letter-spacing: 0; color: var(--ink2); }
${sc} .brs { position: absolute; display: flex; align-items: center; justify-content: space-between; padding: 0 10px; box-sizing: border-box; border: 1.6px solid var(--ink); border-radius: 5px; background: var(--surface); font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--ink); white-space: nowrap; }
${sc} .brs u { width: 7px; height: 7px; border-radius: 50%; border: 1.4px solid var(--ink2); flex: none; }
${sc} .code { position: absolute; left: 26px; font: 400 21px/34px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); }
${sc} .code.st, ${sc} .code.pg { top: 16px; }
${sc} .cl { white-space: pre; height: 34px; }
${sc} .cl.m { color: var(--muted); }
${sc} .cl em { font-style: normal; color: var(--link); font-weight: 600; }
${sc} .hl { position: relative; }
${sc} .hl u { position: absolute; left: 0; right: 0; bottom: -3px; height: 3px; background: var(--link); transform-origin: 0 50%; }
${sc} .why { position: absolute; left: 26px; top: 157px; font: italic var(--serif-w) 29px/1.2 var(--serif); color: var(--link); white-space: nowrap; }
${sc} .hr { position: absolute; left: 26px; right: 26px; top: 206px; height: 1.5px; background: var(--line); }
${sc} .q { position: absolute; font: 700 20px/30px Georgia, serif; color: var(--ink); white-space: nowrap; }
${sc} .cd .q { left: 24px; top: 16px; }
${sc} .a { position: absolute; font: 400 20px/30px Georgia, serif; color: var(--link); white-space: nowrap; }
${sc} .hid { position: absolute; left: 26px; top: 262px; width: 640px; height: 30px; box-sizing: border-box; border: 1.6px dashed var(--muted); border-radius: 4px; font: 400 16px/27px "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--muted); padding-left: 12px; }
${sc} .run::after { content: ""; position: absolute; right: 0; top: 256px; width: 120px; height: 42px; background: linear-gradient(90deg, transparent, var(--surface)); }
${sc} .tag { position: absolute; display: flex; align-items: center; gap: 12px; height: 40px; padding: 0 16px; box-sizing: border-box; border: 2px solid var(--link); border-radius: 8px; color: var(--link); white-space: nowrap; }
${sc} .tag i { font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 2px; }
${sc} .tag b { font: 400 23px/1 Georgia, serif; }
${sc} .cd { position: absolute; border: 1.6px solid var(--ink2); background: var(--surface); box-sizing: border-box; }
${sc} .cd.one { border-bottom: 0; }
${sc} .edge { position: absolute; height: 1.6px; background: var(--ink2); }
${sc} .tint { position: absolute; background: color-mix(in oklab, var(--link) 10%, transparent); }
${sc} .below { position: absolute; left: 0; top: 0; }
${sc} .sl { position: absolute; right: 18px; top: 14px; display: flex; align-items: center; gap: 10px; font: 500 22px/34px "JetBrains Mono", monospace; color: var(--ink); }
${sc} .sl svg { width: 20px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.7; }
${sc} .two30 { position: absolute; left: 33px; top: 81px; width: 12px; height: 60px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
${sc} .two30 path, ${sc} .plus path { stroke-dasharray: 100 110; }
${sc} .plus { position: absolute; left: 556px; top: 78px; height: 100px; width: 110px; color: var(--link); }
${sc} .plus svg { position: absolute; left: 84px; top: 0; width: 20px; height: 100px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; }
${sc} .plus b { position: absolute; right: 34px; top: 60px; font: var(--display-w) 40px/1 var(--display); }
${sc} .sum { position: absolute; left: 54px; top: 190px; width: 268px; font: 400 18px/32px "JetBrains Mono", monospace; color: var(--ink2); }
${sc} .sum div { display: flex; gap: 14px; white-space: nowrap; }
${sc} .sum b { font-weight: 600; width: 34px; text-align: right; color: var(--ink); }
${sc} .sum .blue, ${sc} .sum .blue b { color: var(--link); }
${sc} .tall { position: absolute; left: 54px; top: 292px; width: 268px; border-top: 2px solid var(--ink); }
${sc} .tall b { display: block; margin-top: 6px; font: var(--display-w) 128px/1 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
${sc} .tall b.blue { color: var(--link); }
${sc} .tall i { position: absolute; left: 4px; top: 138px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
${sc} .list { position: absolute; left: 0; right: 0; top: 10px; font: 400 19px/32px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink2); }
${sc} .li { position: relative; height: 32px; white-space: pre; }
${sc} .li i, ${sc} .li b, ${sc} .li span, ${sc} .li em { position: absolute; top: 0; }
${sc} .li i { left: 16px; width: 40px; text-align: right; font-style: normal; color: var(--muted); }
${sc} .li b { left: 76px; font-weight: 400; color: var(--ink); }
${sc} .li span { left: 228px; }
${sc} .li em { right: 18px; font: italic var(--serif-w) 25px/31px var(--serif); color: var(--link); }
${sc} .lo { position: absolute; left: 0; right: 0; top: 0; height: 32px; border-radius: 5px; background: color-mix(in oklab, var(--link) 12%, var(--surface)); }
${sc} .lo i, ${sc} .lo b, ${sc} .lo span { color: var(--link); }
${sc} .none { position: absolute; left: 72px; top: 264px; width: 256px; text-align: center; color: var(--ink); }
${sc} .none b { display: block; font: var(--display-w) 92px/1 var(--display); }
${sc} .none i { display: block; margin-top: 6px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); }
${sc} .pic { background: #fff; }
${sc} .pic img { position: absolute; left: 0; top: 0; width: 692px; height: auto; display: block; transform-origin: 0 0; }
${sc} .roll { position: absolute; width: 96px; height: 98px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
${sc} .roll .fl { fill: var(--surface); stroke: none; }
${sc} .roll .d { stroke: var(--ink2); stroke-width: 1.3; }
${sc} .roll .b { stroke: var(--link); stroke-width: 2.6; }
${sc} .gla .K-pane, ${sc} .gla .K-shine { color: var(--ink2); }
${sc} .gla .K-shine { opacity: 0.5; }
${sc} .arc { position: absolute; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }
${sc} .arc path { stroke-dasharray: 100 110; }
${sc} .arc.w { stroke: var(--ink2); }
`;
};
