// 01 · What did Kafka just promise? The machine the film is about, lit and empty. Our message goes
// in at the left, the stamp gives it number 0, and the captured reply comes back (error 0, base
// offset 0: kafka/the-wire, FACTS.md 01). The question lands under the lamp on "just".

import { DESK } from "../../assets/plates/src/world.mjs";
import { worldCss, ov, cell, stamp, crank, midOf } from "./_world.mjs";

const at = midOf(DESK, 0);

export default {
  id: "01",
  css: `${worldCss("#s01")}
#s01 .card { left: 120px; width: 408px; height: 112px; }
#s01 .c1 { top: 206px; }
#s01 .c2 { top: 344px; }
#s01 .card .v { font-size: 27px; }
#s01 .c1 .v { font-size: 34px; bottom: 20px; }
#s01 .ask { position: absolute; left: 1126px; top: 330px; width: 248px; height: 248px; border-radius: 50%; border: 4px solid var(--link); background: var(--bg); box-shadow: 0 30px 60px -24px rgba(28,27,24,.45); display: grid; place-items: center; font: var(--display-w) 210px/1 var(--display); color: var(--link); }
#s01 .ask span { transform: translateY(4px); }
`,
  html(ctx) {
    return `<div class="pw" id="s01-pw">${ctx.plate("desk")}
${ov(`${crank(DESK, "s01-crank")}${cell(DESK, 0, { id: "s01-c0", me: true })}${stamp({ id: "s01-st", x: at[0], y: at[1] + 8, ns: [0, 1] })}`)}</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080"><path pathLength="100" id="s01-a" d="M540 262C620 262 660 268 704 306M700 284L704 306L682 305"/><path pathLength="100" id="s01-b" d="M704 418C660 420 620 408 556 402M574 388L556 402L576 414"/></svg>
<div class="card c1 k" id="s01-m"><div class="h">A MESSAGE FOR KAFKA</div><div class="v">hello-wire</div></div>
<div class="card c2" id="s01-r"><div class="h">KAFKA ANSWERS</div><div class="v">error 0, base offset 0</div></div>
<div class="ask" id="s01-q" data-layout-allow-overlap><span data-layout-allow-overlap>?</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    k.drawPlate($(".plate-svg"), S, T, { lbl: 0.9, mainSpread: 0.07, detSpread: 0.12 });
    tl.fromTo($(".K-light"), { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power1.out" }, S + 0.55);
    k.draw(Array.from(el.querySelectorAll(".ray")), S + 0.8, 0.5, 0.3);
    tl.fromTo($("#s01-pw"), { scale: 1.03, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    tl.fromTo($("#s01-m"), { opacity: 0, x: -22 }, { opacity: 1, x: 0, duration: 0.45, ease: "power3.out" }, S + 0.03);
    k.fade([$("#s01-crank"), $("#s01-st")], S + 0.5, 0.3);
    // in: the arrow, the stamp comes down, the cell is ours
    k.draw([$("#s01-a")], S + 0.72, 0.5, 0);
    const hit = w("has") - 0.2;
    k.counter(S, "COPIES", 0, 0.1);
    k.counter(hit, "COPIES", 1, 0.3);
    tl.fromTo($("#s01-st"), { y: -34 }, { y: 0, duration: 0.2, ease: "power3.in" }, hit - 0.2);
    tl.fromTo($("#s01-c0"), { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none" }, hit);
    tl.fromTo($("#s01-st"), { y: 0, x: 0 }, { y: -34, x: 112, duration: 0.5, ease: "power2.inOut", immediateRender: false }, hit + 0.14);
    tl.fromTo($("#s01-st-n0"), { opacity: 1 }, { opacity: 0, duration: 0.05, ease: "none" }, hit + 0.3);
    tl.fromTo($("#s01-st-n1"), { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, hit + 0.3);
    // and back
    k.draw([$("#s01-b")], w("your") - 0.12, 0.35, 0);
    k.rise($("#s01-r"), w("message") - 0.12, { y: 14, dur: 0.45 });
    k.pop($("#s01-q"), w("just") - 0.1, { from: 0.5, dur: 0.6 });
  },
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("has") - 0.2, vol: 0.26 },
      { name: "page", at: ctx.word("message") - 0.1, vol: 0.18 },
      { name: "seal", at: ctx.word("just"), vol: 0.2 },
    ];
  },
};
