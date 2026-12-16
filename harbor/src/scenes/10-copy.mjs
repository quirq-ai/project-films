// 10 · A copy is only more rows. release's column fills: the image's name, four claims, four
// lines to the very same crates. The counter does move, by 284 bytes, so the reason stands under
// it at that moment: four more links, and nothing of the image.
import { MODEL, bookCss, ledger, quay, stageCss } from "./_stage.mjs";

export default {
  id: "10",
  css: `${stageCss("#s10")}${bookCss("#s10")}
#s10 .why { position: absolute; right: 86px; top: 206px; text-align: right; font: 500 19px/1.5 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink); white-space: nowrap; }
#s10 .slot { position: absolute; left: 1640px; top: 352px; width: 128px; height: 46px; border: 2px dashed var(--con); border-radius: 6px; }`,
  html(ctx) {
    return `${ctx.fig(8, MODEL)}
<div class="ttl">A copy is only more rows</div>
${quay(ctx, "s10", { has: "4 files + 4 links of 71 bytes" })}
<div class="has" id="s10-has8">4 files + 8 links of 71 bytes</div>
${ledger(ctx, "s10", { release: true, rows: 22 })}
<div class="slot" id="s10-slot"></div>
<div class="foot" id="s10-foot"><div>7 more rows: the repository,</div><div>the image, its tag, 4 claims</div></div>
<div class="why" id="s10-why">+284 BYTES OF LINKS,<br>0 OF THE IMAGE</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    k.rise($(".ttl"), S + 0.05, { y: 16, dur: 0.5 });
    k.fade([$("#s10-dev-x"), $("#s10-release-x")], S, 0.01, 0, 0);
    // the empty column waits, then takes its name
    k.fade($("#s10-slot"), S + 0.2, 0.5);
    tl.fromTo($("#s10-slot"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w("release") - 0.15);
    k.rise($("#s10-release"), w("release") - 0.1, { y: 8, dur: 0.4 });
    k.rise($("#s10-release-im"), w("release") + 0.2, { y: 8, dur: 0.4 });
    // a few rows
    const a = w("adds") - 0.1;
    for (let i = 0; i < 4; i++) {
      const t = a + i * 0.17;
      k.pop($("#s10-release-o" + i), t, { from: 0.2, dur: 0.35 });
      tl.fromTo($("#s10-release-u" + i), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.35, ease: "power2.out" }, t + 0.05);
      k.draw([$("#s10-release-s" + i)], t + 0.1, 0.95, 0, "power2.inOut");
    }
    k.countUp($("#s10-rn"), a, 0.9, 15, 22);
    k.rise($("#s10-foot"), w("few") - 0.1, { y: 8, dur: 0.4 });
    k.countUp($("#s10-release-sum"), a + 0.2, 1.1, 0, 49675604);
    k.fade($("#s10-release-sum"), a + 0.1, 0.3);
    // the counter moves, and says why
    const c = w("stores") - 0.15;
    k.counter(S, "BYTES ON THE DISK", 49675888, 0.1);
    k.counter(c, "BYTES ON THE DISK", 49676172, 0.6);
    k.rise($("#s10-why"), c, { y: 10, dur: 0.4 });
    tl.fromTo($("#s10-has"), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none" }, c);
    tl.fromTo($("#s10-has8"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, c + 0.1);
  },
  sfx(ctx) {
    return [{ name: "keys", at: ctx.word("adds") - 0.1, vol: 0.2 }, { name: "pencil", at: ctx.word("adds"), vol: 0.16 }, { name: "tick", at: ctx.word("stores") - 0.15, vol: 0.22 }];
  },
};
