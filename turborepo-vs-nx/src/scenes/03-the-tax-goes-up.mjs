import { kit } from "./_motion.mjs";
import { stageCss, tag, town } from "./_stage.mjs";
const p = "s03";
export default {
  id: "03",
  css: `${stageCss("#s03")}
#s03 .pg { position: absolute; left: 1010px; top: 462px; width: 800px; height: 186px; background: var(--surface); border: 2.4px solid var(--ink); border-radius: 8px; }
#s03 .pg b { position: absolute; left: 22px; top: -19px; padding: 4px 13px 5px; background: var(--ink); color: var(--surface); font: 600 23px/1.2 "JetBrains Mono", monospace; border-radius: 3px; }
#s03 .pg b::after { content: ""; position: absolute; inset: 0; border-radius: 3px; background: var(--link); opacity: var(--chg, 0); z-index: -1; }
#s03 .pg .path { position: absolute; right: 24px; top: 17px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: .5px; color: var(--muted); }
#s03 .pg .code { position: absolute; left: 34px; top: 78px; font: 500 52px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
#s03 .num { position: absolute; left: ${34 + 19 * 31.2}px; top: 78px; font: 600 52px/1 "JetBrains Mono", monospace; white-space: pre; } #s03 #s03-v20 { color: var(--ink); } #s03 #s03-v21 { color: var(--link); }
#s03 .sum { position: absolute; left: 1044px; font: var(--display-w) 66px/1 var(--display); color: var(--ink); white-space: nowrap; font-variant-numeric: lining-nums; }
#s03 .sum i { font: italic var(--serif-w) 30px/1 var(--serif); color: var(--ink2); margin-left: 24px; } #s03 .sum.b, #s03 .sum.b i { color: var(--link); }
#s03 .must { left: 1150px; top: 270px; font: italic var(--serif-w) 42px/1.1 var(--serif); color: var(--link); }
#s03 .must b { font: var(--display-w) 74px/1 var(--display); margin-left: 6px; }`,
  html(ctx) {
    return `${ctx.fig(2, "A SHOP, DRAWN AS A TOWN")}<div class="ttl">The tax goes up</div>
${town(ctx, p, { reach: ["tax"], pick: ["tax"], flag: 20 })}${tag(p, 120)}
<div class="pg" id="s03-pg"><b id="s03-tab">tax</b><span class="path">packages/tax/src/index.js</span><div class="code">export const TAX =   ;</div><div class="num" id="s03-v20" data-layout-allow-overlap>20</div><div class="num" id="s03-v21" data-layout-allow-overlap>21</div></div>
<svg class="callouts" viewBox="0 0 1920 1080"><path id="s03-ring" pathLength="100" d="M${1012 + 34 + 19 * 31.2 - 3},607H${1012 + 34 + 21 * 31.2 + 3}" style="stroke-width:5"/></svg>
<div class="sum" id="s03-s1" style="top:690px">100 + 20% = 120</div><div class="sum b" id="s03-s2" style="top:778px">100 + 21% = 121</div>
<div class="abs must" id="s03-must">must now cost <b>121</b></div>`;
  },
  motion: kit(function (tl, S, T, k, seg, el) {
    // the tax in force goes up its pole, and its one line of code is there to read
    tl.fromTo(X.id("flag"), { y: 108, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, S + 0.15);
    k.rise($("#s03-pg"), S + 0.25, { y: 26, dur: 0.7 });
    // from twenty to twenty-one: in the code and on the flag at the same moment
    const c = w("twentyone") - 0.02;
    X.flag(c);
    tl.fromTo("#s03-v20", { opacity: 1, y: 0 }, { opacity: 0, y: -22, duration: 0.22, ease: "power2.in", immediateRender: false }, c - 0.05);
    tl.fromTo("#s03-v21", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.45, ease: "back.out(1.8)" }, c + 0.13);
    k.draw([$("#s03-ring")], w("One") - 0.05, 0.6, 0);
    X.reach("tax", w("one", 1) - 0.05);
    X.unpick("tax", S);
    tl.fromTo("#s03-tab", { "--chg": 0 }, { "--chg": 1, duration: 0.3, ease: "none" }, w("one", 1) - 0.05);
    // the lamp, and its price
    const L = w("lamp") - 0.1;
    // the fade has its own curve: on a bouncing one the tag would dim and brighten again
    tl.fromTo("#s03-tagw #s03-tag", { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, L);
    tl.fromTo("#s03-tagw #s03-tag", { y: -260 }, { y: 0, duration: 0.75, ease: "back.out(1.2)" }, L);
    k.draw([$("#s03-string")], L + 0.45, 0.4, 0);
    X.swing(L + 0.7, -2.6);
    k.rise($("#s03-s1"), w("hundred") - 0.1, { y: 18, dur: 0.6 });
    k.rise($("#s03-must"), w("must") - 0.05, { y: 16, dur: 0.6 });
    k.rise($("#s03-s2"), w("must") + 0.15, { y: 18, dur: 0.6 });
  }),
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("twentyone"), vol: 0.6 }, { name: "seal", at: ctx.word("lamp") + 0.18, vol: 0.28 }];
  },
};
