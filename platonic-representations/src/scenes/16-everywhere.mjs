// 16 · Violins everywhere. Left, a small crowd: one violin, so the guitar is as near as anything
// gets, for both models (it is on both lists in 07). Right, a huge crowd: an example. The model
// that sees takes the violin in the same pose, whatever is written under it; the model that reads
// takes the one with the same words, however it stands.

import { draw, icon, iconCss, smallCss, thingCss } from "./_parts.mjs";

// the small crowd: 4 by 3
const A = { x: 120, y: 282, w: 148, h: 186, px: 158, py: 197 };
const SMALL = [["violin", "violin"], ["lipstick", "lipstick"], ["microphone", "microphone"], ["plug", "electric plug"], ["pushpin", "pushpin"], ["boot", "womans boots"], ["horn", "postal horn"], ["guitar", "guitar"], ["keyboard", "musical keyboard"], ["shoe", "mans shoe"], ["necktie", "necktie"], ["skiboot", "ski and ski boot"]];
// the huge one: 5 by 3 of violins; 0 is the one we ask about, 8 has its pose, 11 its words
const B = { x: 862, y: 282, w: 180, h: 186, px: 189.5, py: 197 };
const HUGE = [
  { t: "violin", r: 35, bow: 1, c: "a violin<br>and its bow" }, { t: "back", r: 0, c: "the back,<br>in maple" }, { t: "kase", r: 78, c: "ready for<br>the road" }, { t: "violin", r: -14, c: "for sale,<br>hardly played" }, { t: "side", r: 12, c: "seen from<br>the side" },
  { t: "violin", r: 90, c: "left on<br>the sofa" }, { t: "back", r: -48, c: "after<br>the repair" }, { t: "violin", r: 0, c: "in a shop<br>window" }, { t: "violin", r: 35, bow: 1, c: "found in<br>the attic" }, { t: "kase", r: 0, c: "safe in<br>its case" },
  { t: "side", r: 84, c: "flat on<br>the table" }, { t: "violin", r: -62, bow: 1, c: "a violin<br>and its bow" }, { t: "back", r: 90, c: "face<br>down" }, { t: "violin", r: 62, c: "first day<br>of lessons" }, { t: "violin", r: 180, c: "hung up<br>to dry" },
];
const mid = (P, i, n) => [P.x + (i % n) * P.px + P.w / 2, P.y + Math.floor(i / n) * P.py + P.h / 2];
/** Out of the bottom of a tile, along the gap under its row, and into the top of another. */
const gutter = (x0, y0, x1, y1) => `M${x0} ${y0}Q${x0} ${(y0 + y1) / 2} ${x0 + 6} ${(y0 + y1) / 2}H${x1 - 6}Q${x1} ${(y0 + y1) / 2} ${x1} ${y1}`;
/** Out of the left side, down the margin, along the gap between rows two and three. */
const margin = (P, y0, x1, y1) => { const x = P.x - 9, y = P.y + 2 * P.py - (P.py - P.h) / 2; return `M${P.x} ${y0}Q${x} ${y0} ${x} ${y0 + 10}V${y - 8}Q${x} ${y} ${x + 8} ${y}H${x1 - 6}Q${x1} ${y} ${x1} ${y1}`; };
const two = (s) => { const w = s.split(" "); return w.length < 2 ? s : `${w.slice(0, Math.ceil(w.length / 2)).join(" ")}<br>${w.slice(Math.ceil(w.length / 2)).join(" ")}`; };
const pic = ({ t, r, bow }) => {
  const a = (r * Math.PI) / 180;
  // the three with a bow sit lower and smaller: two of them will carry a tag
  const y = bow ? 72 : 61;
  return draw(t, { x: 90 - (bow ? 9 * Math.cos(a) : 0), y: y - (bow ? 9 * Math.sin(a) : 0), fit: bow ? 88 : t === "side" ? 104 : 106, rot: r, sw: 1.9 }) + (bow ? draw("bow", { x: 90 + 24 * Math.cos(a), y: y + 24 * Math.sin(a), fit: 80, rot: r, sw: 1.9 }) : "");
};

export default {
  id: "16",
  css: `${thingCss("#s16")}${iconCss("#s16")}${smallCss("#s16")}
#s16 .h1 { position: absolute; top: 212px; font: var(--display-w) 50px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s16 .h1 i { font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink2); padding-left: 16px; }
#s16 .t { position: absolute; box-sizing: border-box; border: 2px solid var(--con); border-radius: 8px; background: color-mix(in oklab, var(--surface) 70%, var(--bg)); overflow: hidden; }
#s16 .t svg { position: absolute; left: 0; top: 0; overflow: visible; }
#s16 .t p { position: absolute; left: 0; right: 0; text-align: center; }
#s16 .sm p { top: 126px; height: 50px; display: grid; place-content: center; font: var(--display-w) 25px/0.96 var(--display); color: var(--ink); }
#s16 .hg p { top: 124px; height: 54px; display: grid; place-content: center; font: italic var(--serif-w) 24px/1.06 var(--serif); color: var(--ink); }
#s16 .t.me { border: 3.5px solid var(--link); background: var(--surface); }
#s16 .over { position: absolute; inset: 0; overflow: visible; fill: none; }
#s16 .wire { stroke: var(--link); stroke-width: 3.6; stroke-dasharray: 100 110; }
#s16 .ring { position: absolute; border: 4px solid var(--link); border-radius: 8px; box-sizing: border-box; }
#s16 .tag { position: absolute; display: flex; align-items: center; gap: 9px; height: 34px; padding: 0 13px 0 9px; border-radius: 17px; background: var(--link); color: var(--surface); font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: .5px; white-space: nowrap; }
#s16 .tag .ico { stroke: var(--surface); stroke-width: 3.6; }`,
  html(ctx) {
    const [v0, v1] = mid(A, 0, 4), [g0, g1] = mid(A, 7, 4), [q0, q1] = mid(B, 0, 5), [e0, e1] = mid(B, 8, 5), [r0, r1] = mid(B, 11, 5);
    const tile = (P, i, n, cls, id, inner) => `<div class="t ${cls}" id="${id}" style="left:${P.x + (i % n) * P.px}px;top:${P.y + Math.floor(i / n) * P.py}px;width:${P.w}px;height:${P.h}px">${inner}</div>`;
    const ring = (P, i, n, id) => `<div class="ring" id="${id}" style="left:${P.x + (i % n) * P.px}px;top:${P.y + Math.floor(i / n) * P.py}px;width:${P.w}px;height:${P.h}px"></div>`;
    return `${ctx.fig(11, "WHY THE MATCH FADES · EXAMPLE")}
<div class="h1" id="s16-h1" style="left:120px">A small crowd<i>one violin</i></div>
${SMALL.map(([d, n], i) => tile(A, i, 4, i ? "sm" : "sm me", `s16-a${i}`, `<svg width="144" height="182">${draw(d, { x: 72, y: d === "guitar" ? 77 : 66, fit: d === "guitar" ? 104 : 98, sw: 2 })}</svg><p>${two(n)}</p>`)).join("")}
<div class="h1" id="s16-h2" style="left:${B.x}px">A huge crowd<i>violins everywhere</i></div>
${HUGE.map((h, i) => tile(B, i, 5, i ? "hg" : "hg me", `s16-b${i}`, `<svg width="176" height="182">${pic(h)}</svg><p>${h.c}</p>`)).join("")}
<svg class="over" viewBox="0 0 1920 1080">
  ${/* the wires keep to the gutters between the tiles */ ""}
  <path class="wire" id="s16-w1" pathLength="100" d="${gutter(v0 + 56, v1 + 93, g0 - 40, g1 - 93)}"/>
  <path class="wire" id="s16-w2" pathLength="100" d="${margin(A, v1 + 20, g0, g1 + 93)}"/>
  <path class="wire" id="s16-w3" pathLength="100" d="${gutter(q0 + 70, q1 + 93, e0 - 40, e1 - 93)}"/>
  <path class="wire" id="s16-w4" pathLength="100" d="${margin(B, q1 + 20, r0 - 40, r1 - 93)}"/>
</svg>
${ring(A, 7, 4, "s16-ra")}${ring(B, 8, 5, "s16-re")}${ring(B, 11, 5, "s16-rr")}
<div class="tag" id="s16-ta" style="left:${g0 - 62}px;top:${g1 - 101}px">${icon("sees", 26)}${icon("reads", 24)}<span>BOTH</span></div>
<div class="tag" id="s16-te" style="left:${e0 - 70}px;top:${e1 - 101}px">${icon("sees", 26)}<span>SAME POSE</span></div>
<div class="tag" id="s16-tr" style="left:${r0 - 76}px;top:${r1 - 101}px">${icon("reads", 24)}<span>SAME WORDS</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    k.rise($("#s16-h1"), S + 0.15, { y: 12, dur: 0.5 });
    // the small crowd, and where the huge one will stand
    $$(".sm").forEach((t, i) => {
      tl.fromTo(t, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, S + 0.05 + i * 0.04);
      k.draw([...t.querySelectorAll("path")], S + 0.15 + i * 0.04, 0.5, 0.35);
    });
    tl.fromTo($$(".hg"), { opacity: 0 }, { opacity: 0.45, duration: 0.5, ease: "none", stagger: 0.02 }, S + 0.4);
    tl.fromTo($$(".hg svg, .hg p"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    // one violin, so both settle for the guitar
    tl.fromTo($("#s16-a0"), { scale: 1 }, { scale: 1.06, duration: 0.25, ease: "power2.out", immediateRender: false }, w("one") - 0.05);
    tl.fromTo($("#s16-a0"), { scale: 1.06 }, { scale: 1, duration: 0.4, ease: "power2.inOut", immediateRender: false }, w("one") + 0.35);
    tl.fromTo($$(".sm:not(#s16-a0):not(#s16-a7)"), { opacity: 1 }, { opacity: 0.3, duration: 0.5, ease: "none", immediateRender: false }, w("both") - 0.15);
    k.draw($$("#s16-w1, #s16-w2"), w("both"), 0.8, 0.12, "power2.inOut");
    tl.fromTo($("#s16-ra"), { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out" }, w("guitar") - 0.1);
    k.pop($("#s16-ta"), w("guitar"), { from: 0.6 });
    // violins everywhere
    k.rise($("#s16-h2"), w("huge") - 0.15, { y: 12, dur: 0.5 });
    tl.fromTo($$(".hg"), { opacity: 0.45 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.045, immediateRender: false }, w("has", 1) - 0.1);
    $$(".hg").forEach((t, i) => {
      const at = w("has", 1) - 0.05 + i * 0.05;
      tl.fromTo([t.querySelector("svg"), t.querySelector("p")], { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", immediateRender: false }, at);
      k.draw([...t.querySelectorAll("path")], at, 0.4, 0.2);
    });
    // each picks its own: the same pose, or the same words
    const rest = $$(".hg").filter((t) => !["s16-b0", "s16-b8", "s16-b11"].includes(t.id));
    tl.fromTo(rest, { opacity: 1 }, { opacity: 0.32, duration: 0.5, ease: "none", immediateRender: false }, w("picks") - 0.1);
    k.draw([$("#s16-w3")], w("its") - 0.1, 0.6, 0, "power2.inOut");
    tl.fromTo($("#s16-re"), { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out" }, w("same") - 0.1);
    k.pop($("#s16-te"), w("same") - 0.05, { from: 0.6 });
    k.draw([$("#s16-w4")], w("or") - 0.1, 0.6, 0, "power2.inOut");
    tl.fromTo($("#s16-rr"), { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out" }, w("same", 1) - 0.1);
    k.pop($("#s16-tr"), w("same", 1) - 0.05, { from: 0.6 });
  },
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("guitar"), vol: 0.18 },
      { name: "keys", at: ctx.word("everywhere") - 0.6, vol: 0.12 },
      { name: "tick", at: ctx.word("pose"), vol: 0.2 },
      { name: "tick", at: ctx.word("words"), vol: 0.2 },
    ];
  },
};
