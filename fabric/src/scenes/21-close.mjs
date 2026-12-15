// 21 · They agree on who must sign. The quay once more, smaller, with container 7 at the roaster's
// and three ledgers open at the same line. The film's question is answered in its own words, the
// badge lights on "sign", and then where to read more, the writer's credit, and stillness.

import { BOOKS, box, HOUSES, pick, plateCss } from "./_mount.mjs";
import { closeCss, closeHtml } from "./_close.mjs";

const M = { x: 560, y: 126, w: 800, h: 500 }; // the 1600 x 1000 plate at half size

export default {
  id: "21",
  css: `${plateCss("#s21", { hl: "ag ar ai" })}
#s21 .pw { position: absolute; ${box(M)}; }
#s21 .plate-svg .L-main path:nth-of-type(n+2), #s21 .plate-svg .L-main line:nth-of-type(2), #s21 .plate-svg .L-det path, #s21 .plate-svg .L-det line:nth-of-type(2) { opacity: 0; }
#s21 .ans { position: absolute; left: 0; right: 0; top: 548px; text-align: center; font: var(--display-w) 112px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s21 .ans span { display: inline-block; }
#s21 .ans .a { color: var(--link); }
${closeCss("#s21")}`,
  html(ctx) {
    return `${ctx.fig(18, "EXAMPLE · ONE RECORD, THREE COPIES")}
<div class="pw" id="s21-pw">${pick(ctx.plate("quay"), `${HOUSES} ${BOOKS} sg sr si ag ar ai boxr boxrd`)}</div>
<div class="ans" id="s21-ans"><span id="s21-a1">They agree on</span> <span class="a" id="s21-a2">who must sign.</span></div>
${closeHtml("s21")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s21-pw"), { scale: 1.63, y: 92, transformOrigin: "50% 40%" }, { scale: 1.55, y: 88, duration: w("They") - 0.78 - S, ease: "power1.out" }, S);
    k.drawPlate(svg, S - 0.2, 1.0, { mainSpread: 0.1, detSpread: 0.15 });
    ["g", "r", "i"].forEach((h, i) => k.group(svg, `h${h} h${h}d n${h} b${h} b${h}d`, S + i * 0.1, { dur: 0.55, spread: 0.35 }));
    k.group(svg, "fence fenced", S + 0.3, { dur: 0.3, spread: 0.3 });
    k.group(svg, "boxrd boxr", S + 0.45, { dur: 0.5, spread: 0.2 });
    ["g", "r", "i"].forEach((h, i) => {
      k.group(svg, `s${h}`, w("companies") - 0.1 + i * 0.2, { txt: 0, each: 0.1 });
      k.group(svg, `a${h}`, w("one") - 0.1 + i * 0.12, { dur: 0.6, spread: 0.1 });
    });
    // the answer
    tl.fromTo($("#s21-pw"), { scale: 1.55, y: 88 }, { scale: 1, y: 0, duration: 0.85, ease: "power3.inOut", immediateRender: false }, w("They") - 0.78);
    k.rise($("#s21-a1"), w("They") - 0.08, { y: 26, dur: 0.6 });
    k.rise($("#s21-a2"), w("who") - 0.1, { y: 26, dur: 0.6 });
    k.pulseMeter(w("sign") - 0.1, 2.2);
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s21-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s21-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s21-credit"), end + 0.8, { y: 12, dur: 0.8 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.1, vol: 0.14 },
      { name: "seal", at: ctx.word("one"), vol: 0.18 },
      { name: "lock", at: ctx.word("sign"), vol: 0.28 },
    ];
  },
};
