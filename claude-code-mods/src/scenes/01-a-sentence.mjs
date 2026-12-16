// 01 · A sentence is not a lock. The team's work is an iron-bound chest. Where a padlock should
// hang on its hasp there is a paper tag: the rule, as one line of a CLAUDE.md. The lid lifts all
// the same, and the tag hangs there unharmed. Then the film's question.

import { stageCss, act, pick, tag, GEO } from "./_stage.mjs";
import { CX, STAPLE, STEPS } from "../../assets/plates/src/chest-geo.mjs";

export default {
  id: "01",
  css: `${stageCss("#s01")}
#s01 .stg .K-bodyd, #s01 .stg .K-irond, #s01 .stg .K-lockplated, #s01 .stg [class*="K-lid"][class$="d"], #s01 .stg .K-groundd { color: var(--ink2); }
#s01 .stg .dark { fill: var(--ink); }
#s01 .big { position: absolute; left: 116px; top: 318px; font: var(--display-w) 138px/0.98 var(--display); color: var(--ink); white-space: nowrap; }
#s01 .qu { position: absolute; left: 120px; top: 648px; font: var(--display-w) 70px/1.08 var(--display); color: var(--ink); white-space: nowrap; }
#s01 .say { position: absolute; left: 120px; font: italic var(--serif-w) 58px/1 var(--serif); color: var(--ink2); white-space: nowrap; }`,
  html(ctx) {
    const p = ctx.plate("chest"), keys = (ks) => ks.map((k) => pick(p, k)).join("\n");
    return `${ctx.fig(1, "WHAT A RULE FOR CLAUDE IS")}
<svg class="stg plate-svg" viewBox="0 0 1920 1080"><g transform="translate(${GEO.OX} ${GEO.OY})">
<g id="s01-chest">${keys(["ground", "groundd", "body", "bodyw", "bodyd", "iron", "irond", "lockplate", "lockplated"])}</g>
${Array.from({ length: STEPS }, (_, i) => `<g class="lid" id="s01-lid${i}">${keys([`lid${i}a`, `lid${i}b`, `lid${i}d`])}</g>`).join("\n")}
${keys(["staple"])}
${Array.from({ length: STEPS }, (_, i) => `<g class="hasp" id="s01-hasp${i}">${keys([`lid${i}h`])}</g>`).join("\n")}
${tag("s01-tag", CX, STAPLE - 8, { w: 452, h: 166, len: 38, lines: [["t1", 46, "CLAUDE.md, EXAMPLE"], ["t2", 92, "Never overwrite"], ["t2", 137, "the team's work."]] })}
<text class="lab" id="s01-nm" x="${CX}" y="${GEO.G + 34}" text-anchor="middle">THE TEAM'S WORK</text>
</g></svg>
<div class="ttl" id="s01-t">You tell Claude</div>
<div class="say" id="s01-r" style="top:372px">It reads that, and it tries.</div>
<div class="big" id="s01-b">A sentence<br>is not a lock.</div>
<div class="qu" id="s01-q">What if you could change<br>the tool itself?</div>`;
  },
  motion: act(function (tl, S, T, k, seg, el, M) {
    const { $, $$, w, mv, set, show, hide } = M;
    const N = 10;
    M.fig();
    // the chest is drawn, with its lid shut
    const body = $("#s01-chest"), lid = $("#s01-lid0"), hasp = $("#s01-hasp0");
    tl.fromTo([body, lid, hasp, $(".K-staple")], { opacity: 0 }, { opacity: 1, duration: 0.55, ease: "none" }, S + 0.02);
    k.draw($$("#s01-chest path, #s01-chest line, #s01-chest rect, #s01-lid0 path, #s01-lid0 line"), S + 0.02, 0.7, 0.5);
    k.fade($("#s01-nm"), S + 0.5, 0.4);
    for (let i = 1; i < N; i++) tl.fromTo([$("#s01-lid" + i), $("#s01-hasp" + i)], { opacity: 0 }, { opacity: 0, duration: 0.01, ease: "none" }, S);
    k.rise($("#s01-t"), S + 0.12, { y: 14, dur: 0.5 });
    // the rule, on a paper tag where the lock should be
    const tg = $("#s01-tag");
    M.sway(tg, w("never") - 0.3, 6, true);
    k.counter(S + 0.02, "RULES", 0, 0.01); M.count(w("never"), 1, 0.3);
    M.rise($("#s01-r"), w("It") - 0.15, 12);
    hide(["#s01-r", "#s01-t"].map($), w("But") - 0.05, 0.2);
    k.rise($("#s01-b"), w("sentence") - 0.3, { y: 22, dur: 0.6 });
    // and the lid lifts all the same
    const t0 = w("not") - 0.05;
    for (let i = 1; i < N; i++) {
      const t = t0 + i * 0.05;
      tl.fromTo([$("#s01-lid" + i), $("#s01-hasp" + i)], { opacity: 0 }, { opacity: 1, duration: 0.01, ease: "none", immediateRender: false }, t);
      tl.fromTo([$("#s01-lid" + (i - 1)), $("#s01-hasp" + (i - 1))], { opacity: 1 }, { opacity: 0, duration: 0.01, ease: "none", immediateRender: false }, t + 0.012);
    }
    k.counter(w("lock") - 0.05, "LOCKS", 0, 0.1);
    k.pulseMeter(w("lock"), 1.2);
    k.rise($("#s01-q"), w("What") - 0.1, { y: 18, dur: 0.6 });
  }),
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("never"), vol: 0.22 }, { name: "page", at: ctx.word("not"), vol: 0.24 }, { name: "seal", at: ctx.word("not") + 0.5, vol: 0.22 }];
  },
};
