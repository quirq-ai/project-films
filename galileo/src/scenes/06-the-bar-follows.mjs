// 06 · The bar follows. Acme Notes under telescope's bar (LOCAL RUN): its home page, the bar
// at "/". On "Click" the Pricing link inside the frame is marked; on "and" the page is the
// pricing page and the bar reads /pricing (the capture after that click). The bridge's
// message (telescope/bridge.js: postMessage of { galileo: "where", href, title }) draws as
// an arrow from the page up to the bar on "bridge"; the path is ringed on "bar".

import { mount, ring } from "./_mount.mjs";

const CROP = { x: 0, y: 0, w: 1060, h: 290 };
const M = { x: 210, y: 300, w: 1500 };

export default {
  id: "06",
  css: `
#s06 #s06-m .im1 { opacity: 0; }
#s06 .msg { position: absolute; font: 500 22px/1 "JetBrains Mono", monospace; color: var(--link); white-space: nowrap; padding: 8px 12px; background: color-mix(in oklab, var(--surface) 88%, transparent); border-radius: 8px; }
#s06 .callouts .dot { fill: var(--link); stroke: none; }
`,
  html(ctx) {
    const m = mount(ctx, ["b0-acme-home@2x.png", "b2-acme-pricing@2x.png"], CROP, M, { id: "s06-m" });
    const rl = ring(m, "s06-rl", [238, 69, 292, 94], 6, 10);
    const rp = ring(m, "s06-rp", [203, 10, 286, 38], 5, 9);
    const { X, Y } = m;
    // from beside the page's heading, up and over, into the bar's path
    const a = [X(420), Y(205)], c = [X(600), Y(40)], b = [rp.x1 + 10, rp.cy + 6];
    const ang = Math.atan2(b[1] - c[1], b[0] - c[0]);
    const hd = (x, y, t, s = 16) => `M${(x - s * Math.cos(t - 0.45)).toFixed(1)} ${(y - s * Math.sin(t - 0.45)).toFixed(1)}L${x} ${y}L${(x - s * Math.cos(t + 0.45)).toFixed(1)} ${(y - s * Math.sin(t + 0.45)).toFixed(1)}`;
    return `${ctx.fig(4, "THE BAR FOLLOWS THE PAGE · LOCAL RUN")}
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <circle class="dot" id="s06-click" cx="${X(265)}" cy="${Y(82)}" r="9"/>
  <circle pathLength="100" id="s06-ripple" cx="${X(265)}" cy="${Y(82)}" r="30"/>
  ${rl.svg}
  <path pathLength="100" id="s06-arc" d="M${a[0]} ${a[1]}Q${c[0]} ${c[1]} ${b[0]} ${b[1]}"/>
  <path pathLength="100" id="s06-head" d="${hd(b[0], b[1], ang)}"/>
  ${rp.svg}
</svg>
<div class="msg" id="s06-msg" style="left:${X(500)}px;top:${Y(118)}px">postMessage({ galileo: "where", href, title })</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s06-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.03);
    const click = k.word(seg, "Click");
    tl.fromTo($("#s06-click"), { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)" }, click + 0.05);
    const rip = $("#s06-ripple");
    tl.fromTo(rip, { opacity: 0, scale: 0.3, transformOrigin: "50% 50%" }, { opacity: 0.9, scale: 0.35, duration: 0.05, ease: "none" }, click + 0.1);
    tl.fromTo(rip, { opacity: 0.9, scale: 0.35 }, { opacity: 0, scale: 1.3, duration: 0.6, ease: "power2.out", immediateRender: false }, click + 0.15);
    k.draw([$("#s06-rl")], k.word(seg, "link") - 0.05, 0.45, 0, "power2.inOut");
    // the page changes, then the bridge reports where it is
    const and = k.word(seg, "and");
    tl.fromTo($("#s06-m .im1"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, and - 0.1);
    tl.fromTo([$("#s06-click"), $("#s06-rl")], { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, and - 0.1);
    const bridge = k.word(seg, "bridge");
    k.draw([$("#s06-arc")], bridge - 0.1, 0.7, 0, "power2.inOut");
    k.draw([$("#s06-head")], bridge + 0.55, 0.2, 0, "power1.out");
    k.rise($("#s06-msg"), bridge + 0.05, { y: 8, dur: 0.45 });
    k.draw([$("#s06-rp")], k.word(seg, "bar") - 0.15, 0.5, 0, "power2.inOut");
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("Click") + 0.05, vol: 0.26 },
      { name: "page", at: ctx.word("and") - 0.1, vol: 0.18 },
      { name: "seal", at: ctx.word("bar") - 0.1, vol: 0.2 },
    ];
  },
};
