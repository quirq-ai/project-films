// 17 · So the line is hidden. The same stage as 16, where 16 left it. It isn't a switch: it is a
// short list of words, "false" isn't on it, and any other word means hidden (source, lines 86391 to
// 86418). So the line goes from the page, as it does in all three browsers (lab 6). The words and the
// page around the empty place are real: chrome-shown, then chrome-kettle. Number 5 is dealt with.

import { SW, sold, soldCss } from "./_sold.mjs";

export default {
  id: "17",
  css: `
${soldCss("#s17")}
#s17 .x { stroke: var(--link); stroke-width: 5; stroke-linecap: round; }
#s17 .hd { position: absolute; left: 440px; top: 562px; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
#s17 .hd b { color: var(--ink); font-weight: 700; }
#s17 .ch { position: absolute; top: 598px; height: 48px; box-sizing: border-box; border: 2px solid var(--con); border-radius: 5px; background: var(--surface); text-align: center; font: 500 27px/43px "JetBrains Mono", monospace; color: var(--ink); }
#s17 .ot { position: absolute; left: 440px; top: 686px; font: italic var(--serif-w) 44px/1 var(--serif); color: var(--link); white-space: nowrap; }
#s17 .hb { position: absolute; left: 438px; top: 742px; font: 700 88px/1 "JetBrains Mono", monospace; letter-spacing: -2px; color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const { x, y, w, h } = SW;
    return `${ctx.fig(ctx.seg.fig, "LOCAL RUN · CHROME 159, 2026")}
${sold(ctx, "s17", [1, 2, 3, 4])}
<div class="pn a" id="s17-p1" data-layout-allow-overlap>WHAT YOU'D EXPECT</div><div class="pn a" id="s17-p2" data-layout-allow-overlap>WHAT YOU GET</div>
<div class="hole" id="s17-ho"></div><div class="hole e" id="s17-he"></div>
<svg class="sw" viewBox="0 0 1920 1080"><path pathLength="100" class="x" id="s17-x" d="M${x - 14} ${y + h + 10}L${x + w + 14} ${y - 10}"/></svg>
<div class="hd" id="s17-hd">the <b>2 words</b> it knows for <b>hidden</b></div>
<div class="ch" id="s17-c0" style="left:440px;width:130px">hidden</div><div class="ch" id="s17-c1" style="left:584px;width:212px">until-found</div>
<div class="ot" id="s17-ot">any other word becomes</div>
<div class="hb" id="s17-hb">hidden</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const hold = (els) => tl.fromTo(els, { opacity: 1 }, { opacity: 1, duration: 0.02, ease: "none" }, S);
    const out = (els, at, d = 0.25) => tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: d, ease: "none", immediateRender: false }, at);
    // 16's last moment
    tl.fromTo([$("#s17-p0"), $("#s17-sw path")], { opacity: 0 }, { opacity: 0, duration: 0.02, ease: "none" }, S);
    tl.fromTo($("#s17-sw path"), { opacity: 1 }, { opacity: 1, duration: 0.02, ease: "none" }, S);
    hold([$("#s17-sh"), $("#s17-of2"), $("#s17-ho"), $("#s17-p1"), $("#s17-kn"), $("#s17-u")]);
    k.draw(Array.from(el.querySelectorAll("#s17-sw rect,#s17-sw path")), S - 0.3, 0.1, 0);
    k.draw([$("#s17-m-ld")], S - 0.3, 0.1, 0);
    tl.fromTo($("#s17-u"), { opacity: 0.25 }, { opacity: 1, duration: 0.45, ease: "none", immediateRender: false }, w("false") - 0.08); // named again
    // it isn't a switch
    const n = w("isn't") - 0.1;
    k.draw([$("#s17-x")], n, 0.3, 0);
    out([$("#s17-sw"), $("#s17-kn"), $("#s17-of"), $("#s17-tr"), $("#s17-sk"), $("#s17-x")], w("word") + 0.1);
    k.rise([$("#s17-hd"), $("#s17-c0"), $("#s17-c1")], w("browser") - 0.05, { y: 12, dur: 0.4, stagger: 0.14 });
    tl.fromTo([$("#s17-c0"), $("#s17-c1")], { opacity: 1 }, { opacity: 0.4, duration: 0.25, ease: "none", stagger: 0.12, immediateRender: false }, w("here") + 0.05);
    // any other word
    k.rise($("#s17-ot"), w("word", 1) - 0.1, { y: 14, dur: 0.45 });
    k.rise($("#s17-hb"), w("default") - 0.08, { y: 22, dur: 0.45 });
    // and the line is gone
    const h = w("hidden") - 0.02;
    out([$("#s17-sh"), $("#s17-ho"), $("#s17-p1")], h, 0.3);
    tl.fromTo($("#s17-he"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, h + 0.12);
    k.rise($("#s17-p2"), h + 0.15, { y: 8, dur: 0.35 });
    tl.fromTo($("#s17-say"), { opacity: 1 }, { opacity: 0.26, duration: 0.4, ease: "none", immediateRender: false }, h);
    k.counter(h + 0.1, seg.counter[0], 5, 0.5);
    tl.fromTo([$("#s17-s-d-f"), $("#s17-m-d5-f")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, h + 0.1);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("isn't") - 0.1, vol: 0.14 },
      { name: "tick", at: ctx.word("here"), vol: 0.14 },
      { name: "seal", at: ctx.word("hidden") + 0.05, vol: 0.26 },
    ];
  },
};
