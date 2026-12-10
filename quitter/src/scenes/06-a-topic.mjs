// 06 · A topic. Three states of the live page (10 Dec 2026), one dissolving into the next:
// /#/home (live-home), the pointer over #PostDesign in Active topics (live-home-hover), and the
// page the click opens, /#/search/%23PostDesign (live-topic-tall): ActivityDiscovery.tsx:13
// navigates to a search for the topic's label. On "topic" a ring finds #PostDesign; on
// "narrows" the results come up and the column scrolls through them; on "posts", "carry" and
// "tag" each result's own #PostDesign is underlined. 3 of the 10 records carry it (FACTS.md).

import { mount, halo, CALLOUT_CSS } from "./_kit.mjs";

const CROP = { x: 440, y: 20, w: 1000, h: 660 };
const M = { x: 452, y: 210, w: 1000 };

export default {
  id: "06",
  css:
    CALLOUT_CSS("s06") +
    `
#s06 .im1, #s06 .im2 { opacity: 0; }
#s06 .lab { position: absolute; }
#s06 .lab .callout-label { position: static; display: block; }
#s06 .route { margin-top: 12px; font: 500 18px/1.3 "JetBrains Mono", monospace; color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const files = ["live-home@2x.png", "live-home-hover@2x.png", "live-topic-tall@2x.png"];
    const { cx, cy, h, Y } = mount(ctx, files, CROP, M, { id: "s06-m" });
    const rr = (x0, y0, x1, y1, rx) => `x="${cx(x0)}" y="${cy(y0)}" width="${cx(x1) - cx(x0)}" height="${cy(y1) - cy(y0)}" rx="${rx}"`;
    const ul = (x0, x1, y) => `d="M${cx(x0)} ${cy(y)}L${cx(x1)} ${cy(y)}"`;
    const svg = `<svg class="co" width="${M.w}" height="${h}" viewBox="0 0 ${M.w} ${h}">
  ${halo("s06-c1", "rect", rr(1106, 320, 1420, 400, 12))}
  ${halo("s06-c2", "path", ul(502, 592, 140))}
  ${halo("s06-c3", "path", ul(509, 607, 520))}
  ${halo("s06-c4", "path", ul(740, 837, 791))}
  ${halo("s06-c5", "path", ul(804, 901, 985))}
</svg>`;
    const m = mount(ctx, files, CROP, M, { id: "s06-m", extra: svg });
    const RX = M.x + M.w + 44;
    return `${ctx.fig(3, "A TOPIC")}
${m.html}
<div class="mcap" id="s06-cap1" data-layout-allow-overlap style="left:${M.x}px;top:168px">QUITTER · LIVE · /#/home</div>
<div class="mcap" id="s06-cap2" data-layout-allow-overlap style="left:${M.x}px;top:168px">QUITTER · LIVE · /#/search/%23PostDesign</div>
<div class="lab" id="s06-l1" style="left:${RX}px;top:${Y(338)}px"><div class="callout-label">a hashtag,</div><div class="callout-label">opened as a search</div></div>
<div class="lab" id="s06-l2" style="left:${RX}px;top:${Y(338) + 100}px"><div class="route">getFeed({ kind: 'search',</div><div class="route">&nbsp;&nbsp;query: '#PostDesign' })</div></div>
<div class="lab" id="s06-l3" style="left:${RX}px;top:${M.y + h - 92}px"><div class="callout-label">3 of 10 records</div><div class="callout-label">carry the tag</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const pair = (n) => [$(`s06-c${n}-h`), $(`s06-c${n}`)];
    const im = (n) => el.querySelector(".im" + n);
    tl.fromTo($("s06-m"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, S + 0.02);
    tl.fromTo($("s06-cap1"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.2);
    // open: the pointer over the topic, then the ring
    const op = k.word(seg, "Open") - 0.05;
    tl.fromTo(im(1), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, op);
    const tp = k.word(seg, "topic") - 0.15;
    k.draw(pair(1), tp, 0.5, 0, "power2.out");
    tl.fromTo($("s06-l1"), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, tp + 0.2);
    // narrows: the search page, its route, and its call
    const nr = k.word(seg, "narrows") - 0.25;
    tl.fromTo(im(2), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.inOut" }, nr);
    tl.fromTo(pair(1), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, nr);
    tl.fromTo($("s06-cap1"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, nr);
    tl.fromTo($("s06-cap2"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, nr + 0.15);
    k.draw(pair(2), nr + 0.3, 0.4, 0, "power2.out");
    tl.fromTo($("s06-l2"), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, nr + 0.35);
    // the results scroll by; each one's own tag is underlined on its word
    const sc = nr + 0.5;
    tl.fromTo($("s06-m-cam"), { y: 0 }, { y: -480, duration: 1.65, ease: "power2.inOut" }, sc);
    tl.fromTo(pair(2), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, sc + 0.6);
    k.draw(pair(3), k.word(seg, "posts") - 0.12, 0.35, 0, "power2.out");
    k.draw(pair(4), k.word(seg, "carry") - 0.12, 0.35, 0, "power2.out");
    k.draw(pair(5), k.word(seg, "tag") - 0.12, 0.35, 0, "power2.out");
    tl.fromTo($("s06-l1"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, k.word(seg, "carry") - 0.2);
    tl.fromTo($("s06-l3"), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, k.word(seg, "tag") + 0.1);
  },
};
