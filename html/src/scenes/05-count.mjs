// 05 · Nine pages in ten had a mistake. If every browser were strict: one sheet with one mistake, and
// Firefox's real error page (frame 04) for each reader. Then the count that settled it: how many pages
// were tested, as 667 dots, one for each thousand, then the share of them with at least one mistake. The people who counted are named,
// with the years (FACTS.md, frame 05): Ian Hickson, 2006, and Jens Oliver Meiert, 2026.

import { disc, discCss } from "./_page.mjs";

const COLS = 29, ROWS = 23, D = 26.6, X0 = 1022, Y0 = 236, R = 9, BAD = 627;
const GX = 712, GY = 240, GW = 250, GH = 121, GAP = 24;

export default {
  id: "05",
  css: `
${discCss("#s05")}
#s05 .ov { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; }
#s05 .ov .s { stroke: var(--ink); stroke-width: 2.4; stroke-linejoin: round; fill: var(--surface); stroke-dasharray: 100 110; }
#s05 .ov .w { stroke: var(--ink2); stroke-width: 1.6; stroke-linecap: round; stroke-dasharray: 100 110; }
#s05 .ov .f { stroke: var(--link); stroke-width: 2; stroke-dasharray: 100 110; }
#s05 .rd { position: absolute; width: ${GW}px; height: ${GH}px; background: var(--surface); outline: 2px solid var(--ink); overflow: hidden; }
#s05 .rd img { position: absolute; left: 0; top: 0; width: 100%; height: auto; }
#s05 .it { position: absolute; font: italic var(--serif-w) 36px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s05 .dots { position: absolute; inset: 0; width: 1920px; height: 1080px; }
#s05 .dots .h circle { fill: none; stroke: var(--ink2); stroke-width: 1.8; }
#s05 .dots .b circle { fill: var(--link); }
#s05 .big { position: absolute; left: 112px; top: 226px; font: var(--display-w) 270px/.86 var(--display); letter-spacing: -0.015em; color: var(--ink); white-space: nowrap; }
#s05 .big small { font-size: 150px; letter-spacing: 0; }
#s05 .ttl { position: absolute; left: 122px; top: 486px; font: var(--display-w) 58px/1.04 var(--display); color: var(--ink); white-space: nowrap; }
#s05 .src { position: absolute; left: 122px; font: 500 20px/1.65 "JetBrains Mono", monospace; letter-spacing: 1.5px; color: var(--ink2); white-space: nowrap; }
#s05 .src b { font-weight: 600; color: var(--ink); }
#s05 .rl { position: absolute; left: 122px; top: 746px; width: 760px; height: 2px; background: var(--line); transform-origin: 0 50%; }
#s05 .key { position: absolute; left: ${X0 - R}px; top: ${Y0 + ROWS * D + 2}px; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const p = `pathLength="100"`, rowY = (r) => GY + r * (GH + GAP + 4);
    const readers = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) readers.push(`<div class="rd" style="left:${GX + c * (GW + GAP)}px;top:${rowY(r)}px"><img src="${ctx.capture("firefox-kettle-s.png")}" alt=""/><img class="e" src="${ctx.capture("firefox-strict-s.png")}" alt=""/></div>`);
    const fan = [0, 1, 2, 3].map((r) => `<path ${p} class="f" d="M470 472C580 472 560 ${rowY(r) + GH / 2} ${GX - 14} ${rowY(r) + GH / 2}"/>`).join("");
    const dot = (i) => `<circle cx="${(X0 + Math.floor(i / ROWS) * D).toFixed(1)}" cy="${(Y0 + (i % ROWS) * D).toFixed(1)}" r="${R}"/>`;
    const cols = (to) => {
      const g = [];
      for (let c = 0; c < COLS; c++) {
        const l = [];
        for (let i = c * ROWS; i < Math.min(to, (c + 1) * ROWS); i++) l.push(dot(i));
        if (l.length) g.push(`<g>${l.join("")}</g>`);
      }
      return g.join("");
    };
    const text = [372, 412, 472, 512, 552, 592].map((y, i) => `<path ${p} class="w" d="M276 ${y}H${[420, 396, 430, 404, 424, 366][i]}"/>`).join("");
    return `${ctx.fig(ctx.seg.fig, "WHO PAYS FOR A MISTAKE")}
<div id="s05-a"><svg class="ov" viewBox="0 0 1920 1080"><path ${p} class="s" d="M226 300H420L462 342V652H226Z"/><path ${p} class="s" d="M420 300V342H462" style="fill:none"/>${text}${fan}</svg>
${disc(1, "s05-d", 226, 472, 58)}<div class="it" id="s05-w" style="left:262px;top:684px">the writer</div><div class="it" id="s05-rs" style="left:${GX}px;top:${rowY(4) + 8}px">the readers</div>${readers.join("")}</div>
<svg class="dots" viewBox="0 0 1920 1080"><g class="h" id="s05-h">${cols(COLS * ROWS)}</g><g class="b" id="s05-b">${cols(BAD)}</g></svg>
<div class="big" id="s05-q" data-layout-allow-overlap>667,416</div><div class="ttl" id="s05-qt" data-layout-allow-overlap>pages tested</div>
<div class="big" id="s05-big"><span id="s05-n" data-layout-allow-overlap>93.9</span><small>%</small></div>
<div class="ttl" id="s05-t" data-layout-allow-overlap>of pages had at least one mistake</div>
<div class="src" id="s05-s1" style="top:584px"><b>667,416 pages tested, 626,575 with mistakes</b></div>
<div class="src" id="s05-s3" style="top:617px">Ian Hickson, the HTML Standard's editor<br>INFORMAL COUNT, 2006</div>
<div class="rl" id="s05-rl"></div>
<div class="src" id="s05-s2" style="top:766px"><b>2026: of the 200 most visited home pages, 2 have none</b><br>Jens Oliver Meiert, September 2026</div>
<div class="key" id="s05-k">1 DOT = 1,000 PAGES</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    // the readers have the page; then they pay
    k.pop($$(".rd"), S + 0.05, { from: 0.8, dur: 0.35, stagger: 0.02, ease: "power2.out" });
    k.rise($("#s05-rs"), S + 0.35, { y: 8, dur: 0.4 });
    k.draw($$("#s05-a .s"), S + 0.05, 0.6, 0.1);
    k.draw($$("#s05-a .w"), S + 0.3, 0.3, 0.3);
    k.pop($("#s05-d"), S + 0.5, { from: 0.3, dur: 0.4 });
    tl.fromTo($$(".rd .e"), { yPercent: 102 }, { yPercent: 0, duration: 0.35, ease: "power3.out", stagger: 0.03 }, w("pay") - 0.12);
    const ww = w("writer's") - 0.1;
    k.rise($("#s05-w"), ww, { y: 8, dur: 0.4 });
    k.draw($$("#s05-a .f"), ww + 0.05, 0.6, 0.2);
    // the count
    const a = w("And") - 0.1;
    tl.fromTo($("#s05-a"), { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none" }, a);
    tl.fromTo($$("#s05-h > g"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: 0.045 }, a + 0.25);
    k.rise($("#s05-k"), a + 0.5, { y: 8, dur: 0.4 });
    k.rise($("#s05-s3"), a + 0.4, { y: 14, dur: 0.5 });
    const q = w("over") - 0.1;
    k.rise($("#s05-q"), q, { y: 30, dur: 0.45 });
    k.countUp($("#s05-q"), q, 1.15, 0, 667416);
    k.rise($("#s05-qt"), q + 0.35, { y: 18, dur: 0.45 });
    const m = w("more") - 0.05;
    tl.fromTo([$("#s05-q"), $("#s05-qt")], { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, m - 0.27);
    k.rise($("#s05-s1"), m + 0.1, { y: 10, dur: 0.45 });
    tl.fromTo($$("#s05-b > g"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.045 }, m);
    tl.fromTo($("#s05-big"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, m - 0.05);
    k.countUp($("#s05-n"), m, 1.25, 0, 93.9, (v) => v.toFixed(1));
    k.rise($("#s05-t"), w("nine") - 0.05, { y: 18, dur: 0.5 });
    tl.fromTo($("#s05-rl"), { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.inOut" }, w("ten") - 0.25);
    k.rise($("#s05-s2"), w("ten") - 0.05, { y: 12, dur: 0.45 });
  },
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("pay"), vol: 0.18 },
      { name: "keys", at: ctx.word("And") + 0.3, vol: 0.1 },
      { name: "keys", at: ctx.word("more"), vol: 0.15 },
      { name: "tick", at: ctx.word("ten") - 0.05, vol: 0.14 },
    ];
  },
};
