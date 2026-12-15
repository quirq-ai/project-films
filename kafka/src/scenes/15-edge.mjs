// 15 · The edge of the promise. The full table again, with the two numbers over it. Then all three
// lamps go out at once, and the message that lay in their light goes with them. The answer stays:
// it was given before the dark. This is not measured here, and the screen names its source
// (design.md:339; FACTS.md 15).

import { worldCss, ov } from "./_world.mjs";
import { threeCss, names, c3, cranks, ringAt, ring } from "./_three.mjs";

export default {
  id: "15",
  css: `${worldCss("#s15")}${threeCss("#s15")}
#s15 .veil { position: absolute; left: 44px; top: 40px; right: 44px; bottom: 40px; background: radial-gradient(ellipse 76% 72% at 50% 50%, var(--ink) 0%, var(--ink) 46%, transparent 100%); }
#s15 .ghost .q { fill: none; stroke: var(--ink2); stroke-width: 1.8; stroke-dasharray: 6 7; }
#s15 .num { position: absolute; top: 196px; font: var(--display-w) 132px/1 var(--display); color: var(--ink); }
#s15 .nl { position: absolute; top: 226px; font: italic var(--serif-w) 35px/1.15 var(--serif); color: var(--ink2); white-space: nowrap; }
#s15 .yes { position: absolute; left: 1124px; top: 192px; font: var(--display-w) 124px/1 var(--display); color: var(--link); white-space: nowrap; }
#s15 .ul { left: 1172px; top: 318px; width: 352px; height: 5px; }
#s15 .src { left: 126px; top: 350px; font-size: 18px; line-height: 1.55; letter-spacing: 1px; }
#s15 .g { position: absolute; top: 748px; width: 190px; margin-left: -88px; text-align: center; font: italic var(--serif-w) 34px/1.12 var(--serif); color: var(--ink); white-space: nowrap; }
`,
  html(ctx) {
    return `${ctx.fig(11, "WHAT IT CANNOT PROMISE")}
<div class="veil" id="s15-v"></div>
<div class="pw" id="s15-pw">${ctx.plate("three")}
${ov(`<g id="s15-gh">${[0, 1, 2].map((i) => c3(i, 0, { n: "", me: false, cls: "ghost" })).join("")}</g>${[2, 1, 0].map((i) => c3(i, 0, { id: "s15-c" + i })).join("")}${cranks("s15")}${[0, 1, 2].map((i) => ring("s15-r" + i, ringAt(i, 0), 42)).join("")}`)}</div>
${names("s15")}
<div class="num" id="s15-n3" data-layout-allow-overlap style="left:122px">3</div><div class="nl" id="s15-l3" style="left:196px">copies<br>to keep</div>
<div class="num" id="s15-n2" data-layout-allow-overlap style="left:400px">2</div><div class="nl" id="s15-l2" style="left:474px">the fewest<br>that will do</div>
<div class="yes" id="s15-y">“I have it”</div><div class="rule k ul" id="s15-u"></div>
<div class="lab src" id="s15-s">FROM KAFKA'S DESIGN<br>DOCUMENTATION.<br>NOT MEASURED HERE.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s15-pw"), { scale: 1.03, transformOrigin: "50% 60%" }, { scale: 1, duration: 3.2, ease: "power2.out" }, S);
    k.counter(S, "COPIES", 3, 0.1);
    // the answer, and the numbers it rests on
    k.rise($("#s15-y"), w("promise") - 0.2, { y: 22, dur: 0.5 });
    const a = w("strong") - 0.15;
    k.pop($("#s15-n3"), a, { from: 0.6, dur: 0.5 });
    k.rise($("#s15-l3"), a + 0.1, { y: 10, dur: 0.4 });
    k.pop($("#s15-n2"), w("those") - 0.1, { from: 0.6, dur: 0.5 });
    k.rise($("#s15-l2"), w("those"), { y: 10, dur: 0.4 });
    // every machine holding it
    [0, 1, 2].forEach((i) => k.draw([$("#s15-r" + i)], w("every") - 0.05 + i * 0.3, 0.4, 0));
    // loses power together
    const p = w("power") - 0.05, L = [0, 1, 2].map((i) => $(".K-light" + i));
    tl.fromTo(L, { opacity: 1 }, { opacity: 0.15, duration: 0.06, ease: "none" }, p);
    tl.fromTo(L, { opacity: 0.15 }, { opacity: 0.8, duration: 0.07, ease: "none", immediateRender: false }, p + 0.08);
    tl.fromTo(L, { opacity: 0.8 }, { opacity: 0, duration: 0.12, ease: "none", immediateRender: false }, p + 0.17);
    tl.fromTo($("#s15-v"), { opacity: 0 }, { opacity: 0.22, duration: 0.3, ease: "power1.out" }, p + 0.14);
    // gone
    const g = w("gone") - 0.1;
    [0, 1, 2].forEach((i) => tl.fromTo([$("#s15-c" + i), $("#s15-r" + i)], { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "power1.in", immediateRender: false }, g));
    tl.fromTo($("#s15-gh"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, g);
    k.counter(g + 0.2, "COPIES", 0, 0.4);
    k.rise($("#s15-s"), w("gone") + 0.2, { y: 8, dur: 0.4 });
    // and the answer still stands
    k.strike($("#s15-u"), w("said") - 0.1, 0.5, 0);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("strong") - 0.1, vol: 0.2 },
      { name: "tick", at: ctx.word("those") - 0.05, vol: 0.2 },
      { name: "lock", at: ctx.word("power"), vol: 0.36 },
    ];
  },
};
