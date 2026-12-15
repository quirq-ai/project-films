// 01 · Ten agents, one model. One sealed ball behind a shaft that drives ten windows, all alike.
// On "don't behave the same" the row falls out of step and every window writes something else.
// Then the question, in the light on the ball.
import { TEN } from "./_ten.mjs";
import { L, WIDE, box, inkCss } from "./_mount.mjs";
import { AGENTS as A } from "../../assets/plates/src/agents-geo.mjs";

const sx = (x) => WIDE.x + x * WIDE.s, sy = (y) => WIDE.y + y * WIDE.s;
const W = A.w * WIDE.s, H = A.h * WIDE.s;
// what each window writes once they stop agreeing (a pattern, not data)
const SAY = [[0.5], [0.8, 0.62, 0.74, 0.4], [0.7, 0.3], [0.42, 0.8, 0.66], [0.78, 0.5, 0.8, 0.7, 0.36], [0.3, 0.6], [0.8], [0.64, 0.46, 0.76], [0.4, 0.72], [0.74, 0.8, 0.34, 0.58]];
export const STEP = [-30, 22, -10, 40, -44, 12, 34, -24, 18, -38];

export default {
  id: "01",
  css: `${inkCss("#s01")}
#s01 .win rect.f { fill: var(--surface); stroke-width: 2.6; }
#s01 .win .bar { stroke: var(--line); stroke-width: 1.6; }
#s01 .win .dot { stroke: var(--ink2); stroke-width: 1.5; }
#s01 .win .same { stroke: var(--ink2); stroke-width: 2.4; }
#s01 .win .own { stroke: var(--link); stroke-width: 3; }
#s01 .win .ps { stroke: var(--ink); stroke-width: 2.4; }
#s01 .nm { position: absolute; top: 846px; width: 168px; text-align: center; font: 600 20px/1 Inter, sans-serif; color: var(--ink); white-space: nowrap; }
#s01 .big { position: absolute; top: 236px; font: var(--display-w) 100px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s01 .q { position: absolute; left: 640px; width: 600px; top: 292px; text-align: center; font: var(--display-w) 126px/1 var(--display); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const win = TEN.map((_, i) => {
      const x = sx(A.x0 + A.pitch * i) - W / 2, y = sy(A.top);
      const row = (k) => y + 66 + k * 24;
      const same = [0.62, 0.74, 0.48].map((u, k) => `<path ${L} class="same" d="M${(x + 34).toFixed(1)} ${row(k).toFixed(1)}h${(u * (W - 50)).toFixed(1)}"/>`).join("");
      const own = SAY[i].map((u, k) => `<path ${L} class="own" d="M${(x + 34).toFixed(1)} ${row(k).toFixed(1)}h${(u * (W - 50)).toFixed(1)}"/>`).join("");
      return `<g class="win" id="s01-w${i}"><rect ${L} class="f" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${W.toFixed(1)}" height="${H.toFixed(1)}" rx="9"/><path ${L} class="bar" d="M${x.toFixed(1)} ${(y + 34).toFixed(1)}h${W.toFixed(1)}"/><circle ${L} class="dot" cx="${(x + 18).toFixed(1)}" cy="${(y + 17).toFixed(1)}" r="4.5"/><circle ${L} class="dot" cx="${(x + 34).toFixed(1)}" cy="${(y + 17).toFixed(1)}" r="4.5"/><path ${L} class="ps" d="M${(x + 14).toFixed(1)} ${(row(0) - 7).toFixed(1)}l8 7l-8 7"/><g class="sm">${same}</g><g class="ow">${own}</g></g>`;
    }).join("");
    const names = TEN.map((h, i) => `<div class="nm" id="s01-n${i}" style="left:${(sx(A.x0 + A.pitch * i) - 84).toFixed(1)}px">${h.name}</div>`).join("");
    return `<div class="plate" id="s01-p" style="${box(WIDE)}">${ctx.plate("agents")}</div>
<div class="big" id="s01-a" style="left:120px">One model</div>
<div class="big" id="s01-b" style="right:120px">ten agents</div>
<svg class="ink" viewBox="0 0 1920 1080">${win}</svg>${names}
<div class="q" id="s01-q">Why not?</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const step = [-30, 22, -10, 40, -44, 12, 34, -24, 18, -38];
    k.drawPlate($("#s01-p"), S, 3.4, { mainSpread: 0.36, detSpread: 0.5 });
    k.rise($("#s01-a"), w("one") - 0.1, { y: 26, dur: 0.7 });
    k.rise($("#s01-b"), w("ten") - 0.1, { y: 26, dur: 0.7 });
    for (let i = 0; i < 10; i++) {
      const g = $("#s01-w" + i), t = w("behind") - 0.25 + i * 0.085;
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.22, ease: "none" }, t);
      k.draw(Array.from(g.querySelectorAll(".f,.bar,.dot,.ps")), t, 0.5, 0.2);
      k.draw(Array.from(g.querySelectorAll(".sm path")), t + 0.3, 0.35, 0.2);
      k.rise($("#s01-n" + i), t + 0.15, { y: 12, dur: 0.45 });
      // out of step
      const d = w("don't") - 0.05 + i * 0.035;
      tl.fromTo(g, { y: 0 }, { y: step[i], duration: 0.75, ease: "back.out(1.7)", immediateRender: false }, d);
      tl.fromTo(g.querySelector(".sm"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, d + 0.1);
      k.draw(Array.from(g.querySelectorAll(".ow path")), d + 0.25, 0.4, 0.3);
    }
    // the light on the ball and its upright axis make room for the question
    const gl = $$("#s01-p .L-det path").slice(-2), ax = $("#s01-p .L-con path");
    tl.fromTo([...gl, ax], { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, w("Why") - 0.25);
    tl.fromTo($("#s01-q"), { opacity: 0, scale: 0.86 }, { opacity: 1, scale: 1, duration: 0.55, ease: "back.out(1.6)" }, w("Why") - 0.08);
    tl.fromTo($("#s01-p"), { scale: 1.02 }, { scale: 1, duration: 1.4, ease: "expo.out", transformOrigin: "50% 45%" }, S);
  },
  sfx(ctx) {
    return [{ name: "keys", at: ctx.word("ten"), vol: 0.14 }, { name: "whoosh", at: ctx.word("don't") - 0.05, vol: 0.14 }, { name: "bell", at: ctx.word("Why"), vol: 0.16 }];
  },
};
