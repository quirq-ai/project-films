// 04 · Follow. The live watch page for Galaxy (10 Dec 2026, watch-tall, a 1600 x 1700 capture,
// no sign-in): the player, the film's name and maker, then "In this film" (every frame and
// chapter card with its time) and, beside it, "Up next" with the other forty films and the
// Autoplay switch (FACTS.md). The camera glides down to the chapters on "chapters". Then a real
// recording of the top of the same page takes over (countdown.mp4: opened at 1:20 with autoplay,
// 10 Dec 2026) and the Up next column is boxed on "next": Galaxy Sandbox's last moment plays, it
// ends as "When it ends" begins, the overlay counts "Starts in 5" down once a second, and at 0
// the page loads Solar System in place: its details and queue at once, its poster and opening a
// second later in the same player. The side column counts the seconds with it.

import { still, clip, overlay, LIVE, CALLOUT_CSS, SIDE_CSS } from "./_kit.mjs";

const M = { x: 110, y: 224, w: 1024 };
const CROP = { x: 0, y: 0, w: 1600, h: 1000 };
const PAGE_H = 1700;
// on the still (page px): the chapter list, and the Up next column's head and first films
const CH = { x: 34, y: 924, w: 1104, h: 452 };
const UP = { x: 1168, y: 80, w: 416, h: 590 };
const PAN = 500; // page px the camera travels down to the chapters
// countdown.mp4, measured from its frames (seconds into the recording): Galaxy Sandbox ends and
// the overlay shows "Starts in 5"; the page swaps to Solar System; its poster; its film plays
const REC = { ended: 7.33, swap: 13.03, poster: 14.17, plays: 14.4 };
// the player on the page (page px), for the ring round the countdown
const PLAYER = { x: 24, y: 88, w: 1124, h: 632 };
const NEXT = "Solar System";

const times = (ctx) => {
  // the film ends just as "When it ends" begins; the recording takes over a moment before
  const ended = ctx.word("When") - 0.25;
  const from = Math.max(0, REC.ended - (ended - ctx.seg.start));
  const at = (r) => +(ctx.seg.start + (r - from)).toFixed(3);
  const swap = +(ended - 0.6).toFixed(3);
  return { from, swap, ended: at(REC.ended), loaded: at(REC.swap), poster: at(REC.poster) };
};

export default {
  id: "04",
  css: CALLOUT_CSS("s04") + SIDE_CSS("s04") + `
#s04 #s04-l0 { top: 246px; }
#s04 #s04-l1 { top: 282px; }
#s04 #s04-l2 { top: 386px; }
#s04 #s04-l3 { top: 422px; }
#s04 #s04-rule { top: 528px; width: 560px; }
#s04 #s04-big { top: 552px; }
#s04 #s04-unit { top: 772px; }
#s04 #s04-l4 { top: 806px; }
`,
  html(ctx) {
    const t = times(ctx);
    const m = still(ctx, "watch-tall@2x.png", CROP, M, { id: "s04-m", size: [1600, PAGE_H] });
    const box = (id, b) => `<g id="${id}"><rect pathLength="100" class="halo" x="${m.X(b.x)}" y="${m.Y(b.y)}" width="${Math.round(b.w * m.s)}" height="${Math.round(b.h * m.s)}" rx="10"/><rect pathLength="100" class="thick" x="${m.X(b.x)}" y="${m.Y(b.y)}" width="${Math.round(b.w * m.s)}" height="${Math.round(b.h * m.s)}" rx="10"/></g>`;
    return `${LIVE("QTUBE · A WATCH PAGE")}
${m.html}
<i id="s04-t" hidden data-swap="${t.swap}" data-ended="${t.ended}" data-loaded="${t.loaded}" data-poster="${t.poster}" data-pan="${(PAN * m.s).toFixed(1)}"></i>
<div id="s04-cw" style="position:absolute;left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${m.h}px;overflow:hidden"><div id="s04-cc" style="position:absolute;inset:0">
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080" style="position:absolute;left:${-M.x}px;top:${-M.y}px">${box("s04-ch", CH)}</svg></div></div>
<div class="sd ml" id="s04-l0">IN THIS FILM</div>
<div class="sd ln" id="s04-l1">every frame and chapter card, with its time</div>
<div class="sd ml" id="s04-l2">UP NEXT</div>
<div class="sd ln" id="s04-l3">the other forty, and a switch for Autoplay</div>
<div class="sd rl" id="s04-rule"></div>
<div class="sd big" id="s04-big">5</div>
<div class="sd unit" id="s04-unit">SECONDS, THEN THE NEXT</div>
<div class="sd ln" id="s04-l4">${ctx.esc(NEXT)}, in the same player</div>`;
  },
  extra(ctx) {
    const t = times(ctx);
    const end = ctx.seg.start + ctx.seg.dur;
    const c = clip(ctx, "countdown.mp4", M, { id: "s04-c", start: t.swap, dur: end - t.swap, from: t.from + (t.swap - ctx.seg.start) });
    const rect = (id, b) => { const r = { x: c.X(b.x), y: c.Y(b.y), w: Math.round(b.w * c.s), h: Math.round(b.h * c.s) }; return `<g id="${id}"><rect pathLength="100" class="halo" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="10"/><rect pathLength="100" class="thick" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="10"/></g>`; };
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${rect("s04-up", UP)}${rect("s04-pr", PLAYER)}
</svg>`;
    return `${c.video}\n${overlay("s04-ov", t.swap, end - t.swap, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const W = (w) => k.word(seg, w);
    const d = $("s04-t").dataset;
    const swap = +d.swap, ended = +d.ended, loaded = +d.loaded, pan = +d.pan;
    tl.fromTo($("s04-m"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.02);
    // down to the chapters, the callout riding with the page
    const cam = [$("s04-m-cam"), $("s04-cc")];
    tl.fromTo(cam, { y: 0 }, { y: -pan, duration: 0.9, ease: "power2.inOut" }, W("film") - 0.05);
    const ch = $("s04-ch");
    k.draw(Array.from(ch.querySelectorAll("rect")), W("chapters") - 0.05, 0.5, 0, "power2.out");
    k.fade($("s04-l0"), W("lists") - 0.1, 0.4);
    k.rise($("s04-l1"), W("chapters") - 0.05, { y: 12 });
    // the recording of the page's top takes over, and what comes next is boxed on it
    tl.fromTo($("s04-c-vw"), { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power1.inOut" }, swap);
    tl.fromTo($("s04-cw"), { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, swap);
    const up = $("s04-up");
    k.draw(Array.from(up.querySelectorAll("rect")), Math.max(swap + 0.1, W("next.") - 0.3), 0.5, 0, "power2.out");
    tl.fromTo(up, { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, ended + 0.6);
    k.fade($("s04-l2"), W("what") - 0.1, 0.4);
    k.rise($("s04-l3"), W("next.") - 0.2, { y: 12 });
    // the film ends, the countdown runs, the next film loads in place
    const pr = $("s04-pr");
    k.draw(Array.from(pr.querySelectorAll("rect")), ended + 0.15, 0.5, 0, "power2.out");
    tl.fromTo(pr, { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, loaded - 0.1);
    k.strike($("s04-rule"), ended - 0.35, 0.5);
    k.rise($("s04-big"), ended - 0.15, { y: 16, dur: 0.4 });
    const big = $("s04-big");
    const o = { v: 5 };
    tl.fromTo(o, { v: 5 }, { v: 0, duration: 5, ease: "none", onUpdate: () => (big.textContent = String(Math.max(0, Math.ceil(o.v - 1e-6)))) }, ended);
    k.fade($("s04-unit"), ended + 0.1, 0.4);
    k.rise($("s04-l4"), W("five") - 0.1, { y: 12 });
  },
  sfx(ctx) {
    const t = times(ctx);
    const ticks = [0, 1, 2, 3, 4].map((i) => ({ name: "tick", at: t.ended + i, vol: 0.1 }));
    return [...ticks, { name: "whoosh", at: t.loaded - 0.1, vol: 0.12 }];
  },
};
