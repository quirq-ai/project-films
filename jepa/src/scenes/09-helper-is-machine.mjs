// 09 · The helper is the machine itself. The two machines of the bench, bigger. On "the machine
// itself" the helper turns round, walks behind the lists and stands exactly where the machine stands:
// one machine, which writes the answer and makes the guess. Three different photos take its old
// place, one list comes out for all of them, and the guess is always right.

import { benchCss } from "./_bench.mjs";
import { list, machine, print } from "./_kit.mjs";
import { MORE } from "./_toy.mjs";

const W = 380, k = W / 400, Y = 318, CY = Y + 188 * k, LX = 130, RX = 1920 - 130 - W;
const L = { w: 206, h: 332, y: CY - 166 }, AX = 656, GX = 1920 - 656 - L.w;
const zero = (v) => (Math.abs(v) < 0.05 ? " 0.0" : (v < 0 ? "-" : "+") + Math.abs(v).toFixed(1));
const SAME = MORE.arms.none.places[12].map(zero);
const U = 5.5, P = [4, 20, -1].map((cup, i) => ({ cup, x: 236, y: 226 + i * 212 }));
const row = (i) => L.y + 5 + ((L.h - 10) / 8) * (i + 0.5);

export default {
  id: "09",
  css: `${benchCss("#s09")}
#s09 .gh { fill: none; stroke: var(--muted); stroke-width: 2; stroke-dasharray: 7 7; }
#s09 .eq { position: absolute; left: ${AX + L.w}px; width: ${GX - AX - L.w}px; text-align: center; font: 500 30px/1 "JetBrains Mono", monospace; color: var(--link); }
#s09 .er { left: 860px; width: 200px; top: 700px; font-size: 60px; line-height: 1; color: var(--link); text-align: center; }
#s09 .qq { position: absolute; left: ${LX + W / 2 - 4}px; top: 196px; width: 92px; height: 92px; border-radius: 50%; background: var(--surface); border: 3px solid var(--link); display: grid; place-items: center; font: var(--display-w) 78px/1 var(--display); color: var(--link); }
#s09 .tick { position: absolute; width: 44px; height: 44px; border-radius: 50%; background: var(--link); display: grid; place-items: center; }
#s09 .tick svg { width: 25px; height: 25px; fill: none; stroke: var(--surface); stroke-width: 3.6; stroke-linecap: round; stroke-linejoin: round; }
#s09 .it { font-size: 29px; }
`,
  html(ctx) {
    const mid = (x) => x - 60;
    return `${ctx.fig(5, "EXAMPLE · THE NUMBERS ARE FROM THE LOCAL RUN")}
<svg class="ov" width="1920" height="1080" viewBox="0 0 1920 1080">
<g id="s09-gh"><rect class="gh" x="${LX + 4}" y="${Y + 8}" width="${W - 8}" height="${320 * k - 12}" rx="14"/></g>
<g id="s09-a1g"><path class="go" id="s09-a1" pathLength="100" d="M${LX + W + 22} ${CY}H${AX - 18}M${AX - 30} ${CY - 9}L${AX - 18} ${CY}L${AX - 30} ${CY + 9}"/></g>
<path class="go" id="s09-a2" pathLength="100" d="M${RX - 22} ${CY}H${GX + L.w + 18}M${GX + L.w + 30} ${CY - 9}L${GX + L.w + 18} ${CY}L${GX + L.w + 30} ${CY + 9}"/>
<path class="ray" id="s09-arc" style="stroke-width:2.4" pathLength="100" d="M${RX + 196} ${Y + 4}C${RX + 150} 172 ${AX + 170} 172 ${AX + L.w / 2} ${L.y - 46}M${AX + L.w / 2 + 2} ${L.y - 64}L${AX + L.w / 2} ${L.y - 46}L${AX + L.w / 2 + 18} ${L.y - 50}"/>
${P.map((p, i) => `<path class="go" id="s09-in${i}" pathLength="100" d="M${p.x + 32 * U + 16} ${p.y + 16 * U}C${p.x + 32 * U + 110} ${p.y + 16 * U} ${AX - 120} ${CY + (i - 1) * 26} ${AX - 18} ${CY + (i - 1) * 26}"/>`).join("")}
</svg>
${P.map((p, i) => `${print({ id: "s09-p" + i, x: p.x, y: p.y, u: U, cup: p.cup, lod: 1, sw: 1.5 })}<div class="tick" id="s09-t${i}" style="left:${p.x + 32 * U - 18}px;top:${p.y - 22}px" data-layout-allow-overlap><svg viewBox="0 0 24 24"><path d="M4 12.6l5.2 5.4L20 6.6"/></svg></div>`).join("")}
<div id="s09-H">${machine({ id: "s09-Hm", x: LX, y: Y, w: W, sw: 2.1 })}</div>
${list({ id: "s09-LA", x: AX, y: L.y, w: L.w, h: L.h, v: SAME, fs: 30 })}${list({ id: "s09-LG", x: GX, y: L.y, w: L.w, h: L.h, v: SAME, fs: 30 })}
<div class="lab ctr" id="s09-hA" style="left:${mid(AX)}px;width:${L.w + 120}px;top:${L.y - 34}px">THE ANSWER</div>
<div class="lab ctr" id="s09-hG" style="left:${mid(GX)}px;width:${L.w + 120}px;top:${L.y - 34}px">THE GUESS</div>
${SAME.map((_, i) => `<div class="eq" id="s09-e${i}" style="top:${row(i) - 15}px">=</div>`).join("")}
${machine({ id: "s09-M", x: RX, y: Y, w: W, flip: true, sw: 2.1 })}
<div class="lab ctr" id="s09-hM" style="left:${RX}px;width:${W}px;top:${Y + 320 * k + 14}px">THE MACHINE</div>
<div class="lab ctr" id="s09-hH" style="left:${LX}px;width:${W}px;top:${Y + 320 * k + 14}px">THE HELPER</div>
<div class="lab ctr" id="s09-hh" style="left:${RX}px;width:${W}px;top:${Y + 320 * k + 46}px">THE HELPER</div>
<div class="qq" id="s09-q" data-layout-allow-overlap>?</div>
<div class="it ctr" id="s09-w" style="left:850px;width:360px;top:226px">it writes the answer too</div>
<div class="dis er" id="s09-er">0.0000</div><div class="lab ctr" id="s09-el" style="left:760px;width:400px;top:774px">THE ERROR, EVERY TIME</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const W = 380, LX = 130, RX = 1920 - 130 - W, dx = RX - LX;
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // the bench again: helper, two empty lists, machine
    tl.fromTo([$("#s09-Hm"), $("#s09-M")], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.1 }, S + 0.02);
    tl.fromTo([$("#s09-LA"), $("#s09-LG")], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.08 }, S + 0.18);
    k.rise([$("#s09-hM"), $("#s09-hA"), $("#s09-hG")], S + 0.35, { y: 8, dur: 0.4, stagger: 0.05 });
    k.fade($("#s09-hH"), S + 0.05, 0.3);
    k.draw([$("#s09-a1"), $("#s09-a2")], S + 0.5, 0.4, 0.08);
    k.pop($("#s09-q"), w("who") - 0.1, { from: 0.4 });
    // the helper turns round and becomes the machine
    const g = w("machine") - 0.3;
    tl.fromTo($("#s09-q"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, g);
    tl.fromTo($("#s09-H"), { x: 0, y: 0, scaleX: 1, transformOrigin: `${LX + W / 2}px 480px` }, { x: dx, scaleX: -1, duration: 1.0, ease: "power3.inOut" }, g);
    tl.fromTo($("#s09-Hm"), { y: 0 }, { y: -70, duration: 0.5, ease: "power2.out", immediateRender: false }, g);
    tl.fromTo($("#s09-Hm"), { y: -70 }, { y: 0, duration: 0.5, ease: "power2.in", immediateRender: false }, g + 0.5);
    tl.fromTo($("#s09-hH"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, g + 0.2);
    k.rise($("#s09-hh"), g + 0.85, { y: -10, dur: 0.4 });
    k.fade($("#s09-gh"), g + 0.25, 0.4);
    tl.fromTo($("#s09-a1g"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, g + 0.1);
    k.draw([$("#s09-arc")], g + 0.85, 0.7, 0);
    k.rise($("#s09-w"), g + 1.1, { y: 10, dur: 0.45 });
    // three photos, one list
    const d = w("describes");
    tl.fromTo($("#s09-gh"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, d - 0.35);
    for (let i = 0; i < 3; i++) {
      tl.fromTo($("#s09-p" + i), { opacity: 0, x: -34 }, { opacity: 1, x: 0, duration: 0.45, ease: "power3.out" }, d - 0.25 + i * 0.28);
      k.draw([$("#s09-in" + i)], d + 0.05 + i * 0.28, 0.45, 0);
    }
    const s = w("same") - 0.05;
    for (let i = 0; i < 8; i++) tl.fromTo([$("#s09-LA-" + i), $("#s09-LG-" + i)], { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, s + i * 0.055);
    // and every guess is right
    const e = w("every");
    for (let i = 0; i < 8; i++) tl.fromTo($("#s09-e" + i), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, e - 0.1 + i * 0.04);
    k.pop([0, 1, 2].map((i) => $("#s09-t" + i)), e + 0.1, { from: 0.4, stagger: 0.14 });
    k.rise($("#s09-er"), w("right") - 0.15, { y: 12, dur: 0.45 });
    k.rise($("#s09-el"), w("every") + 0.05, { y: 8, dur: 0.45 });
  },
  sfx(ctx) {
    return [
      { name: "whoosh", at: ctx.word("machine") - 0.2, vol: 0.2 },
      { name: "keys", at: ctx.word("same"), vol: 0.18 },
      { name: "tick", at: ctx.word("every") + 0.15, vol: 0.2 },
      { name: "tick", at: ctx.word("right"), vol: 0.18 },
    ];
  },
};
