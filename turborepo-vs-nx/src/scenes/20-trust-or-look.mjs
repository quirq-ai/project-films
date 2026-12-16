import { closeCss, closeHtml } from "./_close.mjs";
import { kit } from "./_motion.mjs";
import { CHANGE, REACHED, stageCss, town, vane } from "./_stage.mjs";
const p = "s20";
// The same picture as frame 01, with the answer where the two promises stood.
const LISTICON = `<path class="pap" d="M22,6H74V90H22Z"/><path d="M33,24H63M33,38H58M33,52H63M33,66H52"/><circle cx="48" cy="6" r="4.6" style="fill: var(--ink)"/>`;
const LENSICON = `<path d="M60,62L86,90" stroke-width="9"/><circle class="pap" cx="40" cy="40" r="33"/><path d="M33,25q-7,0 -7,7v3q0,5 -5,5q5,0 5,5v3q0,7 7,7M47,25q7,0 7,7v3q0,5 5,5q-5,0 -5,5v3q0,7 -7,7"/>`;
const icon = (id, x, art) => `<svg class="ico" id="${p}-${id}" style="left:${x}px" viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${art}</svg>`;
export default {
  id: "20",
  css: `${stageCss("#s20")}${closeCss("#s20")}
#s20 #s20-cam { position: absolute; inset: 0; transform-origin: 812px 190px; }
#s20 .who { position: absolute; top: 196px; width: 620px; text-align: center; font: var(--display-w) 150px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s20 .rl { position: absolute; top: 366px; width: 420px; height: 2.4px; background: var(--ink); transform-origin: 50% 50%; }
#s20 .ans { position: absolute; top: 498px; width: 460px; text-align: center; font: italic var(--serif-w) 48px/1.2 var(--serif); color: var(--link); white-space: nowrap; }
#s20 .ico { position: absolute; top: 392px; width: 92px; height: 92px; color: var(--ink); overflow: visible; }`,
  html(ctx) {
    return `<div id="s20-cam">${town(ctx, p, { smoke: REACHED, lit: REACHED, reach: REACHED, copies: true, lists: true, blue: CHANGE, flag: 21, over: vane(p) })}</div>
<div class="who" id="s20-a" style="left:90px">Turborepo</div><div class="who" id="s20-b" style="left:1210px">Nx</div>
<div class="rl" id="s20-ra" style="left:190px"></div><div class="rl" id="s20-rb" style="left:1310px"></div>
${icon("ia", 354, LISTICON)}${icon("ib", 1474, LENSICON)}
<div class="ans" id="s20-qa" style="left:170px">trusts your lists</div><div class="ans" id="s20-qb" style="left:1290px">goes and looks</div>
${closeHtml("s20")}`;
  },
  motion: kit(function (tl, S, T, k, seg, el) {
    const SIX = ["tax", "price", "product", "cart", "receipt", "shop"], ALL = ["tax", "money", "colors", "dates", "price", "button", "calendar", "product", "cart", "receipt", "delivery", "shop"];
    // back to the middle, between the two names
    tl.fromTo("#s20-cam", { x: 0 }, { x: 260, duration: 0.9, ease: "power3.inOut" }, S);
    tl.fromTo(["#s20-ra", "#s20-rb"], { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "power3.inOut" }, S + 0.4);
    k.rise([$("#s20-a"), $("#s20-b")], S + 0.6, { y: 40, dur: 0.7 });
    // the last smoke is gone half a second before the film ends: no single puff stays in the sky
    X.smoke(SIX.map((id, i) => [id, S - 5, S + T - 3.95 + i * 0.05]));
    X.hop(ALL, w("remember") - 0.05, 0.5);
    // the answer, one for each
    const a = w("Turborepo"), n = w("Nx"), end = seg.voStart + seg.vo.duration, ez = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
    k.rise(X.id("ia"), w("trusts") - 0.2, { y: 18, dur: 0.6 }); k.rise(X.id("qa"), w("trusts") - 0.1, { y: 18, dur: 0.6 });
    tl.fromTo(ALL.map((id) => X.id("dl-" + id)), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.9, duration: 0.25, ease: "power2.out", stagger: { amount: 0.45 } }, w("lists") - 0.15);
    tl.fromTo(ALL.map((id) => X.id("dl-" + id)), { scale: 1.9, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.5, ease: "power2.inOut", stagger: { amount: 0.45 }, immediateRender: false }, w("lists") + 0.1);
    k.rise(X.id("ib"), w("goes") - 0.2, { y: 18, dur: 0.6 }); k.rise(X.id("qb"), w("goes") - 0.1, { y: 18, dur: 0.6 });
    // the vane: left, right, and then it points at you
    X.vane((x) => {
      let d = Math.PI * 0.5;
      d += Math.PI * 0.5 * ez((x - a + 0.25) / 0.7);
      d -= Math.PI * ez((x - n + 0.25) / 0.7);
      d += Math.PI * 0.5 * ez((x - end) / 1.3);
      return d;
    });
    // the town steps back, and the last row has room
    tl.fromTo("#s20-cam", { x: 260, y: 0, scale: 1 }, { x: 304, y: 4, scale: 0.6, duration: 0.95, ease: "power3.inOut", immediateRender: false }, end - 0.55);
    k.rise($("#s20-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s20-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s20-credit"), end + 0.8, { y: 12, dur: 0.8 });
  }),
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("trusts"), vol: 0.4 }, { name: "tick", at: ctx.word("goes"), vol: 0.4 }];
  },
};
