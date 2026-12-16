// 21 · The answer, on the opening's own case: one project, one delete (lab 6). The two records
// are named, joined, and one of them is deleted; the crates have not moved. When the voice ends
// the picture steps back and leaves room for the series' closing row.
import { BOOK, MODEL, TOTAL, bookCss, ledger, quay, stageCss } from "./_stage.mjs";
import { closeCss, closeHtml } from "./_close.mjs";

export default {
  id: "21",
  css: `${stageCss("#s21")}${bookCss("#s21")}${closeCss("#s21")}
#s21 .all { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: 960px 190px; }
#s21 .as { position: absolute; top: 822px; text-align: center; font: italic var(--serif-w) 54px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s21 .as span { position: relative; display: inline-block; }
#s21 .as u { position: absolute; left: -10px; right: -10px; top: 31px; height: 4.5px; background: var(--ink); transform-origin: 0 50%; }
#s21 .hd { display: none; }
#s21 .jo { position: absolute; left: 470px; top: 378px; font: italic var(--serif-w) 38px/1 var(--serif); color: var(--ink); white-space: nowrap; }`,
  html(ctx) {
    return `<div id="s21-fig">${ctx.fig(18, MODEL)}</div>
<div class="all" id="s21-all">
<div class="ttl">Every push is written down twice</div>
<div class="as" id="s21-a0" style="left:130px;width:904px"><span>as files</span></div>
<div class="as" id="s21-a1" style="left:${BOOK.x}px;width:${BOOK.w}px"><span>as rows<u id="s21-ax"></u></span></div>
${quay(ctx, "s21", { labels: false, has: "", head: false })}
<div class="jo" id="s21-j0">joined by a digest</div>
<div class="jo" id="s21-j1">waiting for garbage collection</div>
${ledger(ctx, "s21", { dev: true, rows: 15 })}
</div>
${closeHtml("s21")}
<i id="s21-cue" hidden data-sum="${TOTAL}"></i>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const sum = Number($("#s21-cue").dataset.sum);
    // the disk, still full; the ledger's page is blank
    k.drawPlate($("#s21-quay"), S, 1.2, { mainSpread: 0.3 });
    k.drawPlate($("#s21-book"), S, 1.6, { mainSpread: 0.3, detSpread: 0.4 });
    k.fade($("#s21-page"), S, 0.3);
    k.fade($("#s21-fig"), S + 0.2, 0.4);
    k.rise($(".ttl"), w("writes") - 0.1, { y: 16, dur: 0.5 });
    k.pulseMeter(w("twice") - 0.1);
    k.rise($("#s21-a0"), w("as") - 0.1, { y: 14, dur: 0.45 });
    // the second record is written
    const r = w("as", 1) - 0.1;
    k.rise($("#s21-a1"), r, { y: 14, dur: 0.45 });
    k.fade([$("#s21-th"), $("#s21-tb"), $("#s21-dev"), $("#s21-dev-im"), $("#s21-sl"), $("#s21-dev-sum"), $("#s21-rows")], r, 0.35);
    for (let i = 0; i < 4; i++) k.fade([$("#s21-f" + i), $("#s21-b" + i)], r + 0.1 + i * 0.1, 0.3);
    // joined, file by file
    const j = w("joined") - 0.15;
    for (let i = 0; i < 4; i++) {
      const t = j + i * 0.12;
      k.pop($("#s21-dev-o" + i), t, { from: 0.2, dur: 0.35 });
      tl.fromTo($("#s21-dev-u" + i), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.3, ease: "power2.out" }, t);
      k.draw([$("#s21-dev-s" + i)], t + 0.05, 0.9, 0, "power2.inOut");
    }
    k.rise($("#s21-j0"), w("digest") - 0.5, { y: 10, dur: 0.45 });
    // the rows are deleted: the same gesture as in 12 and 14
    const g = w("deleted") + 0.2;
    k.strike($("#s21-dev-x"), w("deleted") - 0.05, 0.4);
    tl.fromTo($("#s21-j0"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, g);
    for (let i = 0; i < 4; i++) {
      const t = g + i * 0.12;
      tl.fromTo($("#s21-dev-u" + i), { opacity: 1, x: 0 }, { opacity: 0, x: -14, duration: 0.35, ease: "power2.in", immediateRender: false }, t);
      tl.fromTo($("#s21-dev-s" + i), { strokeDashoffset: 0 }, { strokeDashoffset: 101, duration: 0.7, ease: "power2.inOut", immediateRender: false }, t + 0.1);
      tl.fromTo($("#s21-dev-o" + i), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, t + 0.7);
    }
    k.countUp($("#s21-dev-sum"), g + 0.2, 0.9, sum, 0);
    k.countUp($("#s21-rn"), g, 0.8, 15, 10);
    k.strike($("#s21-ax"), w("rows", 1) - 0.1, 0.45);
    k.rise($("#s21-j1"), w("wait") - 0.1, { y: 10, dur: 0.45 });
    // the picture steps back, and the closing row takes the space below it
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s21-all"), { scale: 1 }, { scale: 0.68, duration: 1.1, ease: "power2.inOut" }, end - 0.35);
    tl.fromTo($("#s21-fig"), { x: 0 }, { x: 269, duration: 1.1, ease: "power2.inOut" }, end - 0.35); // it stays over its title
    k.rise($("#s21-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s21-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s21-credit"), end + 0.8, { y: 12, dur: 0.8 });
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("as"), vol: 0.2 }, { name: "keys", at: ctx.word("as", 1), vol: 0.18 }, { name: "pencil", at: ctx.word("deleted") - 0.05, vol: 0.2 }, { name: "bell", at: ctx.word("wait"), vol: 0.16 }];
  },
};
