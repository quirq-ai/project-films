// 04 · A post. Left: the live feed's first post, Builder's update p1 (capture live-home,
// 10 Dec 2026), in a mount. Right: the plate "record" (assets/plates/src/record.mjs), the same
// post as the ActivityPost record behind it (types.ts:28-47, fixtures.ts:18). Each part lands on
// its word, on the card and in the record together: the author (authorId "alex", Builder), the
// kind ("update"), the thread label ("quitter · frontend v0"), and the text, 1 to 280 characters
// (createDemoQuitterEngine.ts:57). Then the rest of the record: no replyTo, and its counts.

import { mount, halo, CALLOUT_CSS, plateCss } from "./_kit.mjs";

const CROP = { x: 436, y: 392, w: 634, h: 268 };
const M = { x: 132, y: 372, w: 740 };

export default {
  id: "04",
  css: plateCss("04") + CALLOUT_CSS("s04"),
  html(ctx) {
    const { cx, cy, s, h } = mount(ctx, "live-home@2x.png", CROP, M, { id: "s04-m" });
    const r = (v) => +(v * s).toFixed(1);
    const rr = (x0, y0, x1, y1, rx) => `x="${cx(x0)}" y="${cy(y0)}" width="${cx(x1) - cx(x0)}" height="${cy(y1) - cy(y0)}" rx="${rx}"`;
    const svg = `<svg class="co" width="${M.w}" height="${h}" viewBox="0 0 ${M.w} ${h}">
  ${halo("s04-c1", "ellipse", `cx="${cx(536)}" cy="${cy(424)}" rx="${r(40)}" ry="${r(17)}"`)}
  ${halo("s04-c2", "rect", rr(503, 442, 569, 475, 9))}
  ${halo("s04-c3", "path", `d="M${cx(571)} ${cy(468)}L${cx(675)} ${cy(468)}"`)}
  ${halo("s04-c4", "rect", rr(500, 474, 1042, 604, 12))}
</svg>`;
    const m = mount(ctx, "live-home@2x.png", CROP, M, { id: "s04-m", extra: svg });
    return `${ctx.fig(1, "A POST, AS A RECORD")}
<div class="pw" id="s04-pw">${ctx.plate("record")}</div>
${m.html}
<div class="mcap" id="s04-cap" style="left:${M.x}px;top:${M.y - 42}px">LIVE · POST p1 · 10 DEC 2026</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const svg = el.querySelector(".plate-svg");
    const g = (n) => svg.querySelector(".K-" + n);
    const texts = (n) => Array.from(g(n).querySelectorAll("text"));
    const pair = (n) => [$(`s04-c${n}-h`), $(`s04-c${n}`)];
    // the card first, then the record's frame draws in behind the line
    tl.fromTo($("s04-m"), { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.7, ease: "power2.out" }, S + 0.02);
    tl.fromTo($("s04-cap"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S + 0.35);
    k.drawPlate(svg, S + 0.15, Math.min(2.2, T), { acc: false, lbl: k.word(seg, "record") - 0.1 - (S + 0.15), lblSpan: 0.7, mainSpread: 0.1 });
    tl.fromTo($("s04-pw"), { scale: 1.012, transformOrigin: "70% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    // each part, on its word: the card and the record together
    const part = (n, key, at) => {
      k.draw(pair(n), at, 0.45, 0, "power2.out");
      tl.fromTo(texts(key), { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.45, ease: "power2.out", stagger: 0.14 }, at + 0.08);
    };
    part(1, "author", k.word(seg, "author") - 0.15);
    part(2, "kind", k.word(seg, "kind") - 0.15);
    part(3, "thread", k.word(seg, "thread") - 0.1);
    // the earlier rings step back as the text block is framed (the thread label sits just above it)
    const tx = k.word(seg, "280") - 0.2;
    tl.fromTo([...pair(1), ...pair(2), ...pair(3)], { opacity: 1 }, { opacity: 0.3, duration: 0.3, ease: "none", immediateRender: false }, tx - 0.1);
    part(4, "text", tx);
    // the rest of the record once the line is said
    tl.fromTo(texts("rest"), { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.45, ease: "power2.out", stagger: 0.18 }, k.word(seg, "characters") + 0.25);
  },
};
