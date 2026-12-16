// The room that every scene is set in: the plates laid over each other in screen pixels, the five
// name tags, the tally of 500 marks, the column under the cabinet with the number and the small
// print, the commits' cards, the threads and the light. The places come from
// assets/plates/src/stage-geo.mjs and are the same in every frame, so that the eye can compare.
//
// A scene's motion is turned into text by the build, so it cannot import: `motion(fn, data)` puts
// the helpers (`kit`, below) in front of it and hands them over as H, and the data after them.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CX, FIVE, FLOOR, GRID, JOBS, LOW, SAYS, SIDE, TAG, TOP, mark } from "../../assets/plates/src/stage-geo.mjs";
import { ICON } from "../../assets/plates/src/stage.mjs";

export * from "../../assets/plates/src/stage-geo.mjs";

// ---------------------------------------------------------------- look
export const css = (sc) => `
${sc} .st { position: absolute; inset: 0; }
${sc} .st .K .m { color: var(--ink); }
${sc} .st .K .d { color: var(--ink2); opacity: 0.8; }
${sc} .st .K .a { color: var(--link); }
${sc} .st .K .t { color: var(--ink); }
${sc} .st .f { fill: var(--surface); }
${sc} .st .a .lit { fill: var(--link); }
${sc} .st .ink { fill: var(--ink); stroke: none; }
${sc} .st .glass { fill: var(--ink); }
${sc} .st text[data-name] { opacity: 0; }
${sc} .plate-cabinet [class*="K-d-"] { opacity: 0; }
${sc} .glow { position: absolute; width: 420px; height: 420px; border-radius: 50%; background: radial-gradient(circle, color-mix(in oklab, var(--ink) 30%, transparent) 0, color-mix(in oklab, var(--ink) 11%, transparent) 24%, transparent 66%); }
${sc} .cone { position: absolute; width: 270px; height: 200px; clip-path: polygon(46% 0, 54% 0, 100% 100%, 0 100%); background: linear-gradient(to bottom, color-mix(in oklab, var(--ink) 17%, transparent), color-mix(in oklab, var(--ink) 5%, transparent)); }
${sc} .ov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke-linecap: round; stroke-linejoin: round; pointer-events: none; }
${sc} .ov path, ${sc} .ov line, ${sc} .ov circle, ${sc} .ov rect, ${sc} .ov ellipse { stroke: var(--link); stroke-width: 2.8; stroke-dasharray: 100 110; }
${sc} .ov .thin { stroke: var(--ink2); stroke-width: 1.5; }
${sc} .ov .inkl { stroke: var(--ink); stroke-width: 2.3; }
${sc} .ov .con { stroke: var(--con); stroke-width: 1.4; }
${sc} .ov .thread { stroke: var(--link); stroke-width: 2.2; }
${sc} .tag { position: absolute; top: ${TAG.y}px; width: ${TAG.w}px; height: ${TAG.h}px; display: flex; align-items: center; justify-content: center; gap: 11px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 5px; background: var(--surface); color: var(--ink); font: 600 23px/1 "JetBrains Mono", monospace; white-space: nowrap; }
${sc} .tag.hot { background: var(--link); border-color: var(--link); color: var(--surface); }
${sc} .ic { display: block; flex: none; fill: none; stroke: currentColor; stroke-linecap: round; stroke-linejoin: round; overflow: visible; }
${sc} .card { position: absolute; display: flex; align-items: center; justify-content: center; gap: 10px; box-sizing: border-box; height: 42px; border: 2px solid var(--ink); border-radius: 5px; background: var(--surface); color: var(--ink); font: 500 21px/1 "JetBrains Mono", monospace; white-space: nowrap; }
${sc} .star { display: inline-block; border-radius: 7px; padding: 0 0.24em; margin: 0 -0.04em; background: var(--link); color: var(--surface); }
${sc} .card.star { display: flex; padding: 0; margin: 0; border-color: var(--link); }
${sc} .cid { position: absolute; top: 548px; width: 108px; height: 36px; padding: 0; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 5px; background: var(--surface); color: var(--ink); text-align: center; font: 500 21px/32px "JetBrains Mono", monospace; white-space: nowrap; }
${sc} .cid.hot { background: var(--link); border-color: var(--link); color: var(--surface); }
${sc} .mono { font-family: "JetBrains Mono", monospace; font-variant-ligatures: none; }
${sc} .abs { position: absolute; white-space: pre; }
${sc} .num { position: absolute; left: ${SIDE.x}px; top: ${LOW.y + 4}px; display: flex; align-items: flex-end; gap: 16px; white-space: nowrap; }
${sc} .num b { font: var(--display-w) 138px/104px var(--display); letter-spacing: -0.01em; color: var(--link); font-variant-numeric: tabular-nums; }
${sc} .num.ok b { color: var(--ink); }
${sc} .num.sm span { font-size: 18px; line-height: 26px; letter-spacing: 0.5px; }
${sc} .num span { font: 500 21px/28px "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink); padding-bottom: 1px; }
${sc} .key { position: absolute; left: ${SIDE.x}px; width: 344px; display: flex; align-items: center; gap: 12px; height: 28px; font: 500 18px/28px "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
${sc} .key b { margin-left: auto; font-weight: 600; color: var(--ink); }
${sc} .key svg { width: 18px; height: 18px; flex: none; overflow: visible; }
${sc} .note { position: absolute; font: 500 17px/25px "JetBrains Mono", monospace; letter-spacing: 0.3px; color: var(--ink2); white-space: nowrap; }
${sc} .note::before { content: ""; position: absolute; left: -16px; top: 4px; bottom: 4px; width: 3px; border-radius: 2px; background: var(--link); }
${sc} .grid .x { fill: var(--link); stroke: none; }
${sc} .grid .o { fill: var(--ink); stroke: none; }
${sc} .grid .n { fill: none; stroke: var(--muted); stroke-width: 1.6; stroke-dasharray: none; }
${sc} .grid .w { fill: var(--con); stroke: none; }
${sc} .lh { position: absolute; left: ${SIDE.x}px; top: 670px; font: 600 17px/26px "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); white-space: nowrap; }
${sc} .row { position: absolute; left: ${SIDE.x}px; width: 344px; height: 29px; color: var(--ink); font: 500 20px/29px "JetBrains Mono", monospace; white-space: nowrap; }
${sc} .row > * { position: absolute; top: 0; }
${sc} .row > .ic { left: 0; top: 4px; }
${sc} .row .nm { left: 33px; }
${sc} .row .sha { left: 148px; }
${sc} .row .sha.hot { left: 142px; top: 1px; height: 27px; line-height: 27px; padding: 0 6px; border-radius: 4px; background: var(--link); color: var(--surface); }
${sc} .lk { fill: none; stroke: var(--link); stroke-width: 2.3; stroke-linecap: round; stroke-linejoin: round; overflow: visible; }
${sc} .lk rect { fill: var(--link); }
`;
/** Which drawers are lit from a scene's first frame: commits by name. */
export const lit = (sc, ids) => ids.map((id) => `${sc} .plate-cabinet .K-d-${id.slice(0, 2)}`).join(", ") + " { opacity: 1; }";
/** Which name is on the long table's sign from a scene's first frame. */
export const says = (sc, name) => `${sc} .st text[data-name="${name}"] { opacity: 1; }`;

// ---------------------------------------------------------------- markup
/** Plates over each other, back to front, each in a layer of its own with the id <sc>-<plate>. */
export const stage = (ctx, sc, ...ids) => ids.map((id) => `<div class="st" id="${sc}-${id}">${ctx.plate(id)}</div>`).join("");
export const icon = (name, size = 24, w = 4.4) => `<svg class="ic" viewBox="0 0 64 64" width="${size}" height="${size}" stroke-width="${w}">${ICON[name].map((d) => `<path pathLength="100" d="${d}"/>`).join("")}</svg>`;
/** The five jobs' name tags, always in the same place. */
export const tags = (sc) => JOBS.map((j, i) => `<div class="tag" id="${sc}-t-${j}" style="left:${CX[i] - TAG.w / 2}px">${icon(j, 25)}<span>${j}</span></div>`).join("");
/** The tag of the job that is spoken about, in the accent, over the plain one: <sc>-h-<job>. */
export const hot = (sc, j) => `<div class="tag hot" id="${sc}-h-${j}" data-layout-allow-overlap style="left:${CX[JOBS.indexOf(j)] - TAG.w / 2}px">${icon(j, 25)}<span data-layout-allow-overlap>${j}</span></div>`;
/** Own marks in screen pixels, over or under the plates. */
export const over = (items, id = "", cls = "") => `<svg class="ov ${cls}"${id ? ` id="${id}"` : ""} viewBox="0 0 1920 1080">${items.join("")}</svg>`;
export const stroke = (d, id = "", cls = "") => `<path pathLength="100"${id ? ` id="${id}"` : ""} class="${cls}" d="${d}"/>`;
export const floor = (sc) => over([stroke(`M96,${FLOOR}H1824`, `${sc}-floor`, "inkl")]);
/** A commit's card: the job's icon and the commit's name. (x, y) is its middle. */
export const card = (id, x, y, job, name, { w = 168, star = name === "cebfc21" } = {}) =>
  `<div class="card${star ? " star" : ""}" id="${id}" style="left:${x - w / 2}px;top:${y - 21}px;width:${w}px">${icon(job, 24)}<span>${name}</span></div>`;
/** Each desk's commit, on a small card under its table: <sc>-c-<job>. */
export const ids = (sc) => JOBS.map((j, i) => `<div class="cid${FIVE[j] === "cebfc21" ? " hot" : ""}" id="${sc}-c-${j}" style="left:${CX[i] - 54}px">${FIVE[j]}</div>`).join("");
/** Git's answers to the five commits, letter by letter: the first large, the others under it in
 *  two columns. ids: the commits' names. on: the branch each of them says it is on. Their ids:
 *  <sc>-a-<job>; the branch's name has a line under it (.line) for k.strike. */
export const answers = (ctx, sc, ids, on) => JOBS.map((j, i) => {
  const id = ids[j], at = i ? ` style="left:${i % 2 ? 122 : 762}px;top:${i < 3 ? 776 : 824}px"` : "";
  return `<div class="ans ${i ? "small" : "big"}" id="${sc}-a-${j}"${at}><u>[</u><em>${on(j)}<b class="line"></b></em> <span class="${id === "cebfc21" ? "star" : "id"}">${id}</span><u>]</u> ${ctx.esc(SAYS[j])}</div>`;
}).join("");
export const answersCss = (sc) => `
${sc} .ans { position: absolute; white-space: pre; font-family: "JetBrains Mono", monospace; font-variant-ligatures: none; font-weight: 400; color: var(--ink); }
${sc} .ans u { text-decoration: none; color: var(--muted); }
${sc} .ans em { position: relative; font-style: normal; font-weight: 600; color: var(--link); }
${sc} .ans .id { font-weight: 500; }
${sc} .ans.big { left: 120px; top: 684px; font-size: 54px; line-height: 70px; }
${sc} .ans.small { font-size: 25px; line-height: 34px; }
${sc} .ans .line { position: absolute; left: 0; right: 0; bottom: 1px; height: 3px; background: var(--link); transform-origin: 0 50%; }
${sc} .ans.big .line { bottom: 4px; height: 5px; }`;
/** The list under the cabinet: what all five share. rows: [id, icon, name, cells]; the ids are
 *  <sc>-b-<id>, and .row > * takes its place from its class. */
export const list = (sc, head, rows) => `<div class="lh" id="${sc}-lh">${head}</div>` + rows.map(([id, ic, name, cells = ""], i) => `<div class="row" id="${sc}-b-${id}" style="top:${700 + i * 29}px">${ic}<span class="nm">${name}</span>${cells}</div>`).join("");
/** A padlock: its shackle (.sh) is up in the drawing's own place, so that H.locks can shut it. */
export const lock = (x = 270) => `<svg class="lk" style="left:${x}px;top:1px" width="22" height="26" viewBox="0 0 22 26"><path class="sh" d="M6,13V8a5,5 0 0 1 10,0V13"/><rect x="3" y="12" width="16" height="11.5" rx="2"/></svg>`;
/** The light of the five bulbs; it lies behind the agents. */
export const light = (sc) => JOBS.map((j, i) => `<div class="lamp" id="${sc}-l-${j}" data-layout-ignore><div class="glow" style="left:${CX[i] - 210}px;top:${TAG.y + TAG.h + 33 - 210}px"></div><div class="cone" style="left:${CX[i] - 135}px;top:${TAG.y + TAG.h + 42}px"></div></div>`).join("");
/** A thread from each desk down to the floor and along it to the one cabinet: <sc>-<key>-<job>. */
export const threads = (sc, from = TOP.front + TOP.slab, key = "w", id = "threads") => over(JOBS.map((j, i) => { const y = FLOOR - 14 - i * 9, x = CX[i]; return stroke(`M${x},${from}V${y - 12}Q${x},${y} ${x + 12},${y}H1449`, `${sc}-${key}-${j}`, `thread ${key}`); }), `${sc}-${id}`);

// ---- the tally
const here = path.dirname(fileURLToPath(import.meta.url));
const LAB = fs.readFileSync(path.resolve(here, "../../lab/out.txt"), "utf8").split("\n");
/** The marks the lab printed, as { job: "xxxo..." }: after the line that starts with `head`, the
 *  five rows under the line that starts with `under`. Never typed in here. */
export function tally(head, under) {
  const a = LAB.findIndex((l) => l.startsWith(head)), b = LAB.findIndex((l, i) => i > a && l.trim().startsWith(under));
  if (a < 0 || b < 0) throw new Error(`no tally "${head}" / "${under}" in lab/out.txt`);
  return Object.fromEntries(JOBS.map((j, n) => {
    const [name, marks] = LAB[b + 1 + n].trim().split(/\s+/);
    if (name !== j || marks.length !== 100) throw new Error(`tally: ${name}`);
    return [j, marks];
  }));
}
export const COMMITS = "each job's commit";
export const CARELESS = "one folder: an agent starts its branch, then commits its own file  (";
export const CAREFUL = "one folder: an agent starts its branch, then commits its own file, and looks at the branch again";
export const DESKS = "five desks: an agent starts its branch, then commits its own file  (";
export const PILE = "=== 6a. the pile";
/** How many marks of a tally are one of `set`; the scenes print these, so a number on screen is
 *  always the number of marks under it. */
export const count = (t, set) => Object.values(t).join("").split("").filter((c) => set.includes(c)).length;
/** The same number after 0, 1, 2 ... 100 rounds, for H.runs. */
export const running = (t, set) => Array.from({ length: 101 }, (_, n) => count(Object.fromEntries(JOBS.map((j) => [j, t[j].slice(0, n)])), set));
/** x: a filled disc in the accent. o and +: a small dot of ink. -: an empty ring. w: waiting. */
export const markSvg = (c, x, y) => c === "x" ? `<circle class="x" cx="${x}" cy="${y}" r="${GRID.r}"/>` : c === "-" ? `<circle class="n" cx="${x}" cy="${y}" r="5.2"/>` : c === "w" ? `<circle class="w" cx="${x}" cy="${y}" r="1.9"/>` : `<circle class="o" cx="${x}" cy="${y}" r="3.8"/>`;
/** The tally as drawn: a group for each round, with that round's five marks. */
export const grid = (id, t) => over(Array.from({ length: 100 }, (_, n) => `<g class="rd">${JOBS.map((j, i) => markSvg(t[j][n], ...mark(i, n))).join("")}</g>`), id, "grid");
/** The 500 places, waiting. */
export const places = (id) => over([`<g>${JOBS.map((_, i) => Array.from({ length: 100 }, (_, n) => markSvg("w", ...mark(i, n))).join("")).join("")}</g>`], id, "grid");
/** The key under the number: rows of [mark, what it means, how many]. Their ids: <sc>-r0, r1, ... */
export const key = (sc, rows, y = 790) => rows.map(([c, text, n], i) => `<div class="key" id="${sc}-r${i}" style="top:${y + i * 28}px"><svg viewBox="0 0 18 18" class="grid">${markSvg(c, 9, 9)}</svg><span>${text}</span><b>${n}</b></div>`).join("");
/** The number under the cabinet, with two short lines beside it. */
export const num = (id, n, lines, cls = "") => `<div class="num ${cls}" id="${id}"><b id="${id}-n" data-layout-allow-overlap>${n}</b><span>${lines.join("<br>")}</span></div>`;
/** Small print: under the number unless a place is given. */
export const note = (id, lines, { x = SIDE.x + 18, y = 800 } = {}) => `<div class="note" id="${id}" style="left:${x}px;top:${y}px">${lines.join("<br>")}</div>`;

// ---------------------------------------------------------------- motion
/** Runs in the page, in front of each scene's own motion (so it is self-contained). */
function kit(tl, S, T, k, seg, el) {
  const SH = "path,line,circle,ellipse,rect,polyline,polygon";
  const $ = (s) => (typeof s === "string" ? el.querySelector(s) : s);
  const $$ = (s) => (typeof s === "string" ? [...el.querySelectorAll(s)] : Array.isArray(s) ? s : [s]);
  const H = { $, $$, end: S + T };
  H.w = (x, n) => k.word(seg, x, n);
  H.voEnd = seg.vo ? seg.voStart + seg.vo.duration : S + T;
  /** Opacity 0 to 1; and 1 to 0 for something that is already there. */
  H.show = (s, at, dur = 0.35, o = {}) => tl.fromTo($$(s), { opacity: 0 }, { opacity: o.to ?? 1, duration: dur, ease: "none", stagger: o.stagger ?? 0, immediateRender: o.first ?? true }, at);
  H.hide = (s, at, dur = 0.35, o = {}) => tl.fromTo($$(s), { opacity: o.from ?? 1 }, { opacity: o.to ?? 0, duration: dur, ease: "none", stagger: o.stagger ?? 0, immediateRender: false }, at);
  /** A job's tag turns to the accent: the plain one goes, the other comes (see `hot`). */
  H.hot = (j, at) => { H.show(`#s${seg.id}-h-${j}`, at, 0.12); H.hide(`#s${seg.id}-t-${j}`, at + 0.12, 0.05); };
  H.rise = (s, at, o = {}) => k.rise($$(s), at, { y: 16, dur: 0.5, ...o });
  /** A filled part: its group fades in while its strokes are drawn. */
  H.draw = (s, at, dur = 0.8, o = {}) => {
    for (const g of $$(s)) {
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.16, ease: "none" }, at);
      const sh = (g.matches(SH) ? [g] : [...g.querySelectorAll(SH)]).filter((e) => !e.classList.contains("ink"));
      k.draw(sh, at, o.each ?? dur * 0.6, o.spread ?? dur * 0.6, o.ease);
      // the filling comes after the line, so that no white shape stands there before it is drawn
      const fl = (g.matches(".f") ? [g] : [...g.querySelectorAll(".f")]);
      if (fl.length) tl.fromTo(fl, { fillOpacity: 0 }, { fillOpacity: 1, duration: dur * 0.45, ease: "power1.in" }, at + dur * 0.45);
      const tx = [...g.querySelectorAll("text:not([data-name]), .lit")];
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, at + dur * 0.7);
    }
  };
  /** Strokes only, for marks of our own. */
  H.line = (s, at, dur = 0.6, spread = 0, ease) => k.draw($$(s), at, dur, spread, ease);
  /** Any tween, with the start state kept back unless it is the first one on that property. */
  H.to = (s, at, dur, from, to, o = {}) => tl.fromTo($$(s), from, { ...to, duration: dur, ease: o.ease ?? "power2.inOut", stagger: o.stagger ?? 0, immediateRender: o.first ?? false }, at);
  /** The sign turns around its pole: face i is up from times[i] on (face 0 is up already). */
  H.turn = (board, faces, times, flip = 0.28) => {
    const F = faces.map((f) => $$(f));
    times.forEach((t, i) => {
      if (i === 0) return;
      tl.fromTo($$(board), { scaleX: 1 }, { scaleX: 0.04, duration: flip / 2, ease: "power2.in", transformOrigin: "50% 50%", immediateRender: false }, t);
      tl.fromTo($$(board), { scaleX: 0.04 }, { scaleX: 1, duration: flip / 2, ease: "power2.out", transformOrigin: "50% 50%", immediateRender: false }, t + flip / 2);
      tl.fromTo(F[i - 1], { opacity: 1 }, { opacity: 0, duration: 0.01, ease: "none", immediateRender: false }, t + flip / 2 - 0.01);
      tl.fromTo(F[i], { opacity: 0 }, { opacity: 1, duration: 0.01, ease: "none", immediateRender: false }, t + flip / 2 - 0.01); // the names are hidden by the style
    });
  };
  /** The tally comes in round by round. */
  H.rounds = (s, at, dur) => tl.fromTo($$(`${s} .rd`), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none", stagger: dur / 100 }, at);
  /** Padlocks come in open, one after the other, and click shut. */
  H.locks = (s, at, gap = 0.1) => $$(s).forEach((l, i) => {
    tl.fromTo(l, { opacity: 0, y: -5 }, { opacity: 1, y: 0, duration: 0.2, ease: "power2.out" }, at + i * gap);
    tl.fromTo(l.querySelector(".sh"), { y: -5 }, { y: 0, duration: 0.14, ease: "power3.in" }, at + 0.24 + i * gap);
  });
  /** A number that runs along with the rounds: list holds its value after each of them. */
  H.runs = (s, at, dur, list) => {
    const n = $(s), o = { v: 0 }, put = () => (n.textContent = list[Math.round(o.v)]);
    put();
    tl.fromTo(o, { v: 0 }, { v: list.length - 1, duration: dur, ease: "none", onUpdate: put }, at);
  };
  /** An agent's eyes move by (x, y). from: where they were. */
  H.look = (s, at, from, to, dur = 0.28) => tl.fromTo($$(s), { x: from[0], y: from[1] }, { x: to[0], y: to[1], duration: dur, ease: "power2.inOut", immediateRender: false }, at);
  return H;
}
export const motion = (fn, data = {}) => ({
  toString: () => `(tl, S, T, k, seg, el) => (${fn.toString()})(tl, S, T, k, seg, el, (${kit.toString()})(tl, S, T, k, seg, el), ${JSON.stringify(data)})`,
});
