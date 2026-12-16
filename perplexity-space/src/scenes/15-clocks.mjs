// 15 · Half an hour in no time. Two clocks that showed the same time when the small computer was put away. The
// Mac's runs on for 30.1 minutes; the one inside has moved by 0.008 seconds (lab/out.txt, section 4). The
// second fig line says where SPACE differs: it sets the clock right after a wake.

import { DIAL as D, WIDE, mountCss, plateCss, px } from "./_mount.mjs";

const { r, y, a, b } = D;
const A0 = (38 + 31 / 60) * 6, A1 = (60 + 8 + 37 / 60) * 6, H0 = (38 + 31 / 60) * 0.5, H1 = (68 + 37 / 60) * 0.5;
const pt = (cx, q, deg) => `${(cx + q * Math.sin((deg * Math.PI) / 180)).toFixed(1)} ${(y - q * Math.cos((deg * Math.PI) / 180)).toFixed(1)}`;
const hands = (p, cx) => `<g id="${p}-h"><path class="hh" d="M${cx} ${y + 16}V${y - 88}"/></g><g id="${p}-m"><path class="mm" d="M${cx} ${y + 22}V${y - 146}"/></g><circle class="pin" cx="${cx}" cy="${y}" r="7"/>`;
const R = 162;

export default {
  id: "15",
  css: `${plateCss("#s15")}
${mountCss("#s15 .pw", WIDE)}
#s15 .hh { stroke: var(--ink); stroke-width: 8; }
#s15 .mm { stroke: var(--ink); stroke-width: 4.4; }
#s15 .pin { fill: var(--ink); stroke: none; }
#s15 .sect { fill: var(--link); fill-opacity: 0.16; stroke: none; }
#s15 .arc { stroke-width: 6; }
#s15 .fig2 { position: absolute; left: 288px; top: 197px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s15 .mid { position: absolute; left: 776px; top: 420px; width: 368px; text-align: center; font: var(--display-w) 62px/1.04 var(--display); color: var(--ink); }
#s15 .w { position: absolute; top: 236px; width: 640px; text-align: center; font: 600 19px/1 "JetBrains Mono", monospace; letter-spacing: 3.4px; color: var(--ink); white-space: nowrap; }
#s15 .t { position: absolute; width: 200px; text-align: center; top: 542px; font: 500 23px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
#s15 .n { position: absolute; top: 805px; width: 640px; display: flex; justify-content: center; align-items: baseline; gap: 20px; white-space: nowrap; }
#s15 .n b { font: var(--display-w) 92px/0.9 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
#s15 .n i { font: italic var(--serif-w) 40px/1 var(--serif); color: var(--ink2); }
#s15 #s15-nb b { color: var(--link); }
`,
  html(ctx) {
    const L = (cx) => Math.round(WIDE.x + cx * WIDE.s);
    return `${ctx.fig(13, "LOCAL RUN · A STAND-IN, A SMALL VIRTUAL COMPUTER ON THIS MAC, NOT SPACE")}
<div class="fig2" id="s15-f2">SPACE SETS ITS CLOCK RIGHT AFTER A WAKE</div>
<div class="pw" id="s15-pw">${ctx.plate("clocks")}</div>
<div class="pw"><svg class="ov" viewBox="0 0 1600 1000">
  <path class="sect" id="s15-sect" d="M${a} ${y}L${pt(a, R, A0)}A${R} ${R} 0 1 1 ${pt(a, R, A1)}Z"/>
  <path class="dr arc" pathLength="100" id="s15-arc" d="M${pt(a, R, A0)}A${R} ${R} 0 1 1 ${pt(a, R, A1)}"/>
  <g id="s15-ha">${hands("s15a", a)}</g><g id="s15-hb">${hands("s15b", b)}</g>
</svg></div>
<div class="w" id="s15-wa" style="left:${L(a) - 320}px">THE MAC'S CLOCK, SHOWN FASTER</div>
<div class="w" id="s15-wb" style="left:${L(b) - 320}px">THE SMALL COMPUTER'S OWN CLOCK</div>
<div class="t" id="s15-ta" style="left:${L(a) - 100}px">00:38:31</div><div class="t" id="s15-tb" style="left:${L(b) - 100}px">00:38:31</div>
<div class="mid"><span id="s15-h1">Half an hour</span><br/><span id="s15-h2">in no time</span></div>
<div class="n" id="s15-na" style="left:${L(a) - 320}px"><b id="s15-va">0.0</b><i>minutes</i></div>
<div class="n" id="s15-nb" style="left:${L(b) - 320}px"><b id="s15-vb">0.000</b><i>seconds</i></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo([$(".fig"), $("#s15-f2")], { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.05);
    k.drawPlate($(".plate-svg"), S - 0.1, T, { mainSpread: 0.08, detSpread: 0.1 });
    k.rise([$("#s15-wa"), $("#s15-wb")], S + 0.3, { y: 10, dur: 0.5, stagger: 0.12 });
    k.rise([$("#s15-h1"), $("#s15-h2")], S + 0.5, { y: 14, dur: 0.6, stagger: 0.12 });
    k.fade([$("#s15-ha"), $("#s15-hb"), $("#s15-ta"), $("#s15-tb")], S + 0.7, 0.4);
    k.fade([$("#s15-na"), $("#s15-nb")], S + 0.9, 0.4, 0, 1);
    const oa = "420 372", ob = "1180 372", A0 = 231.1, A1 = 411.7, H0 = 19.26, H1 = 34.31;
    tl.set($("#s15b-h"), { rotation: H0, svgOrigin: ob }, S);
    tl.set($("#s15b-m"), { rotation: A0, svgOrigin: ob }, S);
    // put away for half an hour
    const g = w("gone") - 0.05, d = 1.7, ease = "power2.inOut";
    tl.fromTo($("#s15a-h"), { rotation: H0, svgOrigin: oa }, { rotation: H1, svgOrigin: oa, duration: d, ease }, g);
    tl.fromTo($("#s15a-m"), { rotation: A0, svgOrigin: oa }, { rotation: A1, svgOrigin: oa, duration: d, ease }, g);
    tl.fromTo($("#s15-arc"), { strokeDashoffset: 101 }, { strokeDashoffset: 0, duration: d, ease }, g);
    k.fade($("#s15-sect"), g + d - 0.5, 0.6);
    const o = { s: 0 }, ta = $("#s15-ta"), va = $("#s15-va");
    const two = (n) => String(Math.floor(n)).padStart(2, "0");
    tl.fromTo(o, { s: 0 }, { s: 1806, duration: d, ease, onUpdate: () => {
      const q = 2311 + Math.round(o.s);
      ta.textContent = `${two(q / 3600)}:${two((q % 3600) / 60)}:${two(q % 60)}`;
      va.textContent = (o.s / 60).toFixed(1);
    } }, g);
    tl.fromTo([$("#s15-hb"), $("#s15-tb"), $("#s15-nb")], { opacity: 1 }, { opacity: 0.35, duration: 0.5, ease: "none", immediateRender: false }, g);
    // by its own count
    tl.fromTo([$("#s15-hb"), $("#s15-tb"), $("#s15-nb")], { opacity: 0.35 }, { opacity: 1, duration: 0.5, ease: "none", immediateRender: false }, w("own") - 0.2);
    const q = { v: 0 }, vb = $("#s15-vb");
    tl.fromTo(q, { v: 0 }, { v: 8, duration: 0.5, ease: "none", onUpdate: () => (vb.textContent = (q.v / 1000).toFixed(3)) }, w("less") - 0.05);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("gone"), vol: 0.2 },
      { name: "seal", at: ctx.word("hour") + 0.3, vol: 0.2 },
      { name: "tick", at: ctx.word("less") + 0.4, vol: 0.22 },
    ];
  },
};
