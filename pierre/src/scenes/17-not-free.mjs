// 17 · It still reads every line. The road of 06 at night, cut open: above it the one lit window,
// below it everything that had to be read, kept. Then what that takes on one scale: the most the
// page's script held on this Mac, garbage included (1,919 MB of 1,048,576 bytes), the makers' own
// figure for the same change, and the text itself. The warning is the front page's own words.
// FACTS.md, frame 17.

import { ROAD, roadBox } from "../../assets/plates/src/geo.mjs";
import { SMALL } from "./_small-tab.mjs";

const RY = 372, CY = 410, CH = 132, GB = 500, BY = 606;
const rnd = (i, s) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };

export default {
  id: "17",
  css: `
#s17 .rd { position: absolute; }
#s17 .ttl { position: absolute; left: 126px; top: 206px; font: var(--display-w) 66px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s17 .tb { position: absolute; left: 140px; top: ${RY - 73}px; }
#s17 .tb svg { overflow: visible; fill: none; stroke: var(--link); stroke-width: 2.6; stroke-linejoin: round; stroke-linecap: round; }
#s17 .tb .b { fill: color-mix(in oklab, var(--link) 26%, var(--bg)); }
#s17 .on { position: absolute; left: 258px; top: ${RY - 46}px; font: italic var(--serif-w) 32px/1 var(--serif); color: var(--link); white-space: nowrap; }
#s17 .cel { position: absolute; left: ${ROAD.x0}px; top: ${CY}px; width: ${ROAD.x1 - ROAD.x0}px; height: ${CH}px; border: 1.6px dashed var(--con); border-top: 0; box-sizing: border-box; }
#s17 .cv { position: absolute; left: ${ROAD.x0}px; top: ${CY}px; width: ${ROAD.x1 - ROAD.x0}px; height: ${CH}px; overflow: hidden; }
#s17 .cv .in { position: absolute; left: 0; top: 0; width: 100%; height: 100%; }
#s17 .cv svg { position: absolute; left: 0; top: 0; fill: none; stroke: var(--ink2); stroke-width: 2; }
#s17 .kp { position: absolute; left: 760px; width: 400px; top: ${CY + 33}px; height: 67px; text-align: center; font: italic var(--serif-w) 36px/63px var(--serif); color: var(--ink); background: var(--bg); white-space: nowrap; }
#s17 .lab { position: absolute; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); white-space: nowrap; }
#s17 .tr { position: absolute; left: ${ROAD.x0}px; width: ${2 * GB}px; height: 56px; border: 1.5px solid var(--line); border-left-color: var(--ink2); box-sizing: border-box; }
#s17 .bar { position: absolute; left: ${ROAD.x0}px; height: 56px; transform-origin: 0 50%; background: var(--ink2); }
#s17 .bar.a { background: var(--link); }
#s17 .in2 { position: absolute; left: ${ROAD.x0 + 16}px; font: 600 18px/56px "JetBrains Mono", monospace; letter-spacing: 0.5px; color: var(--bg); white-space: nowrap; }
#s17 .n { position: absolute; font: var(--display-w) 72px/56px var(--display); color: var(--ink); white-space: nowrap; }
#s17 .n.a { color: var(--link); }
#s17 .tx { position: absolute; left: ${ROAD.x0 + 0.711 * GB + 12}px; top: ${BY + 222}px; font: italic var(--serif-w) 28px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s17 svg.ov { position: absolute; left: 0; top: 0; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
#s17 svg.ov path, #s17 svg.ov rect { stroke-dasharray: 100 110; }
#s17 svg.ov .t { stroke-width: 1.8; stroke: var(--ink2); }
#s17 svg.ov .x { stroke: var(--link); stroke-width: 3.4; }
#s17 svg.ov .m { stroke: var(--ink); stroke-width: 2; stroke-dasharray: 7 7; }
#s17 .q { position: absolute; left: 1570px; top: ${BY + 18}px; font: italic var(--serif-w) 36px/1.2 var(--serif); color: var(--ink); white-space: nowrap; }
#s17 .by { position: absolute; left: 1572px; top: ${BY + 174}px; font: 500 17px/1.5 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const p = `pathLength="100"`;
    let d = "";
    for (let r = 0; r < 9; r++) { let x = 10 + 24 * rnd(r, 9), i = 0; while (x < 1646) { const l = 22 + 92 * rnd(i, r + 1); d += `M${x.toFixed(1)} ${(13 + r * 13.4).toFixed(1)}h${Math.min(l, 1650 - x).toFixed(1)}`; x += l + 10 + 16 * rnd(i, r + 40); i++; } }
    const PX = 1372, PY = BY - 6; // the phone
    let lines = "";
    [0, 1, 1, 2, 1, 0, 0, 1, 2, 2, 1, 0].forEach((n, i) => { lines += `<path ${p} class="t ph" d="M${PX + 20 + n * 12} ${PY + 48 + i * 17}h${(40 + 56 * rnd(i, 21)).toFixed(0)}"/>`; });
    return `${ctx.fig(13, "ON THE PAGE, UNDER IT, AND WHAT IT TAKES")}
<div class="ttl" id="s17-t">Not drawn is not the same as not there</div>
<div class="rd" style="${roadBox(RY)}" id="s17-rd">${ctx.plate("road-line").replace(/<g class="L-(con|lbl)"[^]*?<\/g>/g, "")}</div>
<div class="tb" id="s17-tb">${SMALL}</div><div class="on" id="s17-on">drawn: 1,645 pieces</div>
<div class="cel" id="s17-ce"></div>
<div class="cv" id="s17-cv"><div class="in" id="s17-ci"><svg viewBox="0 0 1660 ${CH}" width="1660" height="${CH}"><path d="${d}"/></svg></div></div>
<div class="kp" id="s17-kp">read and kept: 711 MB</div>
<div class="lab" id="s17-l" style="left:130px;top:${BY - 28}px">THE MOST MEMORY ITS SCRIPT HELD</div>
<div class="tr" id="s17-e0" style="top:${BY}px"></div><div class="tr" id="s17-e1" style="top:${BY + 76}px"></div>
<div class="bar a" id="s17-b0" style="top:${BY}px;width:${1.9 * GB}px"></div><div class="bar" id="s17-b1" style="top:${BY + 76}px;width:${1.15 * GB}px"></div>
<div class="in2" id="s17-i0" style="top:${BY}px">THIS MAC, GARBAGE INCLUDED, 16 DEC 2026</div><div class="in2" id="s17-i1" style="top:${BY + 76}px">THE MAKERS' OWN FIGURE, 29 MAY 2026</div>
<div class="n a" id="s17-n0" style="left:${ROAD.x0 + 2 * GB + 18}px;top:${BY}px">1.9 GB</div><div class="n" id="s17-n1" style="left:${ROAD.x0 + 2 * GB + 18}px;top:${BY + 76}px">1.15 GB</div>
<svg class="ov" viewBox="0 0 1920 1080" width="1920" height="1080">
<path class="m" id="s17-m" d="M${ROAD.x0 + 0.711 * GB} ${BY + 136}V${BY + 250}"/>
<g id="s17-ph"><rect ${p} x="${PX}" y="${PY}" width="158" height="282" rx="22"/><rect ${p} class="t" x="${PX + 9}" y="${PY + 32}" width="140" height="216" rx="4"/><path ${p} class="t" d="M${PX + 62} ${PY + 17}h34"/><path ${p} class="t" d="M${PX + 56} ${PY + 265}h46"/></g>
<g id="s17-ln">${lines}</g>
<g id="s17-x"><path ${p} class="x" d="M${PX + 92} ${PY + 32}L${PX + 66} ${PY + 92}L${PX + 98} ${PY + 118}L${PX + 58} ${PY + 176}L${PX + 84} ${PY + 198}L${PX + 64} ${PY + 248}"/><path ${p} class="x" d="M${PX + 66} ${PY + 92}L${PX + 9} ${PY + 74}"/><path ${p} class="x" d="M${PX + 98} ${PY + 118}L${PX + 149} ${PY + 140}"/><path ${p} class="x" d="M${PX + 58} ${PY + 176}L${PX + 9} ${PY + 204}"/></g>
</svg>
<div class="tx" id="s17-tx">the text itself, 0.71 GB</div>
<div class="q" id="s17-q">“This sometimes<br>crashes mobile<br>browsers”</div><div class="by" id="s17-by">DIFFSHUB.COM,<br>16 DEC 2026</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.rise($("#s17-t"), S + 0.15, { y: 18, dur: 0.6 });
    k.drawPlate($("#s17-rd .plate-svg"), S - 0.1, 2.6, { mainSpread: 0.15, detSpread: 0.15 });
    k.rise($("#s17-tb"), S + 0.5, { y: 12, dur: 0.5 });
    k.rise($("#s17-on"), S + 0.75, { y: 10, dur: 0.45 });
    k.fade([$("#s17-ce"), $("#s17-l"), $("#s17-e0"), $("#s17-e1")], S + 0.6, 0.5);
    k.draw($("#s17-ph"), S + 0.5, 0.7, 0.5);
    k.draw($("#s17-ln"), S + 1.0, 0.4, 0.8);
    // every line is read, and kept
    const a = w("Every") - 0.05, b = w("kept") + 0.25, D = b - a;
    tl.fromTo($("#s17-cv"), { x: -1660 }, { x: 0, duration: D, ease: "power1.inOut" }, a);
    tl.fromTo($("#s17-ci"), { x: 1660 }, { x: 0, duration: D, ease: "power1.inOut" }, a);
    k.fade($("#s17-kp"), w("kept") - 0.1, 0.35);
    // what that takes
    const g = w("over") - 0.1;
    tl.fromTo($("#s17-b0"), { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "power3.out" }, g);
    k.fade($("#s17-i0"), g + 0.45, 0.35);
    k.rise($("#s17-n0"), g + 0.3, { y: 10, dur: 0.4 });
    tl.fromTo($("#s17-b1"), { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "power3.out" }, g + 0.55);
    k.fade($("#s17-i1"), g + 0.95, 0.35);
    k.rise($("#s17-n1"), g + 0.8, { y: 10, dur: 0.4 });
    k.fade($("#s17-m"), g + 0.6, 0.3);
    k.rise($("#s17-tx"), g + 0.7, { y: 8, dur: 0.4 });
    // on a phone, sometimes, it is too much
    k.rise($("#s17-q"), w("sometimes") - 0.25, { y: 12, dur: 0.5 });
    k.fade($("#s17-by"), w("sometimes") + 0.1, 0.4);
    k.draw($("#s17-x"), w("crashes") - 0.05, 0.28, 0.2, "power3.out");
    tl.fromTo($("#s17-ln"), { opacity: 1 }, { opacity: 0.25, duration: 0.2, ease: "none" }, w("crashes") + 0.15);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.2, vol: 0.12 },
      { name: "keys", at: ctx.word("read"), vol: 0.12 },
      { name: "tick", at: ctx.word("over"), vol: 0.16 },
      { name: "seal", at: ctx.word("crashes"), vol: 0.2 },
    ];
  },
};
