// 08 · Physics did not wait. Two drawings (FIG. 6): a smooth stream that winds up into a whirl,
// and a nucleus with one ball cut open. Both theories have been used for decades without an
// answer, so only two results and five results wait. "By use?" is struck out.
import { PL } from "./_map.mjs";
import { typeCss } from "./_type.mjs";

const rings = (n) => `<span class="rings">${Array.from({ length: n }, () => `<i></i>`).join("")}</span>`;
export default {
  id: "08",
  css: `${typeCss("#s08")}
#s08 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y - 6}px; width: ${PL.w}px; height: ${PL.h}px; }
#s08 .plate-svg .K { color: var(--ink); }
#s08 .plate-svg .K-flat, #s08 .plate-svg .K-past, #s08 .plate-svg .K-heads { color: var(--ink2); }
#s08 .plate-svg .K-eye, #s08 .plate-svg .K-rest, #s08 .plate-svg .K-springs { color: var(--link); }
#s08 .plate-svg .K-balls g[stroke-width] { color: var(--ink2); }
#s08 .rk { left: 120px; top: 214px; font-size: 56px; }
#s08 .rk u { position: absolute; left: -8px; right: -8px; top: 34px; height: 4px; background: var(--link); }
#s08 .blk { position: absolute; top: 762px; width: 720px; height: 120px; }
#s08 .blk .num { left: 0; width: 78px; text-align: right; top: 4px; font-size: 128px; }
#s08 .blk .nm { left: 108px; top: 8px; font-size: 48px; }
#s08 .blk .us { left: 110px; top: 66px; font-size: 29px; }
#s08 .rings { display: inline-flex; gap: 9px; margin-left: 24px; vertical-align: 8px; }
#s08 .rings i { width: 19px; height: 19px; border: 4px solid var(--ink); border-radius: 50%; background: var(--bg); }
`,
  html(ctx) {
    return `${ctx.fig(6, "TWO PROBLEMS FROM PHYSICS")}
<div class="pw">${ctx.plate("physics")}</div>
<div class="dis rk" id="s08-rk">By use?<u id="s08-x"></u></div>
<div class="blk" style="left:236px"><div class="dis num" id="s08-n0">2</div><div class="dis nm" id="s08-m0">Navier-Stokes${rings(2)}</div><div class="it us" id="s08-c0" data-layout-allow-overlap>water or air, flowing</div><div class="it us" id="s08-u0" data-layout-allow-overlap>aircraft are designed with it every day</div></div>
<div class="blk" style="left:1010px"><div class="dis num" id="s08-n1">5</div><div class="dis nm" id="s08-m1">Yang-Mills${rings(5)}</div><div class="it us" id="s08-c1" data-layout-allow-overlap>the nucleus of an atom</div><div class="it us" id="s08-u1" data-layout-allow-overlap>fifty years of answers that match experiment</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n), G = (n) => $$(`.K-${n} path, .K-${n} line, .K-${n} circle`);
    const pop = (els, at, dur = 0.35, to = 1) => tl.fromTo(els, { opacity: 0 }, { opacity: to, duration: dur, ease: "none" }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    k.rise($("#s08-rk"), S + 0.1, { y: 12, dur: 0.45 });
    // a smooth flow
    k.draw(G("flat"), S, 0.9, 0.7, "power1.inOut");
    k.draw(G("heads"), S + 0.9, 0.4, 0.5);
    // the nucleus
    const balls = $$(".K-balls .ball"), b0 = S + 0.3;
    tl.fromTo([...balls, $(".K-open")], { opacity: 0, scale: 0.7, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.6)", stagger: 0.06 }, b0);
    // in plain words, until the use lines come
    k.rise($("#s08-c0"), w("Two"), { y: 10, dur: 0.45 });
    k.rise($("#s08-c1"), w("problems"), { y: 10, dur: 0.45 });
    const off = (sel, at) => tl.fromTo($(sel), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, at);
    off("#s08-c0", w("Physicists") - 0.15);
    off("#s08-c1", w("waited") - 0.35);
    // suddenly break down
    const s = w("suddenly") - 0.1;
    tl.fromTo([$(".K-flat"), $(".K-heads")], { opacity: 1 }, { opacity: 0, duration: 0.7, ease: "none", immediateRender: false }, s);
    k.draw(G("past"), s, 0.9, 0.3, "power1.inOut");
    k.draw(G("wind"), s + 0.05, 1.5, 0.3, "power2.out");
    k.draw(G("eye"), w("break") + 0.1, 0.5, 0);
    k.rise($("#s08-m0"), w("down,") + 0.1, { y: 12, dur: 0.45 });
    tl.fromTo($$("#s08-m0 .rings i"), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2)", stagger: 0.12 }, w("few"));
    // what the force rests on
    const n = w("nuclear") - 0.1;
    pop([$(".K-quarks"), $(".K-quarksd")], n, 0.3);
    k.draw(G("springs"), n + 0.15, 0.9, 0.3, "power1.inOut");
    k.draw(G("rest"), w("rest") - 0.05, 0.6, 0);
    tl.fromTo($(".K-rest"), { opacity: 1 }, { opacity: 0.25, duration: 0.35, ease: "power1.inOut", yoyo: true, repeat: 3, immediateRender: false }, w("solid"));
    k.rise($("#s08-m1"), w("mathematics?") - 0.05, { y: 12, dur: 0.45 });
    tl.fromTo($$("#s08-m1 .rings i"), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2)", stagger: 0.09 }, w("few") + 0.15);
    // nobody waited
    k.rise($("#s08-u0"), w("Physicists") + 0.1, { y: 10, dur: 0.45 });
    k.rise($("#s08-u1"), w("waited") - 0.1, { y: 10, dur: 0.45 });
    k.pop($("#s08-n0"), w("few") - 0.05, { from: 0.6, dur: 0.45 });
    k.pop($("#s08-n1"), w("few") + 0.15, { from: 0.6, dur: 0.45 });
    k.counter(w("few"), "IFS COUNTED", 37, 0.7);
    k.strike($("#s08-x"), w("do.") - 0.05, 0.45);
  },
  sfx(ctx) {
    return [{ name: "whoosh", at: ctx.word("suddenly"), vol: 0.14 }, { name: "tick", at: ctx.word("few"), vol: 0.14 }, { name: "tick", at: ctx.word("few") + 0.2, vol: 0.14 }, { name: "pencil", at: ctx.word("do."), vol: 0.14 }];
  },
};
