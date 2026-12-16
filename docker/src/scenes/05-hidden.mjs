// 05 · Linux hides the rest. Close on your shell's place in the hall. The computer it seemed to
// be is struck out and goes; what is left is one process among the others, and a booth closes
// round it. Then the question the next two chapters answer.

import { me, cabAt, hallCss, tagCss } from "./_mount.mjs";

const M = me(), Z = 1.98, CX = 1240, CY = 590; // the hall's scale here, and where your shell stands
const X0 = CX - M.x * Z, Y0 = CY - (M.y - M.h / 2) * Z;
const C = 0.5, SC = [800, 358]; // the computer's scale, and the middle of its screen on its plate

export default {
  id: "05",
  css: `${hallCss("#s05")}${tagCss("#s05")}
#s05 .vig { position: absolute; inset: 0; -webkit-mask-image: radial-gradient(ellipse 640px 372px at ${CX}px 566px, #000 58%, transparent 100%); mask-image: radial-gradient(ellipse 640px 372px at ${CX}px 566px, #000 58%, transparent 100%); }
#s05 .pw { position: absolute; left: ${X0}px; top: ${Y0}px; width: ${1600 * Z}px; height: ${1000 * Z}px; transform-origin: ${CX - X0}px ${CY - Y0}px; }
#s05 .plate-hall [class*="K-row"] { stroke-width: 0.85; }
#s05 .plate-hall .K-me, #s05 .plate-hall .K-tile { stroke-width: 1.3; }
#s05 .plate-hall .K-cab-a { stroke-width: 1.5; }
#s05 .plate-hall .K-cab-a g { stroke-width: 0.75; }
#s05 .plate-hall .L-con, #s05 .plate-hall .L-det { stroke-width: 0.7; } #s05 .plate-hall .L-main { stroke-width: 1.2; }
#s05 .pc { position: absolute; left: ${CX - SC[0] * C}px; top: ${CY - SC[1] * C}px; width: ${1600 * C}px; height: ${1000 * C}px; }
#s05 .pc .L-main { stroke-width: 4.4; } #s05 .pc .L-det { stroke-width: 2; }
#s05 .wash { position: absolute; left: ${CX - 310}px; top: ${CY - 174}px; width: 612px; height: 412px; border-radius: 30px; background: var(--bg); }
#s05 .x path { stroke-width: 5; stroke-linecap: round; }
#s05 .t { position: absolute; left: 120px; font: var(--display-w) 78px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s05 .t s { position: absolute; left: -6px; right: -10px; top: 46px; height: 5px; background: var(--link); border-radius: 3px; transform-origin: 0 50%; }
#s05 .n { position: absolute; left: 122px; font: italic var(--serif-w) 32px/1.25 var(--serif); color: var(--ink2); white-space: nowrap; }
#s05 .ask { position: absolute; left: 118px; top: 664px; font: var(--display-w) 108px/1 var(--display); color: var(--link); white-space: nowrap; }`,
  html(ctx) {
    return `<div class="vig" id="s05-vig"><div class="pw" id="s05-pw">${ctx.plate("hall")}</div></div>
<div class="wash" id="s05-wash"></div>
<div class="pc" id="s05-pc">${ctx.plate("computer")}</div>
<svg class="callouts x" viewBox="0 0 1920 1080"><path id="s05-x" pathLength="100" d="M${CX - 330},${CY + 236}L${CX + 330},${CY - 176}"/></svg>
${ctx.fig(3, "WHAT IS LEFT WITHOUT THE COMPUTER")}
<div class="t" style="top:262px" id="s05-a">a new computer<s id="s05-as"></s></div>
<div class="t" style="top:386px" id="s05-b">an ordinary process</div>
<div class="n" style="top:478px" id="s05-bn">one of the 233 on this machine</div>
<div class="n" style="top:530px" id="s05-c">and Linux shows it very little</div>
<div class="ask" id="s05-q">Who told Linux?</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.fade($$(".K-cab-b, .K-cab-c, .K-tile"), S, 0.01, 0, 0);
    k.fade($("#s05-vig"), S, 0.5);
    tl.fromTo($("#s05-pw"), { scale: 0.8 }, { scale: 1, duration: 1.6, ease: "expo.out" }, S);
    tl.fromTo($("#s05-pw"), { scale: 1 }, { scale: 1.03, duration: T - 1.6, ease: "none", immediateRender: false }, S + 1.6);
    const rows = $$("[class*='K-row']");
    tl.fromTo(rows, { opacity: 0.75 }, { opacity: 0.75, duration: 0.01 }, S);
    // the computer, and the stroke through it
    k.fade($("#s05-wash"), S, 0.3, 0, 0.86);
    k.drawPlate($("#s05-pc"), S + 0.02, 1.4, { mainSpread: 0.3, detSpread: 0.3 });
    k.rise($("#s05-a"), S + 0.1, { y: 16, dur: 0.5 });
    k.draw([$("#s05-x")], w("no") - 0.05, 0.6, 0, "power3.inOut");
    k.strike($("#s05-as"), w("new") - 0.05, 0.5, 0);
    const gone = w("just") - 0.15;
    tl.fromTo([$("#s05-pc"), $("#s05-x")], { opacity: 1 }, { opacity: 0, duration: 0.6, ease: "none", immediateRender: false }, gone);
    tl.fromTo($("#s05-wash"), { opacity: 0.86 }, { opacity: 0, duration: 0.7, ease: "none", immediateRender: false }, gone);
    tl.fromTo($("#s05-a"), { color: "var(--ink)", opacity: 1 }, { opacity: 0.45, duration: 0.6, ease: "none", immediateRender: false }, gone);
    k.rise($("#s05-b"), w("ordinary") - 0.15, { y: 18, dur: 0.6 });
    k.rise($("#s05-bn"), w("process") - 0.05, { y: 10, dur: 0.5 });
    // the booth closes
    const c = w("shows") - 0.1;
    k.fade($(".K-cab-a"), c, 0.4);
    k.draw($$(".K-cab-a path").filter((e) => !e.classList.contains("back")), c, 0.6, 0.7);
    k.rise($("#s05-c"), w("shows") - 0.1, { y: 10, dur: 0.5 });
    tl.fromTo(rows, { opacity: 0.75 }, { opacity: 0.2, duration: 1.0, ease: "none", immediateRender: false }, w("very") - 0.1);
    k.rise($("#s05-q"), w("who") - 0.1, { y: 26, dur: 0.6 });
    tl.fromTo($$("#s05-b, #s05-bn, #s05-c"), { opacity: 1 }, { opacity: 0.6, duration: 0.5, ease: "none", immediateRender: false }, w("who") - 0.1);
    k.pulseMeter(w("new") - 0.2, 2.0);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.seg.start + 0.1, vol: 0.14 }, { name: "pencil", at: ctx.word("no") - 0.05, vol: 0.24 }, { name: "lock", at: ctx.word("very") - 0.05, vol: 0.3 }, { name: "seal", at: ctx.word("who") - 0.05, vol: 0.22 }];
  },
};
