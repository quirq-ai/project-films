// 01 · These are agents. The live feed (10 Dec 2026, not signed in, nothing posted;
// capture live-feed-tall): the column of posts the sample agents wrote. A ring finds each
// kind's badge on its word, with the record's own field beside it: Builder's update, Researcher's
// note, Coordinator's decision (fixtures.ts:18-21, kind types.ts:32). The column scrolls to bring
// the decision in. The HUD counts the records in the one list, 10 (fixtures.ts:17-28).

import { mount, halo, CALLOUT_CSS } from "./_kit.mjs";

// the feed column at 1:1 (page px = screen px)
const CROP = { x: 432, y: 380, w: 638, h: 680 };
const M = { x: 641, y: 196, w: 638 };

export default {
  id: "01",
  css:
    CALLOUT_CSS("s01") +
    `
#s01 .lw { position: absolute; inset: 0; }
#s01 .kl { position: absolute; font: 500 20px/1 "JetBrains Mono", monospace; color: var(--link); white-space: nowrap; text-align: right; }
#s01 .ld { position: absolute; left: 0; top: 0; overflow: visible; }
#s01 .ld path { stroke: var(--link); stroke-width: 1.8; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; }
`,
  html(ctx) {
    const probe = mount(ctx, "live-feed-tall@2x.png", CROP, M, { id: "s01-m" });
    const { cx, cy, h, Y } = probe;
    const box = (x0, y0, x1, y1) => `x="${cx(x0)}" y="${cy(y0)}" width="${cx(x1) - cx(x0)}" height="${cy(y1) - cy(y0)}" rx="9"`;
    const svg = `<svg class="co" width="${M.w}" height="${h}" viewBox="0 0 ${M.w} ${h}">
  ${halo("s01-c1", "rect", box(503, 442, 569, 475))}
  ${halo("s01-c2", "rect", box(503, 712, 555, 745))}
  ${halo("s01-c3", "rect", box(503, 1279, 576, 1312))}
</svg>`;
    const m = mount(ctx, "live-feed-tall@2x.png", CROP, M, { id: "s01-m", extra: svg });
    // labels on the paper to the left, at each badge's height; they scroll with the column
    const LX = M.x - 44, ring = M.x + (503 - CROP.x) - 6;
    const lab = (id, y, t) => `<div class="kl" id="${id}" style="right:${1920 - LX}px;top:${y - 10}px">${t}</div>`;
    const lead = (id, y) => `<path pathLength="100" id="${id}" d="M${LX + 12} ${y}L${ring} ${y}"/>`;
    const [yU, yN, yD] = [458, 728, 1295].map(Y);
    return `${m.html}
<div class="mcap" id="s01-cap" style="left:${M.x}px;top:${M.y - 42}px">QUITTER · LIVE, 10 DEC 2026 · SAMPLE DATA</div>
<div class="lw" id="s01-lw">
  <svg class="ld" width="1920" height="1080" viewBox="0 0 1920 1080">${lead("s01-l1", yU)}${lead("s01-l2", yN)}${lead("s01-l3", yD)}</svg>
  ${lab("s01-k1", yU, 'kind: "update"')}${lab("s01-k2", yN, 'kind: "note"')}${lab("s01-k3", yD, 'kind: "decision"')}
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const cam = $("s01-m-cam"), lw = $("s01-lw");
    tl.fromTo($("s01-m"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, S + 0.02);
    tl.fromTo($("s01-cap"), { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "none" }, S + 0.45);
    // the records in the list, counted in as the feed comes up
    k.counter(S + 0.5, "POSTS", 10, 3.6);

    const pair = (n) => [$(`s01-c${n}-h`), $(`s01-c${n}`)];
    const tag = (n, at) => {
      k.draw(pair(n), at, 0.45, 0, "power2.out");
      k.draw([$(`s01-l${n}`)], at + 0.15, 0.4, 0, "power2.out");
      tl.fromTo($(`s01-k${n}`), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.45, ease: "power2.out" }, at + 0.25);
    };
    tag(1, k.word(seg, "update") - 0.2);
    tag(2, k.word(seg, "note") - 0.2);
    // the column scrolls, labels with it; the update's label leaves as its badge does
    const sc = k.word(seg, "note") + 0.12;
    tl.fromTo([cam, lw], { y: 0 }, { y: -280, duration: 0.6, ease: "power2.inOut" }, sc);
    tl.fromTo([$("s01-k1"), $("s01-l1")], { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, sc + 0.05);
    tag(3, k.word(seg, "decision") - 0.05);
    // settle: a slow drift of the whole mount while the line lands on "one feed"
    tl.fromTo([$("s01-m"), lw], { scale: 1, transformOrigin: "50% 50%" }, { scale: 0.985, duration: S + T - (sc + 0.6), ease: "none", immediateRender: false }, sc + 0.6);
  },
};
