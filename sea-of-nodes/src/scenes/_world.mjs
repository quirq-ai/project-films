// What the scenes share: the stage the plates stand on, the barrels (a step of the program is
// the same barrel on the wharf, in the sea and on the landing), the thin line ("needs"), the
// thick chain ("must wait"), and the motion helpers.

import { barrel, between, boat, buoy, chain, chocks, lap, needs, pl, place, road, standing, thread, tie, waves, BERTH, DIAL, HY, LAND, NAME, R, SHEET, STAGE, WHARF } from "../../assets/plates/src/parts.mjs";
export { barrel, between, boat, buoy, chain, chocks, lap, needs, pl, place, road, standing, thread, tie, waves, BERTH, DIAL, HY, LAND, NAME, R, SHEET, STAGE, WHARF };

export const stage = `left:${STAGE.x}px;top:${STAGE.y}px;width:${1600 * STAGE.s}px;height:${1000 * STAGE.s}px`;

/** The look of all of it, scoped to one scene. Blue belongs to the multiply alone. */
export const worldCss = (sc) => `
${sc} .stage { position: absolute; ${stage}; }
${sc} .plate-svg .K, ${sc} .plate-svg .L-acc, ${sc} .plate-svg .L-lbl { color: var(--ink); }
${sc} .plate-svg .tim { fill: var(--bg); }
${sc} .plate-svg .gr { opacity: .55; }
${sc} .plate-sea .L-det { color: var(--ink); opacity: .34; }
${sc} .ly { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-linecap: round; stroke-linejoin: round; }
${sc} .ly path, ${sc} .ly rect, ${sc} .ly circle, ${sc} .ly line { stroke-dasharray: 100 110; }
${sc} .ly .cs { stroke: var(--bg); }
${sc} .ly .lo { fill: var(--bg); }
${sc} .ly .ri { stroke: var(--bg); }
${sc} .ly .ri, ${sc} .ly .ro, ${sc} .ly .rd .cs { stroke-linecap: butt; }
${sc} .ly .hd2 { fill: var(--bg); }
${sc} .plate-wide .bd { fill: var(--bg); }
${sc} .plate-wide .K-thin { color: var(--ink2); }
${sc} .b { position: absolute; width: 0; height: 0; }
${sc} .b svg { position: absolute; left: 0; top: 0; width: 1px; height: 1px; overflow: visible; fill: none; stroke: var(--ink); stroke-linecap: round; stroke-linejoin: round; }
${sc} .bd { fill: var(--bg); }
${sc} .bar-mul { stroke: var(--link); }
${sc} .bar-mul .bd { fill: color-mix(in oklab, var(--link) 13%, var(--bg)); }
${sc} .bo { opacity: .45; }
${sc} .tk { opacity: .75; }
${sc} .sy { stroke-linecap: butt; }
${sc} .hide { fill: var(--bg); stroke: none; fill-opacity: .86; }
${sc} .dsh { stroke-dasharray: 7 8; }
${sc} .let { font-family: var(--display); fill: var(--ink); stroke: none; }
${sc} .nm { position: absolute; font: var(--display-w) 38px/1 var(--display); color: var(--ink); white-space: nowrap; text-shadow: 0 0 10px var(--bg), 0 0 10px var(--bg), 0 0 5px var(--bg), 0 0 3px var(--bg); }
${sc} .b-mul .nm { color: var(--link); }
${sc} .hd { position: absolute; left: 120px; top: 206px; font: var(--display-w) 58px/1.08 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .hd em { font-style: normal; color: var(--link); }
${sc} .nt { position: absolute; font: italic var(--serif-w) 32px/1.22 var(--serif); color: var(--ink); white-space: nowrap; text-shadow: 0 0 12px var(--bg), 0 0 12px var(--bg), 0 0 6px var(--bg); }
${sc} .sm { position: absolute; font: 500 18px/1.6 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--ink2); white-space: nowrap; }
${sc} .bn { position: absolute; height: ${WHARF.board.h}px; width: ${WHARF.board.w}px; top: ${WHARF.board.y}px; }
${sc} .bn b { position: absolute; left: 22px; top: 14px; width: 44px; text-align: center; font: var(--display-w) 62px/56px var(--display); color: var(--ink); }
${sc} .bn i { position: absolute; left: 82px; top: 11px; font: normal var(--display-w) 36px/34px var(--display); color: var(--ink); white-space: nowrap; }
${sc} .bn code { position: absolute; left: 83px; top: 53px; font: 500 18px/22px "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; font-variant-ligatures: none; }
${sc} .bn-mul b, ${sc} .bn-mul i { color: var(--link); }
`;

const NM = { below: (r) => `left:0;top:${r + 10}px;transform:translateX(-50%)`, right: (r) => `left:${r + 20}px;top:-19px`, left: (r) => `right:${r + 20}px;top:-19px`, above: (r) => `left:0;top:${-r - 50}px;transform:translateX(-50%)` };
/** A barrel as an element of its own, its middle at (x, y). side: where its name goes, or none. */
export const cask = (id, kind, x, y, { r = R, water = false, chock = false, side = "", cls = "", name = NAME[kind] } = {}) =>
  `<div class="b b-${kind === "ret0" ? "ret" : kind} ${cls}" id="${id}" style="left:${x}px;top:${y}px"><div class="bob"><svg>${pl(barrel(kind, r) + (chock ? chocks(r) : "") + (water ? lap(r) : ""))}</svg></div>${side ? `<span class="nm" id="${id}-n" style="${NM[side](r)}">${name}</span>` : ""}</div>`;
/** x or y, what the program is given: a small buoy. */
export const float = (id, letter, x, y, r = 34) => `<div class="b" id="${id}" style="left:${x}px;top:${y}px"><div class="bob"><svg>${pl(buoy(letter, r) + lap(r))}</svg></div></div>`;
/** An SVG layer over the whole frame. */
export const layer = (inner, id = "", cls = "") => `<svg class="ly ${cls}"${id ? ` id="${id}"` : ""} viewBox="0 0 1920 1080">${pl(inner)}</svg>`;

/** The five steps as typed, and what each is in the code. */
export const TYPED = [["mul", "t = x * y"], ["test", "x > 0"], ["add", "t + 1"], ["ret", "return t + 1"], ["ret0", "return 0"]];
/** The writing on the wharf's boards. */
export const boards = (p) => TYPED.map(([k, code], i) => `<div class="bn bn-${k}" id="${p}-bn${i + 1}" style="left:${WHARF.at[i] - WHARF.board.w / 2}px"><b id="${p}-no${i + 1}">${i + 1}</b><i>${NAME[k]}</i><code>${code.replace(">", "&gt;")}</code></div>`).join("");
/** The five barrels on the wharf. */
export const row = (p, o = {}) => TYPED.map(([k], i) => cask(`${p}-${k}`, k, WHARF.at[i], WHARF.cy, { r: WHARF.r, chock: true, ...o })).join("");

/** Where everything floats, from 07 to 09. V8 keeps no places; these are for the eye. */
export const SEA = { x: [640, 390, 34], y: [1060, 390, 34], test: [380, 522, R], mul: [850, 574, R], add: [1216, 588, R], ret: [1545, 690, R], ret0: [470, 768, R] };
/** The thin lines of the four lines: who needs whom. */
export const THREADS = [["t1", "add", "mul", -9], ["t2", "mul", "x", 0], ["t3", "mul", "y", 0], ["t4", "test", "x", -14], ["t5", "ret", "add", 8]];
export const threads = (p, P = SEA) => THREADS.map(([id, a, b, bow]) => thread(`${p}-${id}`, P[a], P[b], bow)).join("");
/** The thick ones: what must wait for the test. */
export const chains = (p) => chain(`${p}-k1`, between(SEA.test, SEA.ret, { c1: [600, 850], c2: [1180, 880], gap: 6 })) + chain(`${p}-k2`, between(SEA.test, SEA.ret0, { gap: 5 }));
/** All of them afloat, with their names. */
export const afloat = (p, o = {}) => float(`${p}-x`, "x", ...SEA.x) + float(`${p}-y`, "y", ...SEA.y) + [["test", "left"], ["mul", "below"], ["add", "below"], ["ret", "below"], ["ret0", "left"]].map(([k, side]) => cask(`${p}-${k}`, k, SEA[k][0], SEA[k][1], { water: true, side, ...o })).join("");

/** Where each step stands once the order is written, and its number on its way. */
export const SHORE = { test: [LAND.stem.at[0], standing(LAND.stem.top), R], mul: [LAND.yes.at[0], standing(LAND.yes.top), R], add: [LAND.yes.at[1], standing(LAND.yes.top), R], ret: [LAND.yes.at[2], standing(LAND.yes.top), R], ret0: [LAND.no.at[0], standing(LAND.no.top), R] };
/** The boards under the landing's places: the number is there first, the name when it lands. */
export const signs = (p) => [["test", 1, LAND.stem.top], ["mul", 2, LAND.yes.top], ["add", 3, LAND.yes.top], ["ret", 4, LAND.yes.top], ["ret0", 2, LAND.no.top]].map(([k, no, top]) => `<div class="sg sg-${k}" style="left:${SHORE[k][0] - LAND.board.w / 2}px;top:${top + LAND.board.drop}px"><b id="${p}-g-${k}">${no}</b><i id="${p}-s-${k}">${NAME[k]}</i></div>`).join("");
export const landCss = (sc) => `
${sc} .sg { position: absolute; width: ${LAND.board.w}px; height: ${LAND.board.h}px; }
${sc} .sg b { position: absolute; left: 14px; top: 2px; width: 34px; text-align: center; font: var(--display-w) 42px/44px var(--display); color: var(--ink); }
${sc} .sg i { position: absolute; left: 64px; top: 2px; font: normal var(--display-w) 33px/44px var(--display); color: var(--ink); white-space: nowrap; }
${sc} .sg-mul b, ${sc} .sg-mul i { color: var(--link); }
${sc} .way { position: absolute; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink); text-shadow: 0 0 10px var(--bg), 0 0 10px var(--bg), 0 0 5px var(--bg); }
`;
export const ways = (p) => `<div class="way" id="${p}-wy" style="left:640px;top:566px">yes</div><div class="way" id="${p}-wn" style="left:650px;top:764px">no</div>`;

// ------------------------------------------------------------------ motion
/** The helpers a scene's motion gets as its last argument. */
const helpers = (tl, S, T, k, seg, el, tie) => {
  const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
  const w = (x, n) => k.word(seg, x, n);
  return {
    $, $$, w, tie,
    /** Re-tie a thin line to new places (from an onUpdate). */
    retie(id, from, to, bow) {
      const [d, hd] = tie(from, to, bow), q = $$(`${id} path`);
      q[0].setAttribute("d", d); q[1].setAttribute("d", d); q[2].setAttribute("d", hd);
    },
    end: seg.vo ? seg.voStart + seg.vo.duration : S + T,
    /** A thin line draws from the step to what it needs; its small arrow lands last. */
    thread(id, at, dur = 0.6) {
      const q = $$(`${id} path`);
      k.draw([q[0]], at, dur, 0, "power2.inOut");
      k.draw([q[1]], at, dur, 0, "power2.inOut");
      k.draw([q[2]], at + dur * 0.82, 0.22, 0, "power2.out");
    },
    /** A chain runs out link by link. */
    links(id, at, dur = 0.8) {
      const q = $$(`${id} .lk`);
      tl.fromTo($(`${id} .cs`), { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at);
      tl.fromTo(q, { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none", stagger: dur / q.length }, at);
    },
    /** Barrels ride the water: a slow rise and fall, each in its own time. */
    bob(ids, amp = 5) {
      ids.forEach((id, i) => {
        const half = 1.5 + ((i * 37) % 10) / 14, n = Math.max(1, Math.ceil(T / half));
        tl.fromTo($(`${id} .bob`), { y: i % 2 ? -amp : amp * 0.6 }, { y: i % 2 ? amp * 0.6 : -amp, duration: half, ease: "sine.inOut", repeat: n, yoyo: true }, S);
      });
    },
    /** The sea's rows slide past each other, slowly. */
    drift(scope = ".plate-sea .L-det path", amp = 12) {
      $$(scope).forEach((e, i) => tl.fromTo(e, { x: (i % 2 ? 1 : -1) * amp }, { x: (i % 2 ? -1 : 1) * amp, duration: T, ease: "none" }, S));
    },
    /** Make something stand out for a moment, in place. */
    nudge(els, at, s = 1.1, dur = 0.7) {
      tl.fromTo(els, { scale: 1 }, { scale: s, duration: dur * 0.35, ease: "power2.out", immediateRender: false, force3D: false }, at);
      tl.fromTo(els, { scale: s }, { scale: 1, duration: dur * 0.65, ease: "power2.inOut", immediateRender: false, force3D: false }, at + dur * 0.35);
    },
    /** A road runs on, then its head. */
    way(id, at, dur = 0.8) {
      const q = $$(`${id} path`);
      for (const e of q.slice(0, 3)) k.draw([e], at, dur, 0, "power2.inOut");
      tl.fromTo(q[3], { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, at + dur * 0.9);
    },
    /** The strip behind a line of code grows from its left edge. */
    strip(id, at, dur = 0.45) {
      tl.fromTo($(id), { scaleX: 0 }, { scaleX: 1, duration: dur, ease: "power2.inOut" }, at);
    },
    /** A ribbon runs from the typed line to V8's: to the right, or (back) to the left. */
    ribbon(id, at, dur = 0.6, back = false) {
      tl.fromTo($(id), { clipPath: back ? "inset(-2% 0% -2% 100%)" : "inset(-2% 100% -2% 0%)" }, { clipPath: "inset(-2% 0% -2% 0%)", duration: dur, ease: "power2.inOut" }, at);
    },
    /** From one opacity to another, without touching the state before. */
    to(els, at, from, to, dur = 0.4) {
      tl.fromTo(els, { opacity: from }, { opacity: to, duration: dur, ease: "none", immediateRender: false }, at);
    },
  };
};
/** motion: act((tl, S, T, k, seg, el, h) => { ... }). The engine turns motion into text that
 *  runs alone, so the helpers travel with it as text. */
export const act = (fn) => ({ toString: () => `(tl, S, T, k, seg, el) => (${fn})(tl, S, T, k, seg, el, (${helpers})(tl, S, T, k, seg, el, ${tie}))` });
