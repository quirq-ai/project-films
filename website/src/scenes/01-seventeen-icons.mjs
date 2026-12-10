// 01 · Seventeen icons. The hook: the live desktop of www.quirq.dev (10 Dec 2026), whole, in
// a mount. A ring draws round each of its seventeen icons while the HUD counts them, 0 to 17
// (9 in the left column, 8 in the right). On "repository" two leaders name a pair of them,
// quirq-ai/book and quirq-ai/website; on "website" their sites arrive (book.quirq.dev, and
// quirq.dev, this site). The same mount and camera serve 05 and 07.

import { still, CALLOUT_CSS } from "./_kit.mjs";

const IMG = { w: 3200, h: 2000 };
const CROP = { x: 0, y: 0, w: 3200, h: 2000 };
const M = { x: 440, y: 216, w: 1040 };
// icon glyph centres in the 1600x1000 page (capture desk)
const LEFT = [43, 127, 211, 295, 379, 463, 547, 631, 715];
const RIGHT = [43, 127, 211, 295, 379, 463, 547, 631];
const k2 = 2; // page px to capture px

export default {
  id: "01",
  css: CALLOUT_CSS("s01") + `
#s01 .lb { position: absolute; display: flex; flex-direction: column; gap: 8px; white-space: nowrap; }
#s01 .lb.l { right: ${1920 - 418}px; align-items: flex-end; }
#s01 .lb.r { left: 1500px; align-items: flex-start; }
#s01 .lb b { font: 500 21px/1 "JetBrains Mono", monospace; color: var(--ink); letter-spacing: 0.5px; }
#s01 .lb i { font: italic var(--serif-w) 30px/1.1 var(--serif); color: var(--link); }
`,
  html(ctx) {
    const m = still(ctx, "desk@2x.png", IMG, CROP, M, { id: "s01-m" });
    const X = (x) => m.X(x * k2), Y = (y) => m.Y(y * k2);
    const rings = [
      ...LEFT.map((y) => [X(60), Y(y)]),
      ...RIGHT.map((y) => [X(1540), Y(y)]),
    ]
      .map(([x, y], i) => `<circle pathLength="100" class="cp ring" id="s01-r${i}" cx="${x}" cy="${y}" r="22"/>`)
      .join("\n");
    // leaders: book (left column, 4th) and website (right column, 1st)
    const bx = X(60) - 24, by = Y(295), wx = X(1540) + 24, wy = Y(43);
    return `${ctx.fig(1, "WWW.QUIRQ.DEV · LIVE, 10 DEC 2026")}
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
${rings}
  <path pathLength="100" class="cp" id="s01-lb" d="M${bx} ${by}L432 ${by}"/>
  <path pathLength="100" class="cp" id="s01-lw" d="M${wx} ${wy}L1490 ${wy}"/>
</svg>
<div class="lb l" id="s01-tb" style="top:${by - 22}px"><b>quirq-ai/book</b><i id="s01-ub">book.quirq.dev</i></div>
<div class="lb r" id="s01-tw" style="top:${wy - 22}px"><b>quirq-ai/website</b><i id="s01-uw">quirq.dev, this site</i></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo($("s01-m"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, S + 0.02);
    // the seventeen rings, left column then right, while the HUD counts them
    const t0 = Math.max(S + 0.5, k.word(seg, "Seventeen") - 0.1);
    const rings = Array.from({ length: 17 }, (_, i) => $("s01-r" + i));
    k.draw(rings, t0, 0.35, 1.5, "power2.out");
    k.counter(t0, "ICONS", 17, 1.85);
    // two of them, named
    const rep = k.word(seg, "repository") - 0.15;
    k.draw([$("s01-lb"), $("s01-lw")], rep, 0.45, 0.1, "power2.out");
    tl.fromTo([$("s01-tb").querySelector("b"), $("s01-tw").querySelector("b")], { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out", stagger: 0.08 }, rep + 0.2);
    const web = k.word(seg, "website") - 0.1;
    k.rise([$("s01-ub"), $("s01-uw")], web, { y: 8, dur: 0.5, stagger: 0.1 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: Math.max(0.5, ctx.word("Seventeen") - 0.1), vol: 0.16 }];
  },
};
