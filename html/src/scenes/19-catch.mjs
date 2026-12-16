// 19 · It opened with three things wrong. Night. The page as it opened, beside the same page with all
// five mistakes put right, both in Chrome. The five numbers stand at their lines, hollow, as the
// browser left them. Three fill up again as they are named: the price, the field with "hello" in it,
// and the place where a line should be.

import { K, LINE, OP, PH, opened, openedCss, px, py } from "./_opened.mjs";

const RX = 1040, rx = (x) => +(RX + x * K).toFixed(1);

export default {
  id: "19",
  css: `
${openedCss("#s19")}
#s19 .wr { position: absolute; box-sizing: border-box; border-bottom: 5px solid #2a52c4; background: rgba(42,82,196,.18); transform-origin: 0 50%; }
#s19 .bx { position: absolute; box-sizing: border-box; border: 4px dashed #2a52c4; border-radius: 9px; }
#s19 .ok { position: absolute; height: 4px; background: #1c1b18; transform-origin: 0 50%; }
#s19 .n { position: absolute; left: 110px; top: 742px; font: var(--display-w) 176px/.86 var(--display); color: var(--link); white-space: nowrap; }
#s19 .nt { position: absolute; left: 214px; top: 784px; font: var(--display-w) 72px/1 var(--display); color: var(--ink); white-space: nowrap; }
`,
  html(ctx) {
    const b = (cls, id, x, y, w, h) => `<div class="${cls}" id="s19-${id}" style="left:${x}px;top:${y}px;width:${(w * K).toFixed(1)}px;height:${(h * K).toFixed(1)}px"></div>`;
    return `${ctx.fig(ctx.seg.fig, "LOCAL RUN · CHROME 159, 2026")}
${opened(ctx, "s19")}
<div class="pn" id="s19-m" style="left:${RX}px">AS IT WAS MEANT</div>
<div class="mount pgm" id="s19-mp" style="left:${RX}px"><div class="shot"><img src="${ctx.capture("chrome-meant.png")}" alt=""/></div></div>
${b("wr", "w3", px(48.6), py(113), 22.4, 19.5)}${b("wr", "w4", px(50), py(148), 153, 23.5)}${b("bx", "w5", px(3), py(182), 150, 25)}
${b("ok", "k3", rx(49), py(134), 31, 2)}${b("ok", "k5", rx(8), py(205), 137, 2)}
<div class="n" id="s19-n">3</div>
<div class="nt" id="s19-nt">wrong on the open page</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    k.rise([$("#s19-o"), $("#s19-op")], S + 0.1, { y: 26, dur: 0.6, stagger: 0.08 });
    for (let n = 1; n <= 5; n++) tl.fromTo($("#s19-d" + n + "-f"), { opacity: 0 }, { opacity: 0, duration: 0.02, ease: "none" }, S);
    k.pop([1, 2, 3, 4, 5].map((n) => $("#s19-d" + n)), S + 0.5, { from: 0.5, dur: 0.35, stagger: 0.07 });
    k.rise([$("#s19-m"), $("#s19-mp")], w("catch") + 0.1, { y: 26, dur: 0.6, stagger: 0.08 });
    // three things wrong, one by one
    const num = $("#s19-n"), o = { v: 0 }, fill = (n, at) => tl.fromTo($("#s19-d" + n + "-f"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", immediateRender: false }, at);
    const say = (v, at) => tl.fromTo(o, { v }, { v, duration: 0.02, immediateRender: false, onUpdate: () => (num.textContent = Math.round(o.v)) }, at);
    const a = w("garbled") - 0.1, b = w("email") - 0.1, c = w("no") - 0.05;
    tl.fromTo(o, { v: 1 }, { v: 1, duration: 0.02, onUpdate: () => (num.textContent = Math.round(o.v)) }, S);
    k.rise([num, $("#s19-nt")], a, { y: 20, dur: 0.45, stagger: 0.06 });
    k.strike([$("#s19-w3")], a, 0.35);
    fill(3, a);
    k.strike([$("#s19-k3")], a + 0.35, 0.35);
    k.strike([$("#s19-w4")], b, 0.35);
    fill(4, b);
    say(2, b);
    tl.fromTo($("#s19-hi"), { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, w("takes") - 0.05);
    tl.fromTo($("#s19-w5"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, c);
    fill(5, c);
    say(3, c);
    k.strike([$("#s19-k5")], w("sold") - 0.1, 0.4);
  },
  sfx(ctx) {
    return ["garbled", "email", "no"].map((x) => ({ name: "seal", at: ctx.word(x) - 0.02, vol: 0.2 }));
  },
};
