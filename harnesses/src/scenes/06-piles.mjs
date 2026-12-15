// 06 · One page, or eighteen. The first letter of each of the ten, as a pile of pages to scale, in
// alphabetical order. The same letter lies on top of every pile: its one blue line is your
// sentence, and the rest is directions. Numbers: FACTS.md, frame 06.
import { TEN, num } from "./_ten.mjs";
import { L, ONE, box, inkCss } from "./_mount.mjs";
import { PILES as G, colX } from "../../assets/plates/src/piles-geo.mjs";

const yTop = (i) => G.base - (TEN[i].first / 3000) * G.t - G.dy;

export default {
  id: "06",
  css: `${inkCss("#s06")}
#s06 .plate-svg .face { fill: var(--surface); stroke: none; }
#s06 .plate-svg .K-f0, #s06 .plate-svg [class*="K-f"] { color: var(--ink2); }
#s06 .plate-svg [class*="K-s"] { color: var(--link); }
#s06 .c { position: absolute; width: 155px; text-align: center; white-space: nowrap; }
#s06 .nm { top: 690px; font: 600 20px/1 Inter, sans-serif; color: var(--ink); }
#s06 .vr { top: 719px; font: 400 16px/1 "JetBrains Mono", monospace; color: var(--muted); }
#s06 .by { top: 754px; font: 500 21px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s06 .tn { top: 790px; font: var(--display-w) 46px/1 var(--display); color: var(--ink); }
#s06 .row { position: absolute; left: 120px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
#s06 .tick { position: absolute; width: 60px; left: 144px; text-align: right; font: 400 17px/1 "JetBrains Mono", monospace; color: var(--muted); }
#s06 .big { position: absolute; width: 240px; text-align: center; font: var(--display-w) 118px/1 var(--display); color: var(--link); white-space: nowrap; }
#s06 .note { position: absolute; left: 1130px; top: 236px; font: var(--display-w) 50px/58px var(--display); color: var(--ink); white-space: pre; }
#s06 .key { stroke: var(--link); stroke-width: 7; }
#s06 .ringed { stroke: var(--link); stroke-width: 3; }
`,
  html(ctx) {
    const cols = TEN.map((h, i) => {
      const x = (colX(i) - 77.5).toFixed(1);
      return `<div class="c nm" id="s06-n${i}" style="left:${x}px">${h.name}</div><div class="c vr" id="s06-v${i}" style="left:${x}px">${h.ver}</div><div class="c by" id="s06-b${i}" style="left:${x}px">${num(h.first)}</div><div class="c tn" id="s06-t${i}" style="left:${x}px">${h.tools}</div>`;
    }).join("");
    const ticks = [5, 10, 15].map((n) => `<div class="tick" id="s06-k${n}" style="top:${(G.base - n * G.t - 9).toFixed(0)}px">${n}</div>`).join("");
    return `${ctx.fig(4, "MEASURED FOR THE ARTICLE · THE FIRST LETTER OF EACH, TO SCALE · 15 DEC 2026")}
<div class="plate" id="s06-p" style="${box(ONE)}">${ctx.plate("piles")}</div>
<div class="row" id="s06-r0" style="top:${G.base - 18 * G.t - 62}px;line-height:24px;white-space:pre">PAGES, OF
3,000 BYTES</div>${ticks}
<div class="row" id="s06-r1" style="top:757px">BYTES</div><div class="row" id="s06-r2" style="top:808px">TOOLS</div>
${cols}
<div class="big" id="s06-one" style="left:${colX(6) - 120}px;top:${(yTop(6) - 124).toFixed(0)}px">1</div>
<div class="big" id="s06-max" style="left:${colX(3) - 120}px;top:${(yTop(3) - 116).toFixed(0)}px">18</div>
<svg class="ink" viewBox="0 0 1920 1080"><path ${L} class="key" id="s06-key" d="M1132 252H1196"/><rect ${L} class="ringed" id="s06-g3" x="${colX(3) - 42}" y="786" width="84" height="54" rx="27"/><rect ${L} class="ringed" id="s06-g0" x="${colX(0) - 42}" y="786" width="84" height="54" rx="27"/></svg>
<div class="note" id="s06-a1" style="left:1216px;top:221px">is your sentence</div>
<div class="note" id="s06-a2" style="top:281px">The rest is directions</div>
<div class="small" id="s06-sm1" style="left:1132px;top:360px;white-space:pre">SIZES ARE FROM THE SAME TEST WITH ANOTHER
SENTENCE: "Read README.md and summarize it."
ANOTHER MODEL'S NAME CHANGES THEM TOO.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const svg = $("#s06-p .plate-svg");
    const part = (key) => Array.from(svg.querySelectorAll(".K-" + key + " path, .K-" + key + " line, .K-" + key + " ellipse"));
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    k.draw(Array.from(svg.querySelectorAll(".L-con line")), S + 0.05, 0.6, 0.5);
    k.rise($$(".nm"), S + 0.15, { y: 10, dur: 0.4, stagger: 0.05 });
    k.fade($$(".vr"), S + 0.55, 0.5);
    k.fade([$("#s06-r0"), $("#s06-k5"), $("#s06-k10"), $("#s06-k15")], S + 0.5, 0.5);
    // ten piles at the same speed: a shorter letter is simply finished sooner
    const t0 = w("harness") - 0.35, rate = 0.125;
    const size = [3623, 50134, 41721, 54213, 40957, 17917, 3362, 20739, 5914, 21711].map((b) => b / 3000);
    size.forEach((p, i) => {
      const dur = 0.35 + p * rate;
      tl.fromTo(svg.querySelector(".K-z" + i), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, t0 + dur - 0.15);
      k.draw(part("p" + i), t0, 0.35, p * rate, "power1.out");
      k.draw(part("t" + i), t0 + dur - 0.1, 0.35, 0.15, "power1.out");
      k.draw(part("s" + i), t0 + dur + 0.1, 0.3, 0);
      k.draw(part("f" + i), t0 + dur + 0.15, 0.3, 0.1);
      k.fade($("#s06-b" + i), t0 + dur, 0.3);
    });
    k.fade($("#s06-r1"), t0 + 0.4, 0.4);
    // the two ends
    tl.fromTo($("#s06-one"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, w("one") - 0.1);
    tl.fromTo($("#s06-max"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, w("eighteen") - 0.1);
    k.counter(w("eighteen") - 0.1, "LONGEST · PAGES SENT", 18, 0.9);
    // what the letter is made of
    k.fade($("#s06-sm1"), w("way") - 0.2, 0.6);
    k.draw([$("#s06-key")], w("most") - 0.15, 0.4, 0);
    k.rise($("#s06-a1"), w("most"), { y: 14, dur: 0.5 });
    k.rise($("#s06-a2"), w("directions") - 0.15, { y: 14, dur: 0.5 });
    // tools
    k.fade($("#s06-r2"), w("one", 1) - 0.2, 0.4);
    k.rise($$(".tn"), w("one", 1) - 0.2, { y: 10, dur: 0.4, stagger: 0.05 });
    k.draw([$("#s06-g3")], w("twenty-seven") - 0.1, 0.45, 0);
    k.draw([$("#s06-g0")], w("none") - 0.1, 0.45, 0);
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("harness") - 0.2, vol: 0.2 },
      { name: "keys", at: ctx.word("writes"), vol: 0.16 },
      { name: "tick", at: ctx.word("one"), vol: 0.2 },
      { name: "seal", at: ctx.word("eighteen"), vol: 0.22 },
      { name: "tick", at: ctx.word("twenty-seven"), vol: 0.18 },
      { name: "tick", at: ctx.word("none"), vol: 0.18 },
    ];
  },
};
