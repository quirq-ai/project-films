// 05 · Elements. The elements plate engraves the sieve the code runs on a file's name
// (molecule-layout.js fileAtomKind: data first, then documents, then images, media and fonts;
// anything left is code), one keyed row per element on its word. Beside it, the live Scene
// Guide's own key (10 Dec 2026), each badge ringed as its row draws.

import { still, PL, KEYED_CSS, CALLOUT_CSS } from "./_kit.mjs";

const CROP = { x: 20, y: 350, w: 220, h: 153 };
const M = { x: 150, y: 404, w: 440 };
// the guide's badges, page px: N, O, H, S at x 42.5
const BADGES = [391.5, 422.5, 453.5, 485];

export default {
  id: "05",
  css: KEYED_CSS("s05") + CALLOUT_CSS("s05") + `
#s05 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s05 .K text.display { stroke: var(--bg); stroke-width: 8px; paint-order: stroke; }
`,
  html(ctx) {
    const m = still(ctx, "live-guide@2x.png", { w: 1600, h: 1000 }, CROP, M, { id: "s05-m" });
    const rings = BADGES.map((y, i) => `<circle pathLength="100" class="cl" id="s05-r${i + 1}" cx="${m.X(42.5)}" cy="${m.Y(y)}" r="27"/>`).join("\n  ");
    return `${ctx.fig(ctx.seg.fig, "THE FILE'S ELEMENT")}
<div class="pw" id="s05-pw" data-layout-allow-overlap>${ctx.plate("elements")}</div>
${m.html.replace('class="mount"', 'class="mount" data-layout-allow-overlap')}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${rings}
</svg>
<div class="mcap" id="s05-mc" style="left:${M.x}px;top:${M.y + m.h + 30}px">LIVE · THE SCENE GUIDE'S KEY</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const $ = (s) => el.querySelector(s);
    const W = (w) => k.word(seg, w);
    tl.fromTo($("#s05-pw"), { scale: 1.02, transformOrigin: "60% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    tl.fromTo($("#s05-m"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.08);
    k.rise([$(".fig"), $("#s05-mc")], S + 0.15, { y: 8, dur: 0.5, stagger: 0.2 });
    k.drawPlate(svg, S, T, { acc: W("element") - 0.1, lbl: 0.9, mainSpread: 0.2, detSpread: 0.25 });
    const key = (name, t, ring) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, 0.55, 0.15, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, t + 0.2);
      k.draw([$(ring)], t + 0.1, 0.45, 0, "power2.inOut");
    };
    key("code", W("code") - 0.15, "#s05-r1");
    key("data", W("data") - 0.15, "#s05-r2");
    key("doc", W("documents") - 0.15, "#s05-r3");
    key("asset", W("images") - 0.15, "#s05-r4");
  },
};
