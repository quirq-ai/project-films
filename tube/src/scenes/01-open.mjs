// 01 · Forty-one films. The live home page (10 Dec 2026, no sign-in, home-tall: a 1600 x 1800
// capture): the header with its search, the site's heading and count, the category chips and
// the grid of films. The camera holds on the heading while the count lands ("Forty-one", the
// catalog's count that day), then glides down the grid. Then the name on "qtube" (the site's
// name since the rename that brought it to 41) and the promise in the site's own words. The HUD
// counts the films.

import { still, LIVE, SIDE_CSS } from "./_kit.mjs";

const M = { x: 110, y: 224, w: 1024 };
const CROP = { x: 0, y: 0, w: 1600, h: 1000 };
const PAGE_H = 1800; // the capture's height in page px

export default {
  id: "01",
  css: SIDE_CSS("s01") + `
#s01 #s01-big { top: 232px; }
#s01 #s01-unit { top: 452px; }
#s01 #s01-l1 { top: 486px; }
#s01 #s01-rule { top: 568px; width: 560px; }
#s01 #s01-name { top: 594px; }
#s01 #s01-l2 { top: 710px; }
#s01 #s01-l3 { top: 794px; }
`,
  html(ctx) {
    const m = still(ctx, "home-tall@2x.png", CROP, M, { id: "s01-m", size: [1600, PAGE_H] });
    return `${LIVE("QTUBE · THE HOME PAGE")}
${m.html}
<div class="sd big" id="s01-big">41</div>
<div class="sd unit" id="s01-unit">FILMS</div>
<div class="sd ln" id="s01-l1">about what quirq <em>builds</em></div>
<div class="sd rl" id="s01-rule"></div>
<div class="sd nm" id="s01-name">qtube</div>
<div class="sd ln" id="s01-l2">watch, share a link, or embed</div>
<div class="sd ml" id="s01-l3">5 CATEGORIES · 66 MINUTES IN ALL</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const W = (w, n) => k.word(seg, w, n);
    tl.fromTo($("s01-m"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    // hold on the heading and its count, then glide down the grid (800 page px at 0.64)
    const cam = $("s01-m-cam");
    tl.fromTo(cam, { y: 0 }, { y: 0, duration: 0.01, ease: "none" }, S);
    tl.fromTo(cam, { y: 0 }, { y: -512, duration: Math.max(1, T - 2.2), ease: "power1.inOut", immediateRender: false }, S + 1.9);
    // the count, its unit, its line
    k.rise($("s01-big"), W("Forty-one") - 0.12, { y: 24, dur: 0.6 });
    k.countUp($("s01-big"), W("Forty-one") - 0.12, 1.0, 0, 41);
    k.fade($("s01-unit"), W("films") - 0.1, 0.5);
    k.rise($("s01-l1"), W("about") - 0.1, { y: 12 });
    // the name and the promise
    k.strike($("s01-rule"), W("This") - 0.1, 0.7);
    k.rise($("s01-name"), W("qtube.") - 0.12, { y: 20, dur: 0.7 });
    k.rise($("s01-l2"), W("qtube.") + 0.4, { y: 12 });
    k.rise($("s01-l3"), W("qtube.") + 0.75, { y: 10 });
    k.counter(S + 0.05, "FILMS", 0, 0.01);
    k.counter(W("Forty-one") - 0.1, "FILMS", 41, 1.0);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("Forty-one") + 0.85, vol: 0.18 }];
  },
};
