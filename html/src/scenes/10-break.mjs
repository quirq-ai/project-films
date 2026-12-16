// 10 · Broken again, ten thousand ways. The three browsers take their places, then the test. Every
// sheet here is a real copy from the lab: lab/damage.mjs makes copy n the same way every run, so the
// scene breaks the page itself and marks where the ten hits landed. One copy large, then a wall of
// them and the count.

import { rng, damage } from "../../lab/damage.mjs";
import { FILE } from "./_page.mjs";
import { BOOK, iconCss } from "./_icons.mjs";
import { namesCss, namesHtml } from "./_browsers.mjs";

const TEXT = FILE.join("\n") + "\n", HITS = 10;
const BIG = 0; // the copy shown large: the run's first
const CX = 122, CY = 388, CW = 846, LH = 39.5, CH = LH * 11 + 34; // the large sheet
const GX = 1040, GY = 388, GCOLS = 6, GROWS = 4, TW = 112, TH = 104, GAP = 17.6; // the wall

/** Copy n again, keeping track of which characters the hits touched. Must end as damage() does. */
function copy(n) {
  const r = rng(n * 7919 + 1), c = [...TEXT].map((ch) => ({ ch, hit: 0 })), keys = [...TEXT], order = [];
  for (let i = 0; i < HITS; i++) {
    const at = Math.floor(r() * (c.length - 1)), kind = Math.floor(r() * 4);
    if (kind === 0) { c.splice(at, 1); c[at] = { ...c[at], gap: i + 1 }; order.push("lost"); }
    else if (kind === 1) { c.splice(at, 0, { ...c[at], hit: i + 1 }); order.push("doubled"); }
    else if (kind === 2) { [c[at], c[at + 1]] = [c[at + 1], c[at]]; c[at] = { ...c[at], hit: i + 1 }; c[at + 1] = { ...c[at + 1], hit: i + 1 }; order.push("swapped"); }
    else { c[at] = { ch: keys[Math.floor(r() * keys.length)], hit: i + 1 }; order.push("changed"); }
  }
  if (c.map((x) => x.ch).join("") !== damage(TEXT, HITS, n)) throw new Error("copy " + n + " is not the lab's");
  return c;
}

export default {
  id: "10",
  css: `
${namesCss("#s10")}${iconCss("#s10")}
#s10 .ic { position: absolute; left: 1560px; top: 372px; width: 250px; height: 210px; }
#s10 .ov { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 2.2; }
#s10 .ov path { stroke-dasharray: 100 110; }
#s10 .bk { position: absolute; left: 835px; top: 470px; width: 250px; height: 210px; }
#s10 .ps { position: absolute; left: 560px; width: 800px; top: 720px; text-align: center; font: 500 21px/1.6 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
#s10 .ps b { font-weight: 600; color: var(--ink); }
#s10 .sheet { position: absolute; left: ${CX}px; top: ${CY}px; width: ${CW}px; height: ${CH}px; box-sizing: border-box; background: var(--surface); border: 2.2px solid var(--ink); border-radius: 4px; box-shadow: 0 40px 60px -44px rgba(28,27,24,.5); }
#s10 .first { position: absolute; right: 24px; top: 24px; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s10 .row { position: absolute; left: 30px; font: 500 24px/${LH}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s10 .row u { text-decoration: none; position: relative; color: var(--link); font-weight: 700; }
#s10 .row u::before { content: ""; position: absolute; left: -2px; right: -2px; top: -1px; bottom: -3px; border-bottom: 3px solid var(--link); background: color-mix(in oklab, var(--link) 18%, transparent); }
#s10 .row u.g { display: inline-block; width: 0; }
#s10 .row u.g::before { left: -2px; right: auto; width: 4px; top: -24px; bottom: -7px; border: 0; background: var(--link); }
#s10 .wall { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; }
#s10 .wall .s { fill: var(--surface); stroke: var(--ink); stroke-width: 1.6; }
#s10 .wall .l { stroke: color-mix(in oklab, var(--ink) 34%, transparent); stroke-width: 3; fill: none; }
#s10 .wall .x { stroke: var(--link); stroke-width: 5; fill: none; }
#s10 .n { position: absolute; left: ${GX - 6}px; top: 774px; font: var(--display-w) 96px/1 var(--display); color: var(--ink); white-space: nowrap; font-variant-numeric: tabular-nums; }
#s10 .nl { position: absolute; left: ${GX + 246}px; top: 792px; font: 500 21px/1.5 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const c = copy(BIG), rows = [[]];
    for (const x of c) { if (x.gap) rows[rows.length - 1].push(`<u class="g" data-h="${x.gap}"></u>`); if (x.ch === "\n") { if (x.hit) rows[rows.length - 1].push(`<u data-h="${x.hit}"> </u>`); rows.push([]); } else rows[rows.length - 1].push(x.hit ? `<u data-h="${x.hit}">${ctx.esc(x.ch)}</u>` : ctx.esc(x.ch)); }
    while (rows.length && !rows[rows.length - 1].length) rows.pop();
    const first = rows.map((r) => Math.min(...[...r.join("").matchAll(/data-h="(\d+)"/g)].map((m) => +m[1]), 99));
    if (rows.length !== FILE.length) throw new Error("pick a copy that keeps its eleven lines");
    const sheet = rows.map((r, i) => `<div class="row" style="top:${17 + i * LH}px"${first[i] < 99 ? ` data-o="${first[i]}" data-layout-allow-overlap` : ""}>${ctx.esc(FILE[i])}</div>${first[i] < 99 ? `<div class="row" style="top:${17 + i * LH}px" data-d="${first[i]}" data-layout-allow-overlap>${r.join("")}</div>` : ""}`).join("");
    // the wall: each small sheet has the real line lengths of its copy, and its hits
    let wall = "";
    for (let i = 0; i < GCOLS * GROWS; i++) {
      const x0 = GX + (i % GCOLS) * (TW + GAP), y0 = GY + Math.floor(i / GCOLS) * (TH - 14 + 5), cc = copy(i);
      const h = TH - 18;
      let col = 0, ln = 0, l = "", hx = "";
      const px = 1.72, py = 7.1, at = (a, b) => [x0 + 9 + a * px, y0 + 9 + b * py];
      const ends = [];
      for (const ch of cc) { if (ch.hit || ch.gap) { const [a, b] = at(Math.min(col, 53), Math.min(ln, 10)); hx += `M${a.toFixed(1)} ${b.toFixed(1)}h3.4`; } if (ch.ch === "\n") { ends.push(col); col = 0; ln++; } else col++; }
      if (col) ends.push(col);
      ends.slice(0, 11).forEach((e, j) => { if (e) { const [a, b] = at(0, j); l += `M${a.toFixed(1)} ${b.toFixed(1)}h${(Math.min(e, 54) * px).toFixed(1)}`; } });
      wall += `<g class="t"><rect class="s" x="${x0.toFixed(1)}" y="${y0}" width="${TW}" height="${h}" rx="2"/><path class="l" d="${l}"/><path class="x" d="${hx}"/></g>`;
    }
    const p = `pathLength="100"`;
    return `${ctx.fig(ctx.seg.fig, "LOCAL RUN, 16 DEC 2026")}
${namesHtml("s10")}
<div id="s10-a"><svg class="ic bk" style="left:835px;top:470px" viewBox="0 0 250 210">${BOOK}</svg>
<svg class="ov" viewBox="0 0 1920 1080"><path ${p} d="M220 376V574H800"/><path ${p} d="M796 376V420H960V446"/><path ${p} d="M1400 376V574H1120"/></svg>
<div class="ps" id="s10-ps"><b>Chrome passes 1,956 of 1,973 shared tests</b><br>MEASURED FOR THE ARTICLE, DEC 2026</div></div>
<div class="sheet" id="s10-sh">${sheet}<div class="first">COPY 1</div></div>
<svg class="wall" viewBox="0 0 1920 1080" id="s10-w">${wall}</svg>
<div class="n" id="s10-n">10,000</div><div class="nl" id="s10-nl">broken copies of kettle.html<br>10 random hits in each</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    for (let i = 0; i < 3; i++) k.rise([$("#s10-bn" + i), $("#s10-bv" + i)], S + 0.1 + i * 0.22, { y: 18, dur: 0.5, stagger: 0.08 });
    k.draw($$("#s10-a .ic path"), S + 0.2, 0.7, 0.5);
    k.draw($$("#s10-a .ov path"), w("follow") - 0.15, 0.6, 0.15);
    k.rise($("#s10-ps"), w("big"), { y: 12, dur: 0.45 });
    // the test: one copy, hit ten times
    const a = w("test") - 0.15;
    tl.fromTo($("#s10-a"), { opacity: 1, y: 0 }, { opacity: 0, y: 24, duration: 0.35, ease: "power2.in" }, a);
    tl.fromTo($("#s10-sh"), { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, a + 0.25);
    const b = w("broke") - 0.05;
    for (let i = 1; i <= 10; i++) {
      const at = b + (i - 1) * 0.17, o = $("#s10-sh [data-o='" + i + "']"), d = $("#s10-sh [data-d='" + i + "']");
      if (o) tl.fromTo(o, { opacity: 1 }, { opacity: 0, duration: 0.06, ease: "none", immediateRender: false }, at);
      if (d) tl.fromTo(d, { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none" }, at);
    }
    // and ten thousand of them
    tl.fromTo($$("#s10-w .t"), { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.25, ease: "power2.out", stagger: 0.05 }, w("broke") + 0.35);
    const n = w("ten") - 0.1;
    k.rise($("#s10-n"), n, { y: 18, dur: 0.4 });
    k.countUp($("#s10-n"), n, 1.1, 24, 10000);
    k.rise($("#s10-nl"), n + 0.25, { y: 12, dur: 0.45 });
  },
  sfx(ctx) {
    const b = ctx.word("broke") - 0.05;
    return [
      { name: "pencil", at: ctx.seg.start + 0.45, vol: 0.12 },
      ...[0, 2, 4, 6, 8].map((i) => ({ name: "tick", at: b + i * 0.17, vol: 0.12 })),
      { name: "keys", at: ctx.word("ten") - 0.1, vol: 0.16 },
    ];
  },
};
