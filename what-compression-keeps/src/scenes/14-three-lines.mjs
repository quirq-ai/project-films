// 14 · Three lines left. Fig. 9. One band for each of the voice's three sentences: 2,880 lines
// become the torn stub; both ratios as bars on one scale, so that a thousand against six is seen;
// and the board, read once from the whole log and once from the three lines, the same both times.

import { minute, paperCss, stub, ov, motion } from "./_paper.mjs";
import { EDGE } from "./_shore.mjs";

const X0 = -88, X1 = 1712, FULL = X1 - X0, MANY = 43334 / 45, SIX = 43334 / 6948, B1 = 418, B2 = 520, BH = 74;
const small = (SIX / MANY) * FULL, BY = 706, BW = 806, RX = X1 - BW;
const vals = [["LAMP", "LIT"], ["WIND", "14"], ["DOOR", "SHUT"]];
const board = (id, x, file) => `<text class="hd" x="${x}" y="${BY - 20}">THE BOARD, READ FROM <tspan class="lc">${file}</tspan></text><rect class="bd2" x="${x}" y="${BY}" width="${BW}" height="112" rx="4"/><rect class="bd3" x="${x + 8}" y="${BY + 8}" width="${BW - 16}" height="96"/>${vals.map(([a, b], i) => { const cx = x + 26 + i * 262; return `<text class="bl" x="${cx}" y="${BY + 66}">${a}</text><g class="tin" id="${id}-${i}"><rect x="${cx + 84}" y="${BY + 24}" width="146" height="64" rx="6"/><text x="${cx + 157}" y="${BY + 76}" text-anchor="middle">${b}</text></g>`; }).join("")}`;

export default {
  id: "14",
  css: `${paperCss("#s14")}
#s14 .ov text.num { font-family: var(--display); font-weight: var(--display-w); font-size: 196px; font-variant-numeric: tabular-nums; }
#s14 .ov text.num.k { fill: var(--link); }
#s14 .ov text.un { font-family: var(--serif); font-style: italic; font-weight: var(--serif-w); font-size: 56px; fill: var(--ink2); }
#s14 .ar { stroke: var(--link); stroke-width: 4; stroke-dasharray: 100 110; }
#s14 .ov text.hd { font-size: 20px; font-weight: 600; letter-spacing: 3.4px; fill: var(--muted); }
#s14 .ov text.hd .lc, #s14 .lc { letter-spacing: 1px; }
#s14 .slot { stroke: var(--ink2); stroke-width: 1.8; stroke-dasharray: 8 9; opacity: .6; }
#s14 .b1 { fill: var(--link); stroke: none; } #s14 .b2 { fill: var(--ink); stroke: none; }
#s14 .ov text.rt { font-family: var(--display); font-weight: var(--display-w); font-size: 66px; }
#s14 .ov text.rt.in { fill: var(--surface); }
#s14 .ov text.rt .w { font-family: var(--serif); font-style: italic; font-weight: var(--serif-w); font-size: 44px; }
#s14 .bd2 { fill: var(--surface); stroke: var(--ink); stroke-width: 2.6; } #s14 .bd3 { stroke: var(--ink2); stroke-width: 1.2; }
#s14 .ov text.bl { font-size: 22px; font-weight: 600; letter-spacing: 2px; }
#s14 .tin rect { fill: var(--bg); stroke: var(--ink); stroke-width: 2; }
#s14 .ov .tin text { font-family: var(--display); font-weight: var(--display-w); font-size: 56px; }
#s14 .eq { stroke: var(--link); stroke-width: 9; stroke-dasharray: 100 110; }
#s14 .cut { stroke: var(--line); stroke-width: 2; }
`,
  html(ctx) {
    const mid = (X0 + BW + RX) / 2;
    return `${ctx.fig(9, "BOTH WAYS, ON ONE SCALE")}
<div class="pw">${ov(`
<g id="s14-a"><text class="num" id="s14-n" data-layout-allow-overlap x="${X0 - 4}" y="258">2,880</text><text class="un" id="s14-nu" x="318" y="258">lines</text></g>
<path class="ar" id="s14-ar" pathLength="100" d="M484 206H742m-30 -20l30 20l-30 20"/>
${stub({ id: "s14-c", x: 812, y: 152, lines: minute("07:59"), edge: EDGE })}
<text class="num k" id="s14-3" x="1226" y="258">3</text><text class="un" id="s14-3u" x="1322" y="258">lines</text>
<path class="cut" id="s14-c1" d="M${X0} 326H${X1}"/>
<text class="hd" id="s14-h" x="${X0}" y="384">HOW MANY TIMES SMALLER</text>
<rect class="slot" id="s14-sl" x="${X0}" y="${B1}" width="${FULL}" height="${BH}"/>
<rect class="b1" id="s14-b1" x="${X0}" y="${B1}" width="${FULL}" height="${BH}"/>
<text class="rt in" id="s14-t1" x="${X0 + 34}" y="${B1 + 59}">963 <tspan class="w">times smaller, compacted</tspan></text>
<rect class="b2" id="s14-b2" x="${X0}" y="${B2}" width="${small.toFixed(2)}" height="${BH}"/>
<text class="rt" id="s14-t2" x="${X0 + 34}" y="${B2 + 59}">6.24 <tspan class="w">times smaller, zipped</tspan></text>
<path class="ar" id="s14-ul" pathLength="100" d="M${X0 + 36} ${B2 + 78}H${X0 + 496}"/>
<path class="cut" id="s14-c2" d="M${X0} 638H${X1}"/>
<g id="s14-bo">${board("s14-l", X0, "night.log")}${board("s14-r", RX, "small.log")}</g>
<path class="eq" id="s14-e1" pathLength="100" d="M${mid - 34} ${BY + 42}h68"/><path class="eq" id="s14-e2" pathLength="100" d="M${mid - 34} ${BY + 70}h68"/>`)}</div>`;
  },
  motion: motion(function ($, w) {
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.rise([$("#s14-a")], S + 0.1, { y: 18, dur: 0.5 });
    k.fade([$("#s14-c1"), $("#s14-c2"), $("#s14-h"), $("#s14-sl")], S + 0.25, 0.5);
    k.fade([$("#s14-b2"), $("#s14-t2")], S + 0.35, 0.5);
    k.rise([$("#s14-bo")], S + 0.4, { y: 14, dur: 0.5 });
    k.rise([$("#s14-c-m")], S + 0.2, { y: 24, dur: 0.5 });
    k.draw([$("#s14-ar")], w("become") - 0.1, 0.6, 0);
    k.rise([$("#s14-3")], w("three", 1) - 0.12, { y: 26, dur: 0.5 });
    k.rise([$("#s14-3u")], w("three", 1) + 0.05, { y: 10, dur: 0.4 });
    // a thousand, against six
    tl.fromTo($("#s14-b1"), { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 1.5, ease: "power2.inOut" }, w("almost") - 0.1);
    k.fade([$("#s14-t1")], w("thousand", 1) + 0.1, 0.4);
    tl.to($("#s14-sl"), { opacity: 0, duration: 0.3, ease: "none" }, w("almost") + 1.1);
    k.draw([$("#s14-ul")], w("not") - 0.05, 0.5, 0);
    // the board
    [0, 1, 2].forEach((i) => k.pop([$("#s14-l-" + i), $("#s14-r-" + i)], w("board") - 0.1 + i * 0.2, { from: 0.8, dur: 0.35 }));
    k.draw([$("#s14-e1"), $("#s14-e2")], w("difference") - 0.1, 0.4, 0.1);
  }),
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("become") - 0.05, vol: 0.14 },
      { name: "whoosh", at: ctx.word("almost") + 0.1, vol: 0.18 },
      { name: "tick", at: ctx.word("six"), vol: 0.18 },
      { name: "seal", at: ctx.word("difference"), vol: 0.2 },
    ];
  },
};
