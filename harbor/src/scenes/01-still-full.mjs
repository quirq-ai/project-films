// 01 · The question, in one picture. The registry's page at the right, the disk at the left, the
// two readings in one size on one line. The image is struck on "deleted", the page's number is
// written on "nothing", and the disk's number has not moved since the first second.
import { BOOK, COL, MODEL, n, quay, stageCss } from "./_stage.mjs";

const DISK = 49675888; // lab 6: the same before and after the delete
const TOP = 376;
export default {
  id: "01",
  css: `${stageCss("#s01")}
#s01 .page { position: absolute; left: ${BOOK.x}px; top: ${BOOK.y}px; width: ${BOOK.w}px; height: ${BOOK.h}px; background: var(--surface); }
#s01 .plate-ledger .L-det { display: none; }
#s01 .cp { position: absolute; top: 354px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
#s01 .cp b { font-weight: 700; color: var(--ink); }
#s01 .num { position: absolute; top: ${TOP}px; display: flex; align-items: baseline; gap: 18px; white-space: nowrap; color: var(--ink); }
#s01 .num b { font: var(--display-w) 136px/1 var(--display); font-variant-numeric: tabular-nums; }
#s01 .num i { font: italic var(--serif-w) 42px/1 var(--serif); color: var(--ink2); }
#s01 .un { position: absolute; left: 120px; top: ${TOP + 142}px; width: 482px; height: 5px; background: var(--ink); border-radius: 3px; transform-origin: 0 50%; }
#s01 .slot { position: absolute; left: ${COL.file}px; top: ${TOP + 116}px; width: 96px; height: 3px; background: var(--con); }
#s01 .ru { position: absolute; left: ${COL.file}px; top: 596px; width: 644px; height: 2px; background: var(--line); }
#s01 .nm { position: absolute; left: ${COL.file}px; top: 640px; font: 500 40px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s01 .nm u { position: absolute; left: -10px; right: -10px; top: 19px; height: 4px; background: var(--ink); transform-origin: 0 50%; }
#s01 .dl { position: absolute; left: ${COL.file + 268}px; top: 640px; font: italic var(--serif-w) 40px/1 var(--serif); color: var(--ink2); white-space: nowrap; }`,
  html(ctx) {
    return `${ctx.fig(1, MODEL)}
<div class="ttl" id="s01-q">So why is the disk still full?</div>
${quay(ctx, "s01", { labels: false, has: "", head: false })}
<div class="cp" id="s01-l0" style="left:120px" data-layout-allow-overlap>THE DISK HOLDS</div><div class="cp" id="s01-l1" style="left:120px" data-layout-allow-overlap>THE DISK <b data-layout-allow-overlap>STILL</b> HOLDS</div>
<div class="num" id="s01-disk" style="left:116px"><b>${n(DISK)}</b><i>bytes</i></div><div class="un" id="s01-un"></div>
<div class="page" id="s01-page"></div><div class="st" id="s01-book">${ctx.plate("ledger")}</div>
<div class="cp" id="s01-r" style="left:${COL.file}px">HARBOR SAYS THE PROJECT USES</div>
<div class="slot" id="s01-slot"></div>
<div class="num" id="s01-zero" style="left:${COL.file - 2}px"><b>0</b><i>bytes</i></div>
<div class="ru"></div>
<div class="nm" id="s01-nm">beacon:1.0<u id="s01-x"></u></div><div class="dl" id="s01-dl">deleted</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    // the page and the quay are drawn; the four crates are there at once
    k.drawPlate($("#s01-quay"), S, 1.4, { mainSpread: 0.3 });
    k.drawPlate($("#s01-book"), S, 1.0, { mainSpread: 0.3 });
    k.fade($("#s01-page"), S, 0.3);
    ["c1", "c2", "c3", "c4"].forEach((c, i) => {
      tl.fromTo($(".K-" + c), { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, S + 0.05 + i * 0.09);
    });
    k.fade([$("#s01-nm"), $("#s01-l0"), $("#s01-r"), $("#s01-slot"), $(".ru")], S + 0.1, 0.35);
    k.rise($("#s01-disk"), S + 0.2, { y: 14, dur: 0.5 });
    k.strike($("#s01-x"), w("deleted") - 0.05, 0.4);
    k.rise($("#s01-dl"), w("deleted") + 0.15, { y: 8, dur: 0.4 });
    tl.fromTo($("#s01-slot"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, w("nothing") - 0.15);
    k.rise($("#s01-zero"), w("nothing") - 0.15, { y: 18, dur: 0.45 });
    k.rise($("#s01-q"), w("So") - 0.1, { y: 16, dur: 0.5 });
    tl.fromTo($("#s01-l0"), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, w("still") - 0.1);
    k.fade($("#s01-l1"), w("still") - 0.05, 0.2);
    k.strike($("#s01-un"), w("still"), 0.6);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("deleted") - 0.1, vol: 0.22 }, { name: "tick", at: ctx.word("nothing") - 0.05, vol: 0.24 }, { name: "pencil", at: ctx.word("still"), vol: 0.2 }];
  },
};
