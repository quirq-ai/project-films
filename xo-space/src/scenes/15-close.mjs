// 15 · Close. A callback to 01: five small cabinets draw on "Five agents", and on "one" a
// single wall goes round all five (in 01 each had its own). On "space" the XO mark draws and
// the name draws its outline and fills; the tagline lands on its words (build, observe,
// measure, agentic work); on "machine" the badge glows and the repository's address
// arrives; then the live counts, dated, and the maker's credit. Stillness to the end.

import { MARK, MARK_CSS } from "./_xo.mjs";

const CX = [744, 852, 960, 1068, 1176];

export default {
  id: "15",
  css:
    MARK_CSS("#s15") +
    `
#s15 svg.cabs { position: absolute; inset: 0; overflow: visible; }
#s15 .cabs rect, #s15 .cabs path { fill: none; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 100 110; }
#s15 .cabs .cab { stroke: var(--ink); stroke-width: 2.2; }
#s15 .cabs .dr { stroke: var(--ink2); stroke-width: 1.4; }
#s15 .cabs .wall { stroke: var(--link); stroke-width: 2.6; }
#s15 .wm { position: absolute; left: 0; right: 0; top: 352px; height: 220px; display: flex; justify-content: center; align-items: center; gap: 34px; }
#s15 .wm .xo-mark { width: 292px; height: 128px; }
#s15 .nm { width: 400px; height: 220px; overflow: visible; }
#s15 .nm text { font-family: var(--display); font-weight: var(--display-w); font-size: 200px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2400; paint-order: stroke; }
#s15 .tag { position: absolute; left: 0; right: 0; top: 590px; display: flex; justify-content: center; gap: 14px; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); }
#s15 .url { position: absolute; left: 50%; top: 682px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s15 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s15 .stats { position: absolute; left: 0; right: 0; top: 770px; text-align: center; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s15 .credit { position: absolute; left: 50%; top: 806px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); white-space: nowrap; }
#s15 .credit svg { width: 30px; height: 30px; }
#s15 .credit .tile { fill: var(--ink); }
#s15 .credit .q { fill: var(--bg); }
#s15 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s15 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html() {
    const cab = (cx) => {
      const x0 = cx - 32;
      return `<g class="c">
  <rect pathLength="100" class="cab" x="${x0}" y="210" width="64" height="88" rx="4"/>
  <path pathLength="100" class="cab" d="M${x0 - 5} 204L${x0 + 69} 204"/>
  ${[0, 1, 2].map((j) => `<rect pathLength="100" class="dr" x="${x0 + 7}" y="${216 + j * 27}" width="50" height="22" rx="3"/>`).join("")}
</g>`;
    };
    const repo = `<svg viewBox="0 0 24 24"><path d="M6 3.5h11.5v14H7.5A1.5 1.5 0 0 0 6 19z"/><path d="M6 19a1.5 1.5 0 0 0 1.5 1.5h10v-3"/></svg>`;
    return `<svg class="cabs" viewBox="0 0 1920 1080" width="1920" height="1080">
${CX.map(cab).join("\n")}
<rect pathLength="100" class="wall" id="s15-wall" x="690" y="186" width="540" height="130" rx="16"/>
</svg>
<div class="wm" id="s15-wm">${MARK("s15-mark")}<svg class="nm" viewBox="0 0 400 220" aria-label="Space"><text x="200" y="176" text-anchor="middle">Space</text></svg></div>
<div class="tag"><span id="s15-w0">Build,</span><span id="s15-w1">observe</span><span id="s15-w2">and measure</span><span id="s15-w3">agentic work.</span></div>
<div class="url" id="s15-url">${repo}github.com/quirq-ai/xo-space</div>
<div class="stats" id="s15-stats">26 STARS · 12 CONTRIBUTORS · 10 DEC 2026</div>
<div class="credit" id="s15-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const $$ = (s) => Array.from(el.querySelectorAll(s));
    const W = (w, n) => k.word(seg, w, n);

    // five agents: the cabinets of the open, small now
    const five = W("five");
    tl.fromTo($("#s15-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: T, ease: "power2.out" }, S);
    $$(".cabs .c").forEach((g, i) => {
      const t = S + 0.12 + i * Math.max(0.08, (five - S - 0.1) / 5);
      k.draw(Array.from(g.querySelectorAll(".cab")), t, 0.55, 0.1, "power2.inOut");
      k.draw(Array.from(g.querySelectorAll(".dr")), t + 0.2, 0.4, 0.15, "power1.out");
    });

    // one space: one wall round all five
    k.draw([$("#s15-wall")], W("one") - 0.2, 0.9, 0, "power2.inOut");

    // the name: the mark draws, the name draws its outline, then fills
    const sp = W("space");
    k.draw($$(".xo-mark polyline"), sp - 0.25, 0.6, 0.3, "power2.inOut");
    const text = $("#s15-wm text");
    tl.fromTo(text, { strokeDashoffset: 2400, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, sp - 0.15);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, sp + 0.7);

    // build, observe and measure agentic work
    [["build", 0], ["observe", 1], ["measure", 2], ["agentic", 3]].forEach(([w, i]) => k.rise($(`#s15-w${i}`), W(w) - (i === 2 ? 0.45 : 0.12), { y: 12, dur: 0.55 }));

    // all on your own machine
    const m = W("machine");
    k.pulseMeter(m - 0.1, 2.4);
    tl.fromTo($("#s15-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, m - 0.1);

    // the counts, dated, and the maker
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s15-stats"), end + 0.15, { y: 8, dur: 0.6 });
    tl.fromTo($("#s15-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.45);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("space") - 0.2, vol: 0.14 },
      { name: "seal", at: ctx.word("machine") - 0.05, vol: 0.18 },
    ];
  },
};
