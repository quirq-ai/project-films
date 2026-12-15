// 14 · Fifty-five pages for one line. The piles of frame 06 again, now with every letter that the
// one-line edit took, to scale, in the same order. Aider's single letter; then the longest, whose
// letter lands three times. Two columns have no clean total and stay empty. Numbers: FACTS.md, 14.
import { NEW, TEN, pages } from "./_ten.mjs";
import { L, ONE, box, inkCss } from "./_mount.mjs";
import { PILES as G, colX } from "../../assets/plates/src/piles-geo.mjs";

const T7 = 7; // pixels a page, as in assets/plates/src/totals.mjs
const top = (p) => G.base - p * T7 - G.dy;

export default {
  id: "14",
  css: `${inkCss("#s14")}
#s14 .plate-svg .K-z0 path, #s14 .plate-svg .face { fill: var(--surface); stroke: none; }
#s14 .plate-svg [class*="K-s"], #s14 .plate-svg [class*="K-d"] { color: var(--link); }
#s14 .plate-svg [class*="K-f"], #s14 .plate-svg [class*="K-c"] { color: var(--ink2); }
#s14 .c { position: absolute; width: 155px; text-align: center; white-space: nowrap; }
#s14 .nm { top: 690px; font: 600 20px/1 Inter, sans-serif; color: var(--ink); }
#s14 .vr { top: 719px; font: 400 16px/1 "JetBrains Mono", monospace; color: var(--muted); }
#s14 .by { top: 754px; font: 500 21px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s14 .pg { top: 790px; font: var(--display-w) 46px/1 var(--display); color: var(--ink); }
#s14 .nc { top: 588px; font: 400 17px/24px "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: pre; }
#s14 .row { position: absolute; left: 120px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
#s14 .tick { position: absolute; width: 60px; left: 140px; text-align: right; font: 400 17px/1 "JetBrains Mono", monospace; color: var(--muted); }
#s14 .ln { position: absolute; left: 120px; top: 212px; height: 46px; display: flex; align-items: center; padding: 0 16px; font: 500 21px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; white-space: pre; border-radius: 7px; background: var(--ink); color: var(--bg); }
#s14 .one { position: absolute; width: 155px; left: ${colX(0) - 77.5}px; text-align: center; font: var(--display-w) 100px/1 var(--display); color: var(--link); }
#s14 .big { position: absolute; left: 1086px; top: 200px; font: var(--display-w) 210px/1 var(--display); color: var(--link); letter-spacing: -0.01em; }
#s14 .of { position: absolute; left: 1282px; top: 232px; font: var(--display-w) 54px/60px var(--display); color: var(--ink); white-space: pre; }
#s14 .pay { position: absolute; left: 1284px; top: 388px; font: italic var(--serif-w) 34px/1.2 var(--serif); color: var(--link); white-space: nowrap; }
#s14 .ringed { stroke: var(--link); stroke-width: 3; }
`,
  html(ctx) {
    const cols = TEN.map((h, i) => {
      const x = (colX(i) - 77.5).toFixed(1);
      return `<div class="c nm" id="s14-n${i}" style="left:${x}px">${h.name}</div><div class="c vr" id="s14-v${i}" style="left:${x}px">${h.ver}</div>` + (h.total
        ? `<div class="c by" id="s14-b${i}" style="left:${x}px">${(h.total / 1000).toFixed(1)}</div><div class="c pg" id="s14-g${i}" style="left:${x}px">${Math.round(pages(h.total))}</div>`
        : `<div class="c nc" id="s14-x${i}" style="left:${x}px">no clean
total</div>`);
    }).join("");
    const ticks = [10, 20, 30, 40, 50].map((n) => `<div class="tick" style="top:${G.base - n * T7 - 9}px">${n}</div>`).join("");
    const cx = colX(3), y1 = top(54.6);
    const b0 = G.base - 18.1 * T7, b1 = G.base - 54.6 * T7; // the two repeats
    return `${ctx.fig(10, "MEASURED FOR THE ARTICLE · ALL LETTERS FOR THE EDIT, EDITING ALLOWED · 15 DEC 2026")}
<div class="plate" id="s14-p" style="${box(ONE)}">${ctx.plate("totals")}</div>
<div class="ln" id="s14-ln">${ctx.esc(NEW)}</div>
<div id="s14-ticks"><div class="row" style="top:${G.base - 55 * T7 + 3}px">PAGES</div>${ticks}</div>
<div class="row" id="s14-r1" style="top:757px">KB IN ALL</div><div class="row" id="s14-r2" style="top:808px">PAGES</div>
${cols}
<svg class="ink" viewBox="0 0 1920 1080"><path ${L} class="a" id="s14-up" d="M${cx + 84} ${y1 + 4}H1058M1058 ${y1 - 8}V${y1 + 16}"/>
<path ${L} class="a" id="s14-rp" d="M${cx - 66} ${b0}H${cx - 78}V${b1}H${cx - 66}"/>
<rect ${L} class="ringed" id="s14-o0" x="${colX(0) - 42}" y="786" width="84" height="54" rx="27"/><rect ${L} class="ringed" id="s14-o3" x="${cx - 42}" y="786" width="84" height="54" rx="27"/></svg>
<div class="one" id="s14-one" style="top:${(top(1.2) - 108).toFixed(0)}px">1</div>
<div class="big" id="s14-big">55</div><div class="of" id="s14-of">pages, to change
one line</div>
<div class="pay" id="s14-pay">you pay for what the model reads</div>
<div class="small" id="s14-sm1" style="left:1286px;top:436px;white-space:pre">REPEATS OFTEN COST ABOUT A TENTH, WHEN
THE TEXT MATCHES EXACTLY. NOT FREE.</div>
<div class="small" id="s14-sm2" style="left:120px;top:852px">THIS TEST'S NUMBER, NOT A RULE: ANOTHER MODEL'S NAME CHANGES THE LETTER. TWO OF THE TEN HAVE NO CLEAN TOTAL.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const svg = $("#s14-p .plate-svg");
    const grp = (key) => svg.querySelector(".K-" + key);
    const part = (key) => Array.from(svg.querySelectorAll(".K-" + key + " path, .K-" + key + " line, .K-" + key + " ellipse"));
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    k.draw(Array.from(svg.querySelectorAll(".L-con line")), S + 0.05, 0.5, 0.4);
    k.fade($("#s14-ticks"), S + 0.3, 0.5);
    k.rise($$(".nm"), S + 0.1, { y: 10, dur: 0.35, stagger: 0.04 });
    k.fade($$(".vr"), S + 0.4, 0.4);
    // add up the pages: seven piles grow at one speed, the longest waits for its three letters
    const t0 = w("add") - 0.1, rate = 0.04;
    const size = { 1: 50.6, 2: 24.5, 4: 47.3, 5: 18.3, 6: 2.4, 8: 6.3 };
    const pile = (i, at, dur) => {
      tl.fromTo(grp("z" + i), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, at + dur - 0.1);
      k.draw(part("p" + i), at, 0.3, Math.max(0.05, dur - 0.3), "power1.out");
      k.draw(part("t" + i), at + dur - 0.05, 0.3, 0.15, "power1.out");
      k.draw(part("s" + i), at + dur + 0.1, 0.3, 0);
      k.draw(part("f" + i), at + dur + 0.15, 0.3, 0.1);
    };
    for (const i of [1, 2, 4, 5, 6, 8]) {
      const d = 0.3 + size[i] * rate;
      pile(i, t0, d);
      k.fade($("#s14-b" + i), t0 + d, 0.3);
      k.fade($("#s14-g" + i), t0 + d, 0.3);
    }
    k.fade([$("#s14-r1"), $("#s14-r2")], t0 + 0.2, 0.4);
    k.fade([$("#s14-x7"), $("#s14-x9")], w("pages") + 0.2, 0.5);
    // to change that one line
    tl.fromTo($("#s14-ln"), { opacity: 0, clipPath: "inset(0 100% 0 0)" }, { opacity: 1, clipPath: "inset(0 0% 0 0)", duration: 0.5, ease: "power3.out" }, w("change") - 0.1);
    // the lightest: one page, once
    const li = w("lightest") - 0.15;
    pile(0, li, 0.35);
    k.fade([$("#s14-b0"), $("#s14-g0")], li + 0.3, 0.3);
    tl.fromTo($("#s14-one"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, w("one", 1) - 0.1);
    k.draw([$("#s14-o0")], w("once") - 0.1, 0.4, 0);
    // the longest: the same letter, three times
    [w("heaviest") + 0.1, w("three") - 0.1, w("times") + 0.15].forEach((t, j) => {
      const all = ["y", "a", "b", "c", "d"].map((c) => grp(c + j));
      tl.fromTo(all, { opacity: 0, y: -46 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.in" }, t - 0.2);
    });
    for (const c of ["a", "b", "c", "d"]) for (const j of [0, 1, 2]) tl.fromTo(part(c + j), { strokeDashoffset: 0 }, { strokeDashoffset: 0, duration: 0.1 }, S);
    const all = w("fifty-five") - 0.1;
    k.draw([$("#s14-up")], all - 0.35, 0.5, 0.1);
    tl.fromTo($("#s14-big"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, all);
    k.rise($("#s14-of"), w("in") - 0.1, { y: 16, dur: 0.5 });
    k.fade([$("#s14-b3"), $("#s14-g3")], all, 0.3);
    k.draw([$("#s14-o3")], all + 0.2, 0.4, 0);
    k.counter(all, "LONGEST · PAGES SENT", 55, 0.9);
    // you pay for what it reads, and the repeats are cheaper
    k.rise($("#s14-pay"), w("pay") - 0.1, { y: 14, dur: 0.5 });
    k.draw([$("#s14-rp")], w("repeats") - 0.1, 0.5, 0);
    k.fade($("#s14-sm1"), w("cheaper") - 0.2, 0.5);
    k.fade($("#s14-sm2"), w("all") + 0.2, 0.6);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("add"), vol: 0.16 },
      { name: "page", at: ctx.word("lightest"), vol: 0.18 },
      { name: "tick", at: ctx.word("once"), vol: 0.18 },
      { name: "page", at: ctx.word("heaviest") + 0.2, vol: 0.24 },
      { name: "page", at: ctx.word("three"), vol: 0.24 },
      { name: "page", at: ctx.word("times") + 0.25, vol: 0.24 },
      { name: "seal", at: ctx.word("fifty-five"), vol: 0.24 },
    ];
  },
};
