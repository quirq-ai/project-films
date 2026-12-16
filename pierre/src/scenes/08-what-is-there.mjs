// 08 · Draw only what is there. The real page halfway down: on the left a readable part of it,
// on the right the same page small enough to see what is drawn. 47 lines fit the window, ten
// more wait above and ten below (200 px each way, CodeView.ts:871), and past them the page is
// only a place. Both scroll together by 22 lines. Captures: lab/shots.mjs; FACTS.md, frame 08.

// the tower: the page's right column at PX screen pixels to one of its own, lines of 20
const PX = 0.36, LINE = 20 * PX, TX = 1226, TW = Math.round(633 * PX), WIN = 47 * LINE, SP = 200 * PX;
const TY = 206, TH = 664, WY = TY + (TH - WIN) / 2, BY = WY - SP, BH = WIN + SP * 2;
const IMG = { w: TW, h: 2500 * PX, first: 5618 }; // the capture starts at line 5618
const imgY = WY - (5658 - IMG.first) * LINE; // line 5658 is the first in the window
// the part that can be read: the same lines, 18 of them
const M = { x: 136, y: 320, w: 830, h: 540 }, K = M.w / 633, BAR = 46 * K, FROM = 5661;
const rnd = (i, s) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };

export default {
  id: "08",
  css: `
#s08 .ttl { position: absolute; left: 128px; top: 214px; font: var(--display-w) 62px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s08 .ttl.v { color: var(--link); font-size: 84px; top: 202px; }
#s08 .ttl small { font: italic var(--serif-w) 32px/1 var(--serif); color: var(--ink2); margin-left: 26px; vertical-align: 6px; }
#s08 .mount img { width: ${M.w}px; }
#s08 .bar { position: absolute; left: 0; top: 0; z-index: 2; }
#s08 .code { position: absolute; left: 0; top: ${BAR.toFixed(1)}px; width: 100%; bottom: 0; overflow: hidden; }
#s08 .code img { position: absolute; left: 0; top: ${(-(FROM - IMG.first) * 20 * K).toFixed(1)}px; }
#s08 .tw { position: absolute; left: ${TX}px; width: ${TW}px; overflow: hidden; background: #fff; }
#s08 .tw img { position: absolute; left: 0; width: ${TW}px; height: ${IMG.h}px; }
#s08 .gh { position: absolute; left: ${TX}px; top: ${TY}px; width: ${TW}px; height: ${TH}px; overflow: hidden; -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 70px, #000 ${TH - 70}px, transparent ${TH}px); mask-image: linear-gradient(180deg, transparent 0, #000 70px, #000 ${TH - 70}px, transparent ${TH}px); }
#s08 .gh svg { position: absolute; left: 0; overflow: visible; fill: none; stroke: var(--ink2); stroke-opacity: 0.62; stroke-width: 1.8; stroke-dasharray: 7 5; }
#s08 svg.ov { position: absolute; left: 0; top: 0; overflow: visible; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s08 svg.ov path { stroke-dasharray: 100 110; }
#s08 .wn { stroke: var(--ink); stroke-width: 3.2; } #s08 .sb { stroke: var(--link); stroke-width: 2.2; } #s08 .lp { stroke: var(--ink2); stroke-width: 1.3; } #s08 .ul { stroke: var(--link); stroke-width: 3; } #s08 .ar { stroke: var(--link); stroke-width: 2.6; }
#s08 .lb { position: absolute; left: ${TX + TW + 34}px; font: italic var(--serif-w) 33px/1.12 var(--serif); color: var(--ink); white-space: nowrap; }
#s08 .lb b { display: block; font: var(--display-w) 104px/1 var(--display); color: var(--ink); }
#s08 .lb.a { color: var(--link); } #s08 .lb.g { color: var(--muted); }
`,
  html(ctx) {
    const p = `pathLength="100"`, R = TX + TW;
    const page = (cls, y, h) => `<div class="tw" id="s08-${cls}" style="top:${y.toFixed(1)}px;height:${h.toFixed(1)}px"><img class="sc" src="${ctx.capture("mid-code.png")}" alt="" style="top:${(imgY - y).toFixed(1)}px"></div>`;
    let g = "";
    for (let i = -8; i < 130; i++) { const y = imgY - TY + (i + 0.5) * LINE, x = 36 + [0, 8, 16, 8, 16, 24][Math.floor(rnd(Math.floor(i / 3), 5) * 6)]; if (rnd(i, 2) < 0.86) g += `M${x} ${y.toFixed(1)}h${(24 + 140 * rnd(i, 1)).toFixed(0)}`; }
    const lr = { x: TX, y: WY + (FROM - 5658) * LINE, w: TW, h: ((M.h - BAR) / (20 * K)) * LINE };
    const tip = (y, d) => `M${R + 16} ${y}V${y + d * 46}M${R + 8} ${y + d * 34}L${R + 16} ${y + d * 46}L${R + 24} ${y + d * 34}`;
    return `${ctx.fig(6, "DIFFSHUB, HALFWAY DOWN: FILE 43,810 OF 76,872")}
<div class="ttl" id="s08-t1">Halfway down: a network card's driver</div>
<div class="ttl v" id="s08-t2">virtualization</div>
<div class="mount" id="s08-m" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${M.h}px"><div class="shot"><img class="bar" src="${ctx.capture("mid-bar.png")}" alt="The name of the file on DiffsHub's page"><div class="code"><img id="s08-ci" src="${ctx.capture("mid-code.png")}" alt="Code of ice_common.c on DiffsHub's page"></div></div></div>
<div class="gh" id="s08-gh"><svg id="s08-gi" viewBox="0 0 ${TW} ${TH}" width="${TW}" height="${TH}" style="top:0"><path d="${g}"/></svg></div>
${page("b1", BY, SP)}${page("b0", WY, WIN)}${page("b2", WY + WIN, SP)}
<svg class="ov" viewBox="0 0 1920 1080" width="1920" height="1080">
<path ${p} class="lp" d="M${TX} ${TY + 50}V${TY + TH - 50}"/><path ${p} class="lp" d="M${R} ${TY + 50}V${TY + TH - 50}"/>
<path ${p} class="ul" id="s08-ul" d="M${M.x + 64 * K} ${M.y + 37 * K}H${M.x + 190 * K}"/>
<path ${p} class="lp lo" d="M${lr.x.toFixed(1)} ${lr.y.toFixed(1)}h${lr.w.toFixed(1)}v${lr.h.toFixed(1)}h${(-lr.w).toFixed(1)}Z"/>
<path ${p} class="lp lo" d="M${lr.x.toFixed(1)} ${lr.y.toFixed(1)}L${M.x + M.w} ${M.y + BAR}"/><path ${p} class="lp lo" d="M${lr.x.toFixed(1)} ${(lr.y + lr.h).toFixed(1)}L${M.x + M.w} ${M.y + M.h}"/>
<path ${p} class="sb" id="s08-sb1" d="M${TX - 8} ${WY - 4}V${BY}H${R + 8}V${WY - 4}"/><path ${p} class="sb" id="s08-sb2" d="M${TX - 8} ${WY + WIN + 4}V${WY + WIN + SP}H${R + 8}V${WY + WIN + 4}"/>
<path ${p} class="wn" id="s08-wn" d="M${TX - 8} ${WY}H${R + 8}V${WY + WIN}H${TX - 8}Z"/>
<path ${p} class="ar" id="s08-a1" d="${tip(BY - 10, -1)}"/><path ${p} class="ar" id="s08-a2" d="${tip(BY + BH + 56, -1)}"/>
</svg>
<div class="lb" id="s08-l0" style="top:${WY + WIN / 2 - 76}px"><b>47</b>lines fit</div>
<div class="lb a" id="s08-l1" style="top:${BY + SP / 2 - 18}px">10 spare lines</div>
<div class="lb a" id="s08-l2" style="top:${WY + WIN + SP / 2 - 20}px">10 spare lines</div>
<div class="lb g" id="s08-g1" style="top:${TY + 26}px">not drawn</div>
<div class="lb g" id="s08-g2" style="top:${TY + TH - 62}px">not drawn</div>
<div class="lb a" id="s08-o1" style="top:${TY + 26}px">old lines go</div>
<div class="lb a" id="s08-o2" style="top:${TY + TH - 62}px">new ones come</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.rise($("#s08-t1"), S + 0.12, { y: 18, dur: 0.6 });
    tl.fromTo($("#s08-m"), { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.1);
    k.draw([$("#s08-ul")], w("network") - 0.15, 0.5, 0);
    // the page as a place, before anything is drawn on it
    k.fade($("#s08-gh"), S + 0.35, 0.7);
    k.draw($$(".lp:not(.lo)"), S + 0.25, 0.9, 0.1);
    // what is drawn: the window, then the spare lines
    const d = w("draws") - 0.25;
    k.draw([$("#s08-wn")], d, 0.7, 0);
    k.fade($("#s08-b0"), d + 0.35, 0.45);
    k.rise($("#s08-l0"), w("fits") - 0.1, { y: 12, dur: 0.45 });
    k.draw($$(".lo"), w("screen") - 0.1, 0.5, 0.2);
    const s = w("spare") - 0.15;
    k.draw([$("#s08-sb1"), $("#s08-sb2")], s, 0.5, 0.1);
    k.fade([$("#s08-b1"), $("#s08-b2")], s + 0.2, 0.4);
    k.rise([$("#s08-l1"), $("#s08-l2")], s + 0.2, { y: 8, dur: 0.4 });
    const n = w("nothing") - 0.1;
    k.rise([$("#s08-g1"), $("#s08-g2")], n, { y: 8, dur: 0.4 });
    k.counter(n - 0.2, "PIECES ON PAGE", 1585, 1.0);
    k.pulseMeter(n, 1.6);
    // scroll: 22 lines, both pictures together
    const c = w("Scroll") + 0.05, D = w("come") - c + 0.35, K = 830 / 633;
    tl.fromTo($$(".sc"), { y: 0 }, { y: -22 * 7.2, duration: D, ease: "sine.inOut" }, c);
    tl.fromTo($("#s08-gi"), { y: 0 }, { y: -22 * 7.2, duration: D, ease: "sine.inOut" }, c);
    tl.fromTo($("#s08-ci"), { y: 0 }, { y: -22 * 20 * K, duration: D, ease: "sine.inOut" }, c);
    const o = w("old") - 0.15, q = w("new") - 0.15;
    tl.fromTo($("#s08-g1"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, o - 0.15);
    k.rise($("#s08-o1"), o, { y: 10, dur: 0.4 });
    k.draw([$("#s08-a1")], o, 0.45, 0);
    tl.fromTo($("#s08-g2"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, q - 0.15);
    k.rise($("#s08-o2"), q, { y: 10, dur: 0.4 });
    k.draw([$("#s08-a2")], q, 0.45, 0);
    // its name
    const v = w("called") - 0.1;
    tl.fromTo($("#s08-t1"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, v - 0.1);
    k.rise($("#s08-t2"), w("virtualization") - 0.2, { y: 18, dur: 0.6 });
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.15, vol: 0.2 },
      { name: "pencil", at: ctx.word("draws"), vol: 0.14 },
      { name: "whoosh", at: ctx.word("Scroll"), vol: 0.12 },
      { name: "seal", at: ctx.word("virtualization"), vol: 0.2 },
    ];
  },
};
