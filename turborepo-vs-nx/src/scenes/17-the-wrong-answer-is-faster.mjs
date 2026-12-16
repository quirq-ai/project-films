import { kit } from "./_motion.mjs";
import { CHANGE, REACHED, SEC, check, lengths, mem, note, should, stageCss, tag, term, town } from "./_stage.mjs";
const p = "s17";
const HALF = SEC.x + (5.7 / 2) * SEC.px;
export default {
  id: "17",
  css: `${stageCss("#s17")}
#s17 .tc { width: 638px; height: 150px; } #s17 .tc .tb { font-size: 18.4px; line-height: 1.5; padding: 12px 16px; }
#s17 .mk { position: relative; } #s17 .mk i { position: absolute; left: 0; right: 0; bottom: -3px; height: 3.4px; background: var(--link); transform-origin: 0 50%; }
#s17 .hf path { stroke: var(--link); stroke-width: 2.4; stroke-dasharray: 8 7; }
#s17 .hft { left: ${HALF}px; top: 650px; font: italic var(--serif-w) 30px/1 var(--serif); color: var(--link); }`,
  html(ctx) {
    return `${ctx.fig(13, "LOCAL RUN, THE MIDDLE OF SEVEN")}<div class="ttl">The wrong answer is faster</div>
${town(ctx, p, { smoke: ["tax"], lit: ["tax"], reach: REACHED, copies: true, lists: true, blue: CHANGE, flag: 21 })}${tag(p, 120)}${mem(p, 11)}${should(p)}
${note(p, "n1", "TURBOREPO’S WRONG ANSWER, TOO:<br>0.7 SECONDS, AND 3.3 FOR THE RIGHT ONE")}
<div class="tool2" style="left:1174px">Nx</div>
${term(p, "x", "left:1172px;top:478px", "nx run-many -t build", 'NX   Successfully ran target build for 12 projects\nNx read the output from the cache instead of running\nthe command for <span class="mk">11 out of 12 tasks<i id="s17-u1"></i></span>.')}
${check(p, "ok", "left:1766px;top:416px")}
${lengths(p, [["b1", 686, "6 built, the lamp costs 121", 5.7], ["b2", 757, "1 built, the lamp costs 120", 1.5]])}
<div class="st hf" id="s17-hf"><svg viewBox="0 0 1600 1000" fill="none"><path d="M${HALF},688V${SEC.y}"/></svg></div><div class="abs hft" id="s17-hft"><span style="display:block;transform:translateX(-50%)">half the time</span></div>`;
  },
  motion: kit(function (tl, S, T, k, seg, el) {
    X.smoke([["tax", S - 5]]);
    k.rise([$(".tool2"), X.id("x")], S + 0.1, { y: 22, dur: 0.6 });
    // the same ending as before
    tl.fromTo(X.id("u1"), { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "power2.inOut" }, w("eleven") - 0.1);
    X.hop(["money", "colors", "dates", "price", "button", "calendar", "product", "cart", "receipt", "delivery", "shop"], w("eleven"), 0.6);
    X.check("ok", w("success") - 0.1);
    X.swing(w("lamp") + 0.1, -3);
    k.rise(X.id("should"), w("hundred") - 0.1, { y: -10, dur: 0.5 });
    // two lengths on one scale, the same as in 07
    k.fade([X.id("ax"), ...$$(".bl")], S + 0.5, 0.6);
    const q = w("answer") - 0.1;
    tl.fromTo(X.id("b1"), { scaleX: 0 }, { scaleX: 1, duration: 5.7 / 4.4, ease: "none" }, q);
    tl.fromTo(X.id("b2"), { scaleX: 0 }, { scaleX: 1, duration: 1.5 / 4.4, ease: "none" }, q);
    k.fade(X.id("b1s"), q + 5.7 / 4.4, 0.25);
    k.fade(X.id("b2s"), q + 1.5 / 4.4, 0.25);
    X.note("n1", q - 0.2);
    const h = w("less") - 0.1;
    k.fade(X.id("hf"), h, 0.35); k.rise(X.id("hft"), h, { y: -10, dur: 0.45 });
  }),
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("success"), vol: 0.3 }, { name: "tick", at: ctx.word("comes"), vol: 0.45 }];
  },
};
