// 01 · Comes back as a post. The hook: the live feed's top card on 10 Dec 2026 (Rediscover,
// Simulation & Science: "Mass Is Energy", a one-file HTML explainer). The card is up at once;
// on "folders" an engraved folder draws at left, on "piece" its one file is named, on
// "comes back" an arrow carries it into the card, and on "swipe" the card's three real slides
// slide past (cover, numbers, takeaway: three captures of the same carousel, FACTS.md). The
// HUD counts the library's 539 posts.

// 1x pixels in feed-sci-N.png (1600 x 1500): the card from its header to the slide's foot,
// and the slide inside it.
const CARD = { x: 568, y: 327, w: 696, h: 941 };
const SLIDE = { x: 569, y: 397, w: 694, h: 868 };
const M = { x: 790, y: 196, w: 490 };

export default {
  id: "01",
  css: `
#s01 .live { position: absolute; left: 120px; top: 168px; display: flex; align-items: center; gap: 14px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s01 .live b { font-weight: 500; color: var(--link); }
#s01 .live i { display: block; width: 40px; height: 1.5px; background: var(--line); }
#s01 .dot { width: 9px; height: 9px; border-radius: 50%; background: var(--link); }
#s01 .car { position: absolute; overflow: hidden; }
#s01 .track { position: absolute; left: 0; top: 0; }
#s01 .sl { position: absolute; top: 0; overflow: hidden; }
#s01 .glyph { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
#s01 .glyph path, #s01 .glyph rect { stroke: var(--ink); stroke-width: 2.4; fill: none; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 100 110; }
#s01 .glyph .thin { stroke: var(--ink2); stroke-width: 1.4; }
#s01 .glyph .arw { stroke: var(--link); stroke-width: 2.6; }
#s01 .fname { position: absolute; left: 196px; top: 596px; font: 500 24px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s01 .fmeta { position: absolute; left: 196px; top: 636px; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s01 .list { position: absolute; left: 1340px; top: 396px; }
#s01 .list .h { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); margin-bottom: 22px; }
#s01 .row { position: relative; display: flex; align-items: center; gap: 18px; height: 48px; font: 400 22px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink); opacity: 0.4; }
#s01 .row b { font-weight: 500; font-size: 16px; color: var(--muted); }
#s01 .hi { position: absolute; left: 1316px; top: 431px; width: 4px; height: 34px; background: var(--link); }
`,
  html(ctx) {
    const s = M.w / CARD.w;
    const H = Math.round(CARD.h * s);
    const sw = Math.round(SLIDE.w * s), sh = Math.round(SLIDE.h * s);
    const sx = Math.round((SLIDE.x - CARD.x) * s), sy = Math.round((SLIDE.y - CARD.y) * s);
    const img = (f, ox, oy) => `<img src="${ctx.capture(f)}" alt="" style="position:absolute;left:${(-ox * s).toFixed(1)}px;top:${(-oy * s).toFixed(1)}px;width:${(1600 * s).toFixed(1)}px;height:auto">`;
    const slides = [1, 2, 3].map((n, i) => `<div class="sl" style="left:${i * sw}px;width:${sw}px;height:${sh}px">${img(`feed-sci-${n}@2x.png`, SLIDE.x, SLIDE.y)}</div>`).join("");
    // a folder with its writing, the file lifting out of it, and the arrow into the card
    const glyph = `<svg class="glyph" viewBox="0 0 1920 1080">
<path id="s01-fold" pathLength="100" d="M190 392L190 560L520 560L520 392L330 392L306 366L204 366Q190 366 190 380Z"/>
<path class="thin s01-w" pathLength="100" d="M228 470L470 470"/><path class="thin s01-w" pathLength="100" d="M228 498L452 498"/><path class="thin s01-w" pathLength="100" d="M228 526L400 526"/>
<path id="s01-file" pathLength="100" d="M300 268L382 268L414 300L414 420L300 420Z M382 268L382 300L414 300"/>
<path class="arw" id="s01-arw" pathLength="100" d="M540 470C620 470 690 470 764 470M750 458L766 470L750 482"/>
</svg>`;
    return `<div class="live" id="s01-live"><span class="dot"></span><b>LIVE</b><i></i><span>INSTANTS.QUIRQ.DEV · 10 DEC 2026</span></div>
${glyph}
<div class="fname" id="s01-fname">mass-is-energy.html</div>
<div class="fmeta" id="s01-fmeta">ONE FILE · 5,008 BYTES</div>
<div class="mount" id="s01-m" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${H}px"><div class="shot"><div class="cam" id="s01-cam" style="position:absolute;inset:0">${img("feed-sci-1@2x.png", CARD.x, CARD.y)}<div class="car" style="left:${sx}px;top:${sy}px;width:${sw}px;height:${sh}px"><div class="track" id="s01-track" data-sw="${sw}" style="width:${3 * sw}px;height:${sh}px">${slides}</div></div></div></div></div>
<div class="list" id="s01-list"><div class="h">3 SLIDES</div><div class="row" id="s01-r1"><b>01</b>COVER</div><div class="row" id="s01-r2"><b>02</b>NUMBERS</div><div class="row" id="s01-r3"><b>03</b>TAKEAWAY</div></div>
<div class="hi" id="s01-hi"></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s01-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s01-cam"), { scale: 1.04, transformOrigin: "50% 30%" }, { scale: 1, duration: T, ease: "none" }, S);
    tl.fromTo($("#s01-live"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.15);
    k.counter(S + 0.3, "POSTS", 539, 2.4);
    // the folder on "folders", its file on "piece"
    const fo = k.word(seg, "folders");
    k.draw([$("#s01-fold")], fo - 0.25, 0.7, 0, "power2.inOut");
    k.draw(Array.from(el.querySelectorAll(".s01-w")), fo + 0.2, 0.5, 0.12, "power2.out");
    const pc = k.word(seg, "piece");
    k.draw([$("#s01-file")], pc - 0.35, 0.6, 0, "power2.inOut");
    k.rise([$("#s01-fname"), $("#s01-fmeta")], pc - 0.05, { y: 12, dur: 0.6, stagger: 0.12 });
    // into the card on "comes back"
    k.draw([$("#s01-arw")], k.word(seg, "comes") - 0.1, 0.7, 0, "power2.inOut");
    // the slide list on "post", then the swipes
    const po = k.word(seg, "post");
    k.rise([$("#s01-list")], po - 0.15, { y: 12, dur: 0.6 });
    tl.fromTo($("#s01-hi"), { opacity: 0, scaleY: 0 }, { opacity: 1, scaleY: 1, duration: 0.4, ease: "power2.out" }, po + 0.1);
    tl.fromTo($("#s01-r1"), { opacity: 0.4 }, { opacity: 1, duration: 0.3, ease: "none" }, po + 0.1);
    const track = $("#s01-track");
    const sw = +track.dataset.sw;
    const t1 = k.word(seg, "swipe") - 0.05, t2 = t1 + 1.05;
    tl.fromTo(track, { x: 0 }, { x: -sw, duration: 0.6, ease: "power3.inOut" }, t1);
    tl.fromTo(track, { x: -sw }, { x: -2 * sw, duration: 0.6, ease: "power3.inOut", immediateRender: false }, t2);
    tl.fromTo($("#s01-hi"), { y: 0 }, { y: 48, duration: 0.45, ease: "power2.inOut" }, t1 + 0.1);
    tl.fromTo($("#s01-hi"), { y: 48 }, { y: 96, duration: 0.45, ease: "power2.inOut", immediateRender: false }, t2 + 0.1);
    tl.fromTo($("#s01-r1"), { opacity: 1 }, { opacity: 0.4, duration: 0.3, ease: "none", immediateRender: false }, t1 + 0.1);
    tl.fromTo($("#s01-r2"), { opacity: 0.4 }, { opacity: 1, duration: 0.3, ease: "none" }, t1 + 0.15);
    tl.fromTo($("#s01-r2"), { opacity: 1 }, { opacity: 0.4, duration: 0.3, ease: "none", immediateRender: false }, t2 + 0.1);
    tl.fromTo($("#s01-r3"), { opacity: 0.4 }, { opacity: 1, duration: 0.3, ease: "none" }, t2 + 0.15);
  },
  sfx(ctx) {
    const sw = ctx.word("swipe");
    return [
      { name: "pencil", at: ctx.word("folders") - 0.25, vol: 0.14 },
      { name: "whoosh", at: sw - 0.05, vol: 0.1 },
      { name: "whoosh", at: sw + 1.0, vol: 0.1 },
    ];
  },
};
