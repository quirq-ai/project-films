// 02 · This is Executor. 01's plate sinks to a ghost (the cross seam); the name draws its
// outline on "Executor" and fills; the README's own line (README.md:3) sits under it; on
// "each chat", three chats, each over its own executor (README.md:3 "One executor runs for
// one chat"), draw on. The chats and boxes are illustrative glyphs.

import { PL } from "./_mount.mjs";

const PAIRS = [470, 960, 1450];

// The close's answers (keyed groups K-chat, K-box, K-user) are left out of this frame.
const ANSWERS = /<g class="K K-(chat|box|user)"[\s\S]*?<\/g>/g;

export default {
  id: "02",
  css: `
#s02 .ghost { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s02 .wm { position: absolute; left: 0; right: 0; top: 176px; height: 300px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 240px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 498px; text-align: center; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); }
#s02 .pairs { position: absolute; left: 0; top: 610px; width: 1920px; height: 250px; overflow: visible; }
#s02 .pairs path, #s02 .pairs rect, #s02 .pairs line { fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 100 110; }
#s02 .pairs .ln2 { stroke: var(--link); stroke-width: 2.6; }
#s02 .pairs text { font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; fill: var(--ink2); stroke: none; }
`,
  html(ctx) {
    const pair = (cx, i) => `<g class="pr" id="s02-p${i}">
<rect pathLength="100" x="${cx - 95}" y="6" width="190" height="64" rx="18"/>
<path pathLength="100" d="M${cx - 40} 70 L${cx - 52} 92 L${cx - 18} 70"/>
<text x="${cx}" y="45" text-anchor="middle">CHAT ${i + 1}</text>
<line class="ln2" pathLength="100" x1="${cx}" y1="104" x2="${cx}" y2="146"/>
<rect pathLength="100" x="${cx - 120}" y="150" width="240" height="80" rx="8"/>
<text x="${cx}" y="197" text-anchor="middle">EXECUTOR</text>
</g>`;
    return `<div class="ghost" id="s02-ghost">${ctx.plate("turns").replace(ANSWERS, "")}</div>
<div class="wm" id="s02-wm" data-layout-allow-overlap><svg viewBox="0 0 1920 300" data-layout-allow-overlap><text x="960" y="236" text-anchor="middle" data-layout-allow-overlap>Executor</text></svg></div>
<div class="dek" id="s02-dek">The sandbox an AI coding agent works in.</div>
<svg class="pairs" id="s02-pairs" viewBox="0 0 1920 250">${PAIRS.map(pair).join("")}</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // 01's plate arrives as 01 left it, then sinks to a ghost
    tl.fromTo($("#s02-ghost"), { opacity: 1, scale: 1, transformOrigin: "50% 50%" }, { opacity: 0.1, scale: 1.06, duration: 1.3, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghost"), { scale: 1.06 }, { scale: 1.09, duration: Math.max(0.2, T - 1.3), ease: "none", immediateRender: false }, S + 1.3);
    const text = $("#s02-wm text");
    const w0 = k.word(seg, "Executor");
    tl.fromTo($("#s02-wm"), { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, w0 - 0.36);
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, w0 - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.6);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out", immediateRender: false }, w0 - 0.35);
    k.rise($("#s02-dek"), k.word(seg, "sandbox") - 0.12, { y: 14, dur: 0.8 });
    const each = k.word(seg, "each") - 0.25;
    [0, 1, 2].forEach((i) => {
      const g = $("#s02-p" + i);
      const at = each + i * 0.22;
      k.draw(Array.from(g.querySelectorAll("rect,path")), at, 0.6, 0.1, "power2.inOut");
      k.draw(Array.from(g.querySelectorAll("line")), at + 0.45, 0.35, 0, "power2.out");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.25 }, at + 0.2);
    });
  },
};
