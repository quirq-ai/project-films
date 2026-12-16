import { kit } from "./_motion.mjs";
import { mem, note, stageCss, tag, town } from "./_stage.mjs";
const p = "s05";
// Both tools get the same card: the same size, the same type, the same rows, at the same moment.
const card = (id, x, name, ver, again) => `<div class="tw" id="${p}-${id}" style="left:${x}px;height:430px"><div class="nm2">${name}</div><div class="ver">${ver}</div><div class="hr" style="top:92px"></div>
<div class="rl1" style="top:114px">first time</div><div class="big" style="top:138px"><b id="${p}-${id}1">0</b> built</div>
<div class="hr" style="top:228px"></div>
<div class="rl1" style="top:250px">nothing changed, so</div><div class="big" style="top:274px"><span id="${p}-${id}2"><b>0</b> built</span></div><div class="sec" id="${p}-${id}3" style="top:362px">${again}</div></div>`;
export default {
  id: "05",
  css: `${stageCss("#s05")}
#s05 .rl1 { position: absolute; left: 26px; font: italic var(--serif-w) 27px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s05 .big { position: absolute; left: 24px; font: var(--display-w) 58px/1.2 var(--display); color: var(--ink); white-space: nowrap; } #s05 .big b { font-weight: var(--display-w); font-variant-numeric: tabular-nums; }
#s05 .sec { position: absolute; left: 26px; font: 500 22px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }`,
  html(ctx) {
    return `${ctx.fig(3, "LOCAL RUN")}<div class="ttl">Build once, keep a copy</div>
${town(ctx, p, { smoke: true, lit: true, copies: true, flag: 20 })}${tag(p, 120)}${mem(p, 0)}
${note(p, "n1", "TURBOREPO 2.11.7, NX 23.2.1, LOCAL RUN.<br>THE NEWEST SOURCE, 2.11.15 AND<br>24.1.1, SAYS THE SAME")}
${card("t", 1010, "Turborepo", "2.11.7", "done in 0.01 seconds")}${card("x", 1422, "Nx", "23.2.1", "done in 0.6 seconds")}`;
  },
  motion: kit(function (tl, S, T, k, seg, el) {
    const ALL = ["tax", "money", "colors", "dates", "price", "button", "calendar", "product", "cart", "receipt", "delivery", "shop"];
    k.rise([$("#s05-t"), $("#s05-x")], S + 0.1, { y: 26, dur: 0.7 });
    X.note("n1", S + 0.5);
    // all twelve, from the foot to the top
    const b = w("build") - 0.05, stop = w("nothing") - 0.15;
    ALL.forEach((id, i) => { X.light(id, b + i * 0.085); X.dark(id, stop + (i % 4) * 0.05, 0.5); });
    X.smoke(ALL.map((id, i) => [id, b + i * 0.085, stop + (i % 4) * 0.05]));
    k.counter(b, "BUILT", 12, 1.1);
    for (const c of ["t1", "x1"]) k.countUp(X.id(c), b, 1.1, 0, 12);
    // a copy of each
    X.keep(ALL, w("copy") - 0.25, 0.75);
    // nothing changed, nothing built, everything from memory
    const z = w("nothing", 1) - 0.1;
    k.counter(z, "BUILT", 0, 0.8);
    k.rise([X.id("t2"), X.id("x2")], z, { y: 14, dur: 0.5 });
    k.rise([X.id("t3"), X.id("x3")], z + 0.4, { y: 12, dur: 0.5 });
    X.hop(ALL, w("copies") - 0.1, 0.7);
    X.mem(w("copies"), 0, 12, 1.1);
  }),
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("copy"), vol: 0.28 }, { name: "tick", at: ctx.word("memory"), vol: 0.45 }];
  },
};
