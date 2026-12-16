// 10 · Four tries prove nothing, so 3,398 more. Nine pairs on one scale: what a finished try took
// and what a failed try took, on average (lab/bills.txt, our count). No names: it is not a league
// table. Then everything the nine used as one long bill, 3.47 of 5.20 billion tokens dark.

import { typeCss, inkCss, ink } from "./_shop.mjs";
import { withKit } from "./_motion.mjs";
import { ell, hatch } from "../../assets/plates/src/engrave.mjs";

// average tokens for one try: finished, failed (lab/bills.txt, bank jobs, runs of 4 Aug 2026)
const NINE = [[1839187, 2696441], [1045198, 1565850], [982326, 1215882], [1570982, 2169941], [1047715, 1489266], [1077749, 1795051], [782872, 1275382], [1110268, 1522813], [1114702, 2135490]].sort((a, b) => a[0] - b[0]);
const PX = 100 / 1e6, RAIL = 236, X0 = 694, STEP = 124, SW = 46;
const BILL = { x: 216, y: 640, w: 1574, h: 96 }, CUT = BILL.x + BILL.w * (3.47 / 5.2);

const roll = (s) => {
  const x = 172, y0 = BILL.y, y1 = BILL.y + BILL.h, rx = 46, ry = 15;
  const body = [...ell(x, y0, rx, ry, Math.PI, Math.PI * 2, 3), ...ell(x, y1, rx, ry, 0, Math.PI, 3)];
  s.face(body); s.stroke("a", [[x - rx, y0], [x - rx, y1], ...ell(x, y1, rx, ry, Math.PI, 0, 3), [x + rx, y0]], false, 2.4);
  s.stroke("a", ell(x, y0, rx, ry, 0, Math.PI * 2, 3), false, 2.4);
  for (const k of [0.82, 0.64, 0.46, 0.26]) s.stroke("a", ell(x, y0, rx * k, ry * k, 0, Math.PI * 2, 3), false, 1.2);
  s.add("a", [-0.9, -0.76, -0.6, -0.42].map((k) => [[x + rx * k, y0 + ry * Math.sqrt(1 - k * k) + 3], [x + rx * k, y1 + ry * Math.sqrt(1 - k * k) - 3]]), 1.1);
};
const zig = (x, y, h) => Array.from({ length: 9 }, (_, i) => `L${x + (i % 2 ? 9 : 0)},${(y + (h * i) / 8).toFixed(1)}`).join("");

export default {
  id: "10",
  css: `${inkCss("#s10")}${typeCss("#s10")}
#s10 .big { position: absolute; left: 116px; top: 206px; font: var(--display-w) 172px/1 var(--display); color: var(--ink); white-space: nowrap; font-variant-numeric: tabular-nums; }
#s10 .who2 { left: 122px; top: 388px; font-size: 34px; white-space: nowrap; }
#s10 .ag { position: absolute; top: 208px; width: 98px; text-align: center; font: 500 18px/1 "JetBrains Mono", monospace; color: var(--ink2); }
#s10 svg.g { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
#s10 .rail { stroke: var(--ink); stroke-width: 2.6; fill: none; } #s10 .tk { stroke: var(--con); stroke-width: 1.2; fill: none; }
#s10 .ok { fill: var(--link); } #s10 .no { fill: url(#s10-hat); stroke: var(--ink); stroke-width: 2; } #s10 .nb { fill: var(--bg); }
#s10 .ml { position: absolute; left: 600px; width: 74px; text-align: right; font: 500 17px/1 "JetBrains Mono", monospace; color: var(--muted); }
#s10 .lg { top: 540px; display: flex; align-items: center; gap: 12px; font-size: 30px; white-space: nowrap; }
#s10 .lg svg { width: 30px; height: 30px; }
#s10 .even { left: 692px; top: 588px; white-space: nowrap; }
#s10 .ol { fill: none; stroke: var(--ink); stroke-width: 2.4; }
#s10 .dk { fill: url(#s10-hat2); }
#s10 .lt { fill: var(--link); }
#s10 .t1 { left: 222px; top: 758px; font-size: 40px; color: var(--ink); white-space: nowrap; }
#s10 .t1 b { font: 600 31px/1 "JetBrains Mono", monospace; font-style: normal; letter-spacing: 0.5px; }
#s10 .t2 { left: ${Math.round(CUT) + 8}px; top: 758px; font-size: 40px; color: var(--link); white-space: nowrap; }
#s10 .br { fill: none; stroke: var(--ink); stroke-width: 2.4; }
#s10 .bc { left: 216px; width: ${BILL.w}px; top: 834px; text-align: center; font-size: 34px; white-space: nowrap; color: var(--ink); }`,
  html(ctx) {
    const { x, y, w, h } = BILL;
    const pair = ([a, b], i) => {
      const px = X0 + i * STEP, r = (l, t, cls, id) => `<rect class="${cls}" ${id ? `id="${id}"` : ""} x="${l}" y="${RAIL}" width="${SW}" height="${(t * PX).toFixed(1)}"/>`;
      return `<g id="s10-a${i}">${r(px, a, "ok")}</g><g id="s10-b${i}">${r(px + SW + 6, b, "nb")}${r(px + SW + 6, b, "no")}</g>`;
    };
    const hat = (id, g, sw) => `<pattern id="${id}" width="${g}" height="${g}" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><path d="M0,${g / 2}H${g}" style="stroke:var(--ink);stroke-width:${sw};stroke-dasharray:none"/></pattern>`;
    return `${ctx.fig(7, "OUR COUNT: NINE AGENTS, RUNS OF 4 AUG 2026, JOBS AT A MADE-UP BANK")}
<div class="big" id="s10-n" data-layout-allow-overlap>3,398</div>
<div class="note who2" id="s10-one" data-layout-allow-overlap>tries of one job, by one agent</div>
<div class="note who2" id="s10-who" data-layout-allow-overlap>more tries, by nine newer agents</div>
<div class="note who2" id="s10-hard" style="top:432px">with harder jobs, at a bank</div>
<div class="ml" id="s10-ag" style="top:208px">AGENT</div>${NINE.map((_, i) => `<div class="ag" id="s10-c${i}" style="left:${X0 + i * STEP}px">${i + 1}</div>`).join("")}
<svg class="g" viewBox="0 0 1920 1080"><defs>${hat("s10-hat", 9, 2.2)}${hat("s10-hat2", 11, 3)}</defs>
${[1, 2].map((m) => `<path class="tk" id="s10-k${m}" d="M684,${RAIL + m * 100}H1800"/>`).join("")}
${NINE.map(pair).join("")}<path class="rail" id="s10-rail" pathLength="100" style="stroke-dasharray:100 110" d="M684,${RAIL}H1800"/></svg>
<div class="ml" id="s10-m1" style="top:${RAIL + 92}px">1M</div><div class="ml" id="s10-m2" style="top:${RAIL + 192}px">2M</div>
<div class="note lg" id="s10-g1" style="left:692px"><svg viewBox="0 0 30 30"><rect class="ok" x="2" y="2" width="26" height="26"/></svg><span class="blue">a finished try</span></div>
<div class="note lg" id="s10-g2" style="left:944px"><svg viewBox="0 0 30 30"><rect class="no" x="2" y="2" width="26" height="26"/></svg><span>a failed try</span></div>
<div class="note lg" id="s10-g3" style="left:1438px;color:var(--muted)">average tokens for one try</div>
<div class="sm even" id="s10-even">ON THE SAME JOB THE TWO ARE ABOUT EVEN, SO HARDER JOBS ARE PART OF IT</div>
<svg class="g" viewBox="0 0 1920 1080"><g id="s10-dk"><rect class="dk" x="${x}" y="${y}" width="${(CUT - x).toFixed(1)}" height="${h}"/><path d="M${CUT.toFixed(1)},${y}V${y + h}" class="ol"/></g><g id="s10-lt"><path class="lt" d="M${CUT.toFixed(1)},${y}H${x + w}${zig(x + w, y, h)}H${CUT.toFixed(1)}Z"/></g>
<clipPath id="s10-cp"><rect x="${x}" y="${y - 12}" width="1800" height="${h + 24}"/></clipPath><g clip-path="url(#s10-cp)"><g id="s10-pp"><path class="ol" d="M${x - 60},${y}H${x + w}${zig(x + w, y, h)}H${x - 60}"/></g></g></svg>
<svg class="ink" viewBox="0 0 1920 1080" id="s10-roll">${ink(roll)}</svg>
<div class="note t1" id="s10-t1"><b>3.47 of 5.20 billion</b> tokens, in tries that failed</div>
<div class="note t2" id="s10-t2">finished</div>
<svg class="ink" viewBox="0 0 1920 1080"><path class="br" id="s10-br" pathLength="100" d="M${x},812V822H${x + w}V812"/></svg>
<div class="note bc" id="s10-bc">what the bill counts</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.fade($(".fig"), S + 0.1, 0.5);
    // the bill is still on its roll, with only its end showing; the rail waits too
    k.draw($$("#s10-roll path"), S, 0.6, 0.3);
    tl.fromTo($("#s10-pp"), { x: -(G.w + 30) }, { x: -(G.w - 40), duration: 0.45, ease: "power2.out" }, S + 0.5);
    k.draw([$("#s10-rail")], S + 0.2, 0.9, 0);
    k.fade([$("#s10-k1"), $("#s10-k2"), $("#s10-m1"), $("#s10-m2")], S + 0.8, 0.5);
    k.rise($("#s10-n"), S + 0.15, { y: 22, dur: 0.5 });
    k.rise($("#s10-one"), S + 0.45, { y: 12, dur: 0.5 });
    tl.fromTo($("#s10-one"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, w("counted") - 0.1);
    const n = { v: 4 }, out = $("#s10-n"), a = w("counted"), b = w("more");
    const show = () => { out.textContent = Math.round(n.v).toLocaleString("en-US"); };
    show();
    tl.fromTo(n, { v: 4 }, { v: 3398, duration: b - a + 0.2, ease: "power2.inOut", onUpdate: show }, a);
    // the count pulls the paper out to its full length
    tl.fromTo($("#s10-pp"), { x: -(G.w - 40) }, { x: 0, duration: b - a + 0.45, ease: "power2.inOut", immediateRender: false }, a);
    k.rise($("#s10-who"), w("from") - 0.1, { y: 14, dur: 0.5 });
    // nine agents, by number: their places on the rail wait for the two bars
    k.fade($("#s10-ag"), w("nine") - 0.1, 0.3);
    for (let i = 0; i < 9; i++) k.pop($("#s10-c" + i), w("nine") + i * 0.09, { from: 0.4, dur: 0.4 });
    k.rise($("#s10-hard"), w("harder") - 0.25, { y: 14, dur: 0.5 });
    // nine pairs
    const p = w("all") - 0.35, f = w("failing") - 0.05;
    k.fade($("#s10-g1"), p - 0.1, 0.4);
    k.fade($("#s10-g2"), f - 0.1, 0.4);
    k.fade($("#s10-g3"), p + 0.2, 0.4);
    for (let i = 0; i < 9; i++) {
      tl.fromTo($("#s10-a" + i), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 -2% 0)", duration: 0.5, ease: "power2.out" }, p + i * 0.07);
      tl.fromTo($("#s10-b" + i), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 -5% -2% -5%)", duration: 0.75, ease: "power2.out" }, f + i * 0.08);
    }
    k.fade($("#s10-even"), w("than"), 0.4);
    // two thirds of everything
    const t = w("thirds") - 0.2;
    tl.fromTo($("#s10-dk"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 -1% 0 0)", duration: w("failed") - t, ease: "power1.inOut" }, t);
    k.rise($("#s10-t1"), w("went") - 0.3, { y: 12, dur: 0.5 });
    // the bill counts all of it
    k.draw([$("#s10-br")], w("bill") - 0.1, 0.7, 0);
    k.rise($("#s10-bc"), w("counts") - 0.05, { y: 10, dur: 0.45 });
    tl.fromTo($("#s10-lt"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 -1% 0 0)", duration: 0.5, ease: "power2.out" }, w("not") - 0.1);
    k.rise($("#s10-t2"), w("finishing", 1) - 0.1, { y: 12, dur: 0.45 });
    k.pulseMeter(w("bill"), 2.2);
  }, {}, { w: BILL.w }),
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("counted"), vol: 0.14 },
      { name: "page", at: ctx.word("counted") + 0.35, vol: 0.12 },
      { name: "page", at: ctx.word("thirds") - 0.2, vol: 0.14 },
      { name: "seal", at: ctx.word("not") - 0.05, vol: 0.2 },
    ];
  },
};
