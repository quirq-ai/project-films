// 13 · Someone else still uses the files. The same stage, dev's column empty. release's four
// lines light up one after another, all the way to the same four crates; what dev gave up is
// written where its claims were.
import { FILES, MODEL, bookCss, claimAt, ledger, quay, rowY, stageCss, strand } from "./_stage.mjs";

export default {
  id: "13",
  css: `${stageCss("#s13")}${bookCss("#s13")}
#s13-release-x { opacity: 0; }
#s13-dev-im { opacity: .45; }
#s13 .cords .hot { stroke-width: 6.5; opacity: .38; }
#s13 .gone { position: absolute; font: italic var(--serif-w) 27px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s13 [id^="s13-dev-u"], #s13 [id^="s13-dev-s"], #s13 [id^="s13-dev-o"] { display: none; }
#s13 #s13-dev-sum { display: block; }
#s13 .un { position: absolute; left: 1646px; top: 342px; width: 116px; height: 40px; border: 2.6px solid var(--ink); border-radius: 8px; }`,
  html(ctx) {
    const hot = FILES.map((f, i) => `<path class="hot" pathLength="100" id="s13-h${i}" d="${strand(i, "release")}"/>`).join("");
    return `${ctx.fig(11, MODEL)}
<div class="ttl">Still used by release</div>
${quay(ctx, "s13", { has: "4 files + 8 links of 71 bytes" })}
${ledger(ctx, "s13", { release: true, rows: 17 }).replace(/(id="s13-dev-sum"[^>]*>)[\d,]+/, "$10")}
<svg class="cords" viewBox="0 0 1600 1000">${hot}</svg>
<i class="un" id="s13-un"></i>
${FILES.map((f, i) => `<div class="gone" id="s13-g${i}" style="left:${claimAt(i, "dev")[0] - 4}px;top:${rowY(i) - 20}px">given up</div>`).join("")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    k.rise($(".ttl"), S + 0.05, { y: 16, dur: 0.5 });
    tl.fromTo($("#s13-un"), { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1, duration: 0.35, ease: "power2.out" }, w("other") - 0.05);
    for (let i = 0; i < 4; i++) {
      k.draw([$("#s13-h" + i)], w("uses") - 0.15 + i * 0.3, 1.0, 0, "power2.inOut");
      k.rise($("#s13-g" + i), w("give") - 0.15 + i * 0.07, { y: 6, dur: 0.35 });
    }
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("uses") - 0.15, vol: 0.2 }];
  },
};
