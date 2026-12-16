// 07 · So it is written again, as rows. The ledger opens beside the quay, where it stays. Its
// rows fill on "rows", the four claims in dev's column on "claims", and the lines run from each
// claim to its crate on "joins": the same digest stands at both ends.
import { FILES, MODEL, bookCss, ledger, quay, stageCss } from "./_stage.mjs";

export default {
  id: "07",
  css: `${stageCss("#s07")}${bookCss("#s07")}
#s07 .foot b { color: var(--link); font-weight: 500; }
#s07 .ud { position: absolute; height: 3px; background: var(--ink); transform-origin: 0 50%; }`,
  html(ctx) {
    const marks = FILES.map((f, i) => `<i class="ud" id="s07-m${i}" style="left:1118px;top:${410 + 44 * i + 29}px;width:144px"></i><i class="ud" id="s07-t${i}" style="left:${f.cx - 66}px;top:760px;width:132px"></i>`).join("");
    return `${ctx.fig(6, MODEL)}
<div class="ttl">Written again, as rows</div>
${quay(ctx, "s07")}
${ledger(ctx, "s07", { rows: 15, sums: false })}${marks}
<div class="foot" id="s07-foot"><div id="s07-n0">repository 1 &nbsp;artifact 1 &nbsp;tag 1</div><div id="s07-n1">blob 4 &nbsp;artifact_blob 4</div><div id="s07-n2"><b>project_blob 4: the claims</b></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.rise($(".ttl"), S + 0.05, { y: 16, dur: 0.5 });
    // the book
    tl.fromTo($("#s07-page"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S + 0.15);
    k.drawPlate($("#s07-book"), S, 2.4, { mainSpread: 0.2, detSpread: 0.5 });
    k.fade($("#s07-hdb"), w("second") - 0.2, 0.4);
    // the rows
    const r = w("rows") - 0.1;
    k.fade([$("#s07-th"), $("#s07-tb")], S + 1.5, 0.4);
    k.rise($("#s07-dev"), r - 0.5, { y: 8, dur: 0.4 });
    k.rise($("#s07-dev-im"), r - 0.25, { y: 8, dur: 0.4 });
    k.fade($("#s07-dev-x"), S, 0.01, 0, 0);
    for (let i = 0; i < 4; i++) k.rise([$("#s07-f" + i), $("#s07-b" + i)], r + i * 0.2, { y: 8, dur: 0.4 });
    k.fade($("#s07-rows"), r - 0.1, 0.3);
    k.countUp($("#s07-rn"), r, 1.2, 0, 15);
    k.rise([$("#s07-n0"), $("#s07-n1")], r + 0.3, { y: 8, dur: 0.4, stagger: 0.25 });
    // the claims, then the lines that join them to the crates
    k.rise($("#s07-n2"), w("claims") - 0.1, { y: 8, dur: 0.4 });
    for (let i = 0; i < 4; i++) {
      k.pop($("#s07-dev-o" + i), w("dev") - 0.1 + i * 0.16, { from: 0.2, dur: 0.4 });
      tl.fromTo($("#s07-dev-u" + i), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.35, ease: "power2.out" }, w("uses") - 0.12 + i * 0.16);
    }
    k.draw($$("#s07-cords path"), w("joins") - 0.1, 1.2, 0.5, "power2.inOut");
    k.strike($$(".ud"), w("digest") - 0.15, 0.5, 0.05);
  },
  sfx(ctx) {
    return [{ name: "page", at: ctx.seg.start + 0.1, vol: 0.24 }, { name: "keys", at: ctx.word("rows"), vol: 0.2 }, { name: "tick", at: ctx.word("uses") - 0.1, vol: 0.2 }, { name: "pencil", at: ctx.word("joins") - 0.1, vol: 0.2 }];
  },
};
