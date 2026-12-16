// 02 · One divided by seven. The wheels plate (FIG. 1): the digits of 1/7, 1/17 and 1/19, one to
// a tooth (lab steps 1 and 2). The wheels turn in mesh, so all three run at the same pace: the
// small one is back at its start after six teeth, the others after sixteen and eighteen.
import { WHEELS } from "../../assets/plates/src/wheels-geo.mjs";
import { typeCss } from "./_type.mjs";
import { PL } from "./_map.mjs";

const at = (w, dy = 0) => [PL.x + w.x * PL.s, PL.y + (w.y + dy) * PL.s];
const ptr = (w) => { const [x, y] = at(w, -w.r - 34); return `M${x - 13} ${y - 22}H${x + 13}L${x} ${y}Z`; };
export default {
  id: "02",
  css: `${typeCss("#s02")}
#s02 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s02 .plate-svg .K { color: var(--ink); }
#s02 .plate-svg .K-w6, #s02 .plate-svg .K-w6d { color: var(--link); }
#s02 .plate-svg .K-hub { color: var(--link); }
#s02 .ptr { fill: var(--ink); stroke: none; }
#s02 .q { left: 120px; top: 222px; font-size: 118px; transform-origin: 0 0; }
#s02 .run { left: 120px; top: 356px; font-size: 66px; letter-spacing: 1px; }
#s02 .run span.g0 { color: var(--link); }
#s02 .run span.g1, #s02 .run span.g2 { color: var(--muted); }
#s02 .why { left: 120px; top: 478px; }
#s02 .hub { position: absolute; width: 300px; text-align: center; transform: translate(-50%, -50%); }
#s02 .hub b { display: block; font: var(--display-w) 78px/1 var(--display); color: var(--ink); }
#s02 .hub i { display: block; margin-top: 18px; font: 500 20px/1.4 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); }
#s02 .more { left: 120px; top: 690px; font-size: 46px; line-height: 1.16; }
#s02 .src { left: 120px; top: 822px; }
`,
  html(ctx) {
    const [x16, y16] = at(WHEELS.w16), [x18, y18] = at(WHEELS.w18);
    const run = [0, 1, 2].map((g) => [..."142857"].map((c, i) => `<span class="d g${g}" data-i="${g * 6 + i}">${c}</span>`).join("")).join(" ");
    return `${ctx.fig(1, "LOCAL RUN · EACH TOOTH CARRIES ONE DIGIT")}
<div class="pw" id="s02-pw">${ctx.plate("wheels")}</div>
<svg class="ov" viewBox="0 0 1920 1080"><path class="ptr" id="s02-p6" d="${ptr(WHEELS.w6)}"/><path class="ptr" id="s02-p16" d="${ptr(WHEELS.w16)}"/><path class="ptr" id="s02-p18" d="${ptr(WHEELS.w18)}"/><path class="acc" pathLength="100" id="s02-br" d="M168 428V438H315V428"/></svg>
<div class="dis q" id="s02-q">1 ÷ <span class="ac">7</span></div>
<div class="dis run" id="s02-run"><span id="s02-zero">0.</span>${run}<span id="s02-dots"> ...</span></div>
<div class="it why" id="s02-why">Dividing by 7 can leave 1, 2, 3, 4, 5 or 6.<br>Six choices, so six digits at most.</div>
<div class="hub" id="s02-h16" style="left:${x16}px;top:${y16}px"><b>1 ÷ 17</b><i>16 DIGITS,<br>THEN AGAIN</i></div>
<div class="hub" id="s02-h18" style="left:${x18}px;top:${y18}px"><b>1 ÷ 19</b><i>18 DIGITS,<br>THEN AGAIN</i></div>
<div class="dis more" id="s02-more"><span>7, 17, 19, 23, 29,</span><br><span>47, 59, 61, 97 ...</span></div>
<div class="lab sm src" id="s02-src">BELOW TEN MILLION:<br>248,881 OF 664,579 PRIMES</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg");
    const C = { w6: [429.75, 657.47, 60, 1], w16: [791.68, 525.74, 22.5, -1], w18: [1385, 478, 20, 1] };
    // s: teeth that have passed. The 1 of the small wheel stands under its pointer at s = 0.
    const s0 = -0.9, t1 = w("six") + 0.25, s1 = 5.6, s2 = s1 + (S + T - t1) / 0.44, base = -70 / 60;
    for (const [key, [cx, cy, deg, dir]] of Object.entries(C)) {
      const els = [svg.querySelector(".K-" + key), svg.querySelector(".K-" + key + "d")];
      const R = (s) => ({ rotation: dir * deg * (s + base), svgOrigin: `${cx} ${cy}` });
      tl.fromTo(els, R(s0), { ...R(s1), duration: t1 - S, ease: "none" }, S);
      tl.fromTo(els, R(s1), { ...R(s2), duration: S + T - t1, ease: "none", immediateRender: false }, t1);
    }
    const when = (i) => (i <= s1 ? S + ((i - s0) / (s1 - s0)) * (t1 - S) : t1 + (i - s1) * 0.44);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    tl.fromTo($("#s02-q"), { x: 651, y: 176, scale: 2.12 }, { x: 0, y: 0, scale: 1, duration: 0.55, ease: "power3.inOut" }, S); // from where frame 01 left it
    k.fade($("#s02-zero"), S + 0.1, 0.2);
    $$(".run .d").forEach((d, i) => k.fade(d, when(i) - 0.05, 0.12));
    k.fade($("#s02-dots"), when(18), 0.3);
    // the small wheel first; the other two wait as outlines
    k.draw(Array.from(svg.querySelectorAll(".L-con circle")), S, 0.8, 0.3);
    k.draw(Array.from(svg.querySelectorAll(".K-w6 path, .K-w6 circle, .K-hub circle, .K-w6s path")), S + 0.02, 0.55, 0.3);
    tl.fromTo(svg.querySelectorAll(".K-w6d text"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: 0.03 }, S + 0.15);
    tl.fromTo($("#s02-p6"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.2);
    k.draw([$("#s02-br")], w("six") - 0.1, 0.4, 0);
    for (const [key, word, n] of [["w16", "Seventeen", 16], ["w18", "nineteen", 18]]) {
      const at = w(word);
      const body = Array.from(svg.querySelectorAll([" path", " circle", "s path"].map((x) => ".K-" + key + x).join(", ")));
      k.draw(body, S + 0.08 + (n - 16) * 0.1, 1.1, 0.6);
      tl.fromTo([svg.querySelector(".K-" + key), svg.querySelector(".K-" + key + "s")], { opacity: 0.26 }, { opacity: 1, duration: 0.5, ease: "none" }, at - 0.15);
      tl.fromTo(svg.querySelectorAll(".K-" + key + "d text"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.04 }, at - 0.1);
      tl.fromTo($(`#s02-p${n}`), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, at + 0.1);
      tl.fromTo($(`#s02-h${n}`), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, at);
    }
    k.rise($("#s02-why"), w("longest") - 0.1, { y: 14, dur: 0.5 });
    k.rise($$("#s02-more span"), w("Do") - 0.1, { y: 14, dur: 0.5, stagger: 0.35 });
    tl.fromTo($("#s02-src"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, w("primes") - 0.2);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("six"), vol: 0.16 }, { name: "pencil", at: ctx.seg.start + 0.1, vol: 0.12 }, { name: "tick", at: ctx.word("Seventeen"), vol: 0.14 }, { name: "tick", at: ctx.word("nineteen"), vol: 0.14 }];
  },
};
