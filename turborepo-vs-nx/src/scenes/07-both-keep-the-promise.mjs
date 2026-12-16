import { kit } from "./_motion.mjs";
import { CHANGE, REACHED, check, lengths, mem, note, stageCss, tag, term, town } from "./_stage.mjs";
const p = "s07";
export default {
  id: "07",
  css: `${stageCss("#s07")}
#s07 .tc { width: 392px; height: 182px; } #s07 .tc .tb { font-size: 15.5px; line-height: 1.5; padding: 11px 13px; }`,
  html(ctx) {
    return `${ctx.fig(5, "LOCAL RUN")}<div class="ttl">Both keep the promise</div>
${town(ctx, p, { smoke: REACHED, lit: REACHED, reach: REACHED, copies: true, blue: CHANGE, flag: 21 })}${tag(p, 120)}${mem(p, 0)}
${note(p, "n1", "THE MIDDLE OF SEVEN RUNS ON THIS MAC.<br>REAL BUILDS TAKE LONGER,<br>AND THE GAP MATTERS LESS")}
<div class="tool2" style="left:1012px">Turborepo</div><div class="tool2" style="left:1420px">Nx</div>
${term(p, "t", "left:1010px;top:478px", "turbo run build", "Tasks:    12 successful, 12 total\nCached:    6 cached, 12 total")}
${term(p, "x", "left:1418px;top:478px", "nx run-many -t build", "NX   Successfully ran target build\nfor 12 projects\nNx read the output from the cache\ninstead of running the command for\n6 out of 12 tasks.")}
${check(p, "c1", "left:1350px;top:416px")}${check(p, "c2", "left:1766px;top:416px")}
${lengths(p, [["b1", 686, "Turborepo", 3.3], ["b2", 757, "Nx", 5.7]])}`;
  },
  motion: kit(function (tl, S, T, k, seg, el) {
    const SIX = ["tax", "price", "product", "cart", "receipt", "shop"], REST = ["money", "colors", "dates", "button", "calendar", "delivery"];
    k.rise([$$(".tool2")[0], X.id("t"), $$(".tool2")[1], X.id("x")], S + 0.1, { y: 22, dur: 0.6 });
    tl.fromTo(SIX.map((id) => X.id("cp-" + id)), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    // six built
    const b = w("six") - 0.12;
    SIX.forEach((id, i) => X.light(id, b + i * 0.09));
    X.smoke(SIX.map((id, i) => [id, b + i * 0.09]));
    k.counter(b, "BUILT", 6, 0.8);
    X.check("c1", w("right") - 0.05); X.check("c2", w("right") - 0.05);
    // six from memory
    const m = w("six", 1) - 0.1;
    X.hop(REST, m, 0.4);
    X.mem(m, 0, 6, 0.8);
    X.keep(SIX, m + 0.2, 0.4);
    // the only judge
    X.price(120, 121, w("hundred") - 0.02);
    // two lengths on one scale
    const q = w("Turborepo");
    X.note("n1", q - 0.1);
    k.fade([X.id("ax"), ...$$(".bl")], S + 0.4, 0.6);
    tl.fromTo(X.id("b1"), { scaleX: 0 }, { scaleX: 1, duration: 3.3 / 4.4, ease: "none" }, q + 0.15);
    tl.fromTo(X.id("b2"), { scaleX: 0 }, { scaleX: 1, duration: 5.7 / 4.4, ease: "none" }, q + 0.15);
    k.fade(X.id("b1s"), q + 0.15 + 3.3 / 4.4, 0.25);
    k.fade(X.id("b2s"), q + 0.15 + 5.7 / 4.4, 0.25);
  }),
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("right"), vol: 0.3 }, { name: "tick", at: ctx.word("hundred"), vol: 0.6 }];
  },
};
