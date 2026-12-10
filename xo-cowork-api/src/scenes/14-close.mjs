// 14 · Close. On "XO" the XO mark draws (the product's chevrons, brand/xo-logo.svg) and the
// name draws its outline and fills through "Cowork API"; a small engraving of the docs page,
// the callback to the open, draws after the name; the tagline lands on its words (local,
// control plane, for AI, coding agents). On "behind" the XO Space label of the open comes back
// and on "XO Space" its arrow reaches the service again. Then the repository's address, the
// counts (the docs page's, and the repository's stars, dated) and the maker. Stillness to the end.

import { MARK, MARK_CSS } from "./_cw.mjs";

export default {
  id: "14",
  css:
    MARK_CSS("#s14") +
    `
#s14 svg.art { position: absolute; inset: 0; overflow: visible; }
#s14 .art rect, #s14 .art path, #s14 .art circle { fill: none; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 100 110; }
#s14 .art .w { stroke: var(--ink); stroke-width: 2; }
#s14 .art .r { stroke: var(--ink2); stroke-width: 1.3; }
#s14 .art .p { stroke: var(--link); stroke-width: 1.6; }
#s14 .art .a { stroke: var(--ink); stroke-width: 2; }
#s14 .xs { position: absolute; left: 505px; top: 214px; display: flex; flex-direction: column; gap: 9px; padding: 15px 24px 17px; border: 2px solid var(--ink); border-radius: 12px; background: var(--surface); }
#s14 .xs b { font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 6px; color: var(--ink); }
#s14 .xs i { font: italic var(--serif-w) 23px/1 var(--serif); color: var(--muted); }
#s14 .wm { position: absolute; left: 0; right: 0; top: 352px; height: 220px; display: flex; justify-content: center; align-items: center; gap: 30px; }
#s14 .wm .xo-mark { width: 240px; height: 106px; }
#s14 .nm { width: 680px; height: 220px; overflow: visible; }
#s14 .nm text { font-family: var(--display); font-weight: var(--display-w); font-size: 150px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2400; paint-order: stroke; }
#s14 .tag { position: absolute; left: 0; right: 0; top: 590px; display: flex; justify-content: center; gap: 13px; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); }
#s14 .url { position: absolute; left: 50%; top: 682px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s14 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s14 .stats { position: absolute; left: 0; right: 0; top: 770px; text-align: center; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s14 .credit { position: absolute; left: 50%; top: 806px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); white-space: nowrap; }
#s14 .credit svg { width: 30px; height: 30px; }
#s14 .credit .tile { fill: var(--ink); }
#s14 .credit .q { fill: var(--bg); }
#s14 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s14 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html() {
    const X0 = 1095, Y0 = 196;
    const rows = [0, 1, 2, 3].map((i) => `<rect pathLength="100" class="r" x="${X0 + 16}" y="${Y0 + 40 + i * 22}" width="288" height="16" rx="4"/><rect pathLength="100" class="p" x="${X0 + 22}" y="${Y0 + 43 + i * 22}" width="34" height="10" rx="3"/>`).join("");
    const repo = `<svg viewBox="0 0 24 24"><path d="M6 3.5h11.5v14H7.5A1.5 1.5 0 0 0 6 19z"/><path d="M6 19a1.5 1.5 0 0 0 1.5 1.5h10v-3"/></svg>`;
    return `<svg class="art" viewBox="0 0 1920 1080" width="1920" height="1080">
<g id="s14-win"><rect pathLength="100" class="w" x="${X0}" y="${Y0}" width="320" height="132" rx="10"/><path pathLength="100" class="r" d="M${X0} ${Y0 + 28}L${X0 + 320} ${Y0 + 28}"/><circle pathLength="100" class="r" cx="${X0 + 16}" cy="${Y0 + 14}" r="4"/><circle pathLength="100" class="r" cx="${X0 + 30}" cy="${Y0 + 14}" r="4"/><circle pathLength="100" class="r" cx="${X0 + 44}" cy="${Y0 + 14}" r="4"/>${rows}</g>
<path pathLength="100" class="a" id="s14-ar" d="M735 263L1077 263"/>
<path pathLength="100" class="a" id="s14-ah" d="M1065 255L1078 263L1065 271"/>
</svg>
<div class="xs" id="s14-xs"><b>XO SPACE</b><i>its front end</i></div>
<div class="wm" id="s14-wm">${MARK("s14-mark")}<svg class="nm" viewBox="0 0 680 220" aria-label="Cowork API"><text x="340" y="168" text-anchor="middle">Cowork API</text></svg></div>
<div class="tag"><span id="s14-w0">The local</span><span id="s14-w1">control plane</span><span id="s14-w2">for AI</span><span id="s14-w3">coding agents.</span></div>
<div class="url" id="s14-url">${repo}github.com/quirq-ai/xo-cowork-api</div>
<div class="stats" id="s14-stats">155 PATHS · 175 OPERATIONS · 10 STARS · 10 DEC 2026</div>
<div class="credit" id="s14-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const $$ = (s) => Array.from(el.querySelectorAll(s));
    const W = (w, n) => k.word(seg, w, n);
    tl.fromTo($("#s14-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: T, ease: "power2.out" }, S);

    // the name: the mark draws on "XO", the name draws its outline and fills
    const xo = W("XO");
    k.draw($$(".xo-mark polyline"), xo - 0.35, 0.6, 0.3, "power2.inOut");
    const text = $("#s14-wm text");
    tl.fromTo(text, { strokeDashoffset: 2400, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, W("Cowork") - 0.15);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, W("API") - 0.2);

    // the callback: the docs page, small, after the name
    const api = W("API");
    k.draw($$("#s14-win .w, #s14-win > path, #s14-win circle"), api + 0.25, 0.8, 0.3, "power2.inOut");
    k.draw($$("#s14-win .r").filter((e) => e.tagName === "rect"), api + 0.55, 0.45, 0.4, "power1.out");
    k.draw($$("#s14-win .p"), api + 0.75, 0.35, 0.4, "power1.out");

    // the local control plane for AI coding agents
    [["local", 0, 0.25], ["control", 1, 0.12], ["for", 2, 0.12], ["coding", 3, 0.12]].forEach(([w, i, d]) => k.rise($(`#s14-w${i}`), W(w) - d, { y: 12, dur: 0.55 }));

    // and the service behind XO Space
    tl.fromTo($("#s14-xs"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, W("behind") - 0.1);
    k.draw([$("#s14-ar"), $("#s14-ah")], W("XO", 1) - 0.05, 0.6, 0.4, "power2.inOut");
    const sp = W("Space");
    tl.fromTo($("#s14-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, sp + 0.05);

    // the counts, dated, and the maker
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s14-stats"), end + 0.15, { y: 8, dur: 0.6 });
    tl.fromTo($("#s14-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.45);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("XO") - 0.3, vol: 0.12 },
      { name: "seal", at: ctx.word("Space") + 0.05, vol: 0.18 },
    ];
  },
};
