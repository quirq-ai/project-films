// 05 · Hot spots. The live run from 14:11 to 20:00 (10 Dec 2026), two minutes of the app's
// timeline per video frame, beside the first row of its own hot spot list (H-01, "ENE flank
// (head)", tracked 12 to 350 minutes over the clip). A ring picks H-01 up on
// "Flare-ups" and follows it north with the head of the fire (positions read off the frames
// at each hour); its badge in the list is boxed on "number"; on "moves" a trail shows where
// it has been, a dot at each hour. The list's trend column is the product's own text (an
// up or down triangle, or its own en dash when flat: product text, kept). The HUD follows
// "Area burned", 8 to 1,008 acres.

import { clip, overlay, CALLOUT_CSS, LIST_CSS } from "./_kit.mjs";

const M = { x: 110, y: 212, w: 650 }, H = 650; // hot.mp4: page (230, 112) 560 x 560 at 1.1607
const R = { x: 840, y: 250, w: 664 }, HR = 158; // hot-row.mp4: page (1268, 399) 332 x 79 at 2x
// H-01, read off the clip at each hour: [video frame, clip x, clip y, ring radius]
const PATH = [[16, 282, 548, 40], [38, 303, 511, 48], [68, 348, 429, 62], [98, 327, 309, 70], [128, 313, 259, 72], [158, 326, 238, 74], [188, 361, 202, 75]];

export default {
  id: "05",
  css: CALLOUT_CSS("s05") + LIST_CSS("s05") + `
#s05-ov .trail { stroke: #a9c2ff; stroke-width: 2.6; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#s05-ov .dot { fill: #a9c2ff; }
#s05 .rcap { position: absolute; left: ${R.x}px; top: ${R.y - 34}px; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const m = clip(ctx, "hot.mp4", M, H, { id: "s05-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const r = clip(ctx, "hot-row.mp4", R, HR, { id: "s05-r", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${ctx.fig(2, "HOT SPOTS · LIVE, 10 DEC 2026")}
${m.frame}
<div class="rcap" id="s05-rcap">THE APP'S HOT SPOT LIST, FIRST ROW</div>
${r.frame}`;
  },
  extra(ctx) {
    const m = clip(ctx, "hot.mp4", M, H, { id: "s05-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const r = clip(ctx, "hot-row.mp4", R, HR, { id: "s05-r", start: ctx.seg.start, dur: ctx.seg.dur });
    const [, x0, y0, r0] = PATH[0];
    // the trail runs through the hourly positions up to 19:00, where H-01 is on "moves"
    const trail = PATH.slice(0, 6).map(([, x, y], i) => `${i ? "L" : "M"}${M.x + x} ${M.y + y}`).join("");
    // the row's badge "01": row clip x 38 to 94, y 60 to 100
    const items = ["120 m blocks of burning cells, three or more together", "the nearest within 520 m keeps the number", "H-01: the same number since 14:11"];
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" class="trail" id="s05-tr" d="${trail}"/>
  ${PATH.slice(0, 6).map(([, x, y], i) => `<circle class="dot" id="s05-d${i}" cx="${M.x + x}" cy="${M.y + y}" r="5.5"/>`).join("")}
  <g id="s05-g"><circle pathLength="100" class="cl" id="s05-c1" cx="${M.x + x0}" cy="${M.y + y0}" r="${r0}"/></g>
  <rect pathLength="100" class="cl" id="s05-c2" x="${R.x + 30}" y="${R.y + 52}" width="72" height="56" rx="10"/>
</svg>
${items.map((t, i) => `<div class="li" id="s05-i${i + 1}" style="left:${R.x}px;top:${R.y + HR + 58 + i * 60}px"><b>${i + 1}</b><span>${t}</span></div>`).join("\n")}`;
    return `${m.video}\n${r.video}\n${overlay("s05-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s05-m"), $("s05-m-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    tl.fromTo([$("s05-r"), $("s05-r-vw"), $("s05-rcap")], { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.2);
    // "Flare-ups": the ring picks H-01 up, then follows it hour by hour
    const P = [[16, 282, 548, 40], [38, 303, 511, 48], [68, 348, 429, 62], [98, 327, 309, 70], [128, 313, 259, 72], [158, 326, 238, 74], [188, 361, 202, 75]];
    const f = (n) => S + n / 30;
    k.draw([$("s05-c1")], k.word(seg, "Flare-ups") - 0.15, 0.45, 0, "power2.out");
    for (let i = 1; i < P.length; i++) {
      const [a, ax, ay, ar] = P[i - 1], [b, bx, by, br] = P[i];
      tl.fromTo($("s05-g"), { x: ax - P[0][1], y: ay - P[0][2] }, { x: bx - P[0][1], y: by - P[0][2], duration: (b - a) / 30, ease: "none", immediateRender: i === 1 }, f(a));
      tl.fromTo($("s05-c1"), { attr: { r: ar } }, { attr: { r: br }, duration: (b - a) / 30, ease: "none", immediateRender: i === 1 }, f(a));
    }
    // the rules, on their words
    k.rise($("s05-i1"), k.word(seg, "gather") - 0.15, { y: 8, dur: 0.45 });
    k.rise($("s05-i2"), k.word(seg, "keeps") - 0.1, { y: 8, dur: 0.45 });
    k.draw([$("s05-c2")], k.word(seg, "number") - 0.12, 0.4, 0, "power2.out");
    // "moves": where H-01 has been
    const mv = k.word(seg, "moves") - 0.1;
    k.draw([$("s05-tr")], mv, 0.9, 0, "power2.inOut");
    tl.fromTo([0, 1, 2, 3, 4, 5].map((i) => $(`s05-d${i}`)), { opacity: 0, scale: 0.3, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)", stagger: 0.15 }, mv);
    k.rise($("s05-i3"), k.word(seg, "moves"), { y: 8, dur: 0.45 });
    for (const [t, v, d] of seg.cnt) k.counter(S + t, "ACRES BURNED", v, d);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("Flare-ups") - 0.1, vol: 0.16 }, { name: "tick", at: ctx.word("number") - 0.08, vol: 0.16 }];
  },
};
