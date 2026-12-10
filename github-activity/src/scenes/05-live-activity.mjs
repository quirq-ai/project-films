// 05 · Live activity. The feed beside the chart, close up: its header and the two newest of
// its 60 events (FEED_LIMIT, src/lib/github.ts:12,388-391), as the local run showed them
// (public events of 10 Dec 2026; the merge happened at 16:40 UTC, "5h ago" when captured).
// The four parts of an event are ringed on the words that name them: who, what, which
// repository (its name wraps onto a second line) and when.

import { mount } from "./_mount.mjs";

const CROP = { x: 942, y: 208, w: 393, h: 196 };
const M = { x: 470, y: 300, w: 940 };

export default {
  id: "05",
  css: `
#s05 .callout-label.l { right: ${1920 - 440}px; text-align: right; }
#s05 .callout-label.r { left: 1452px; }
#s05 .callout-label.top { left: 470px; top: 236px; }
`,
  html(ctx) {
    const m = mount(ctx, "local-home-tall@2x.png", CROP, M, { id: "s05-m" });
    const { X, Y, s } = m;
    // rounded boxes hugging each part; line 1 and line 2 sit 2 px apart at 1x, so the pads there are thin
    const box = (x0, x1, y0, y1, [l, t, r, b]) => { const o = { x0: Math.round(X(x0) - l), y0: Math.round(Y(y0) - t), x1: Math.round(X(x1) + r), y1: Math.round(Y(y1) + b) }; o.cx = Math.round((o.x0 + o.x1) / 2); o.cy = Math.round((o.y0 + o.y1) / 2); return o; };
    const rect = (id, o) => `<rect pathLength="100" id="${id}" x="${o.x0}" y="${o.y0}" width="${o.x1 - o.x0}" height="${o.y1 - o.y0}" rx="11"/>`;
    const who = box(994, 1080, 251, 269, [4, 5, 4, 1]);
    const what = box(1084, 1229, 251, 269, [4, 5, 4, 1]);
    const where1 = box(1248, 1270, 251, 269, [5, 5, 5, 1]);
    const where2 = box(978, 1026, 271, 289, [5, 1, 5, 3]);
    const when = box(1293, 1331, 252, 268, [7, 6, 7, 6]);
    const head = [X(942), Y(238), X(1023)];
    return `${ctx.fig(2, "LIVE ACTIVITY · LOCAL RUN, PUBLIC DATA OF 10 DEC 2026")}
<div class="rig" id="s05-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s05-c0" d="M${head[0]} ${head[1] + 4}L${head[2]} ${head[1] + 4}"/>
  ${rect("s05-c1", who)}
  <path pathLength="100" id="s05-l1" d="M${who.x0 + 12} ${who.y0}L${who.x0 - 8} 390L450 390"/>
  ${rect("s05-c2", what)}
  <path pathLength="100" id="s05-l2" d="M${what.cx} ${what.y0 - 2}L${what.cx} 288"/>
  ${rect("s05-c3", where1)}
  ${rect("s05-c4", where2)}
  <path pathLength="100" id="s05-l4" d="M${where2.x0 + 6} ${where2.y1}L${where2.x0 - 18} 556L450 556"/>
  ${rect("s05-c5", when)}
  <path pathLength="100" id="s05-l5" d="M${when.x1 + 4} ${when.cy}L1442 ${when.cy}"/>
</svg>
<div class="callout-label top" id="s05-t0">the latest 60 events, newest first</div>
<div class="callout-label l" id="s05-t1" style="top:${390 - 20}px">who</div>
<div class="callout-label" id="s05-t2" style="left:${what.cx - 60}px;width:120px;text-align:center;top:242px">what</div>
<div class="callout-label l" id="s05-t4" style="top:${556 - 20}px">which repository</div>
<div class="callout-label r" id="s05-t5" style="top:${when.cy - 20}px">when</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the feed slides in from the right, where it sits beside the chart
    tl.fromTo($("#s05-m"), { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.9, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s05-rig"), { scale: 1, transformOrigin: "50% 45%" }, { scale: 1.016, duration: T, ease: "none" }, S);
    const t0 = k.word(seg, "sixty") - 0.15;
    k.draw([$("#s05-c0")], t0, 0.5, 0, "power2.out");
    k.rise($("#s05-t0"), t0 + 0.2, { y: 10, dur: 0.5 });
    const beats = [["who", [1], 1], ["what", [2], 2], ["repository", [3, 4], 4], ["when", [5], 5]];
    for (const [w, rings, lab] of beats) {
      const t = k.word(seg, w) - 0.15;
      k.draw(rings.map((i) => $(`#s05-c${i}`)), t, 0.5, 0.15, "power2.inOut");
      const l = $(`#s05-l${lab}`);
      if (l) k.draw([l], t + 0.3, 0.3, 0, "power2.out");
      k.rise($(`#s05-t${lab}`), t + 0.4, { y: 10, dur: 0.45 });
    }
  },
};
