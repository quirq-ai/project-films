// 19 · Seven get round the gateway. The booth twice, with the same tries: on the left a few addresses are
// allowed and seven of the twelve lines bend round it; on the right nothing is allowed and every line ends.
// The two halves were not the same size, and the small print says so.

import { ROUND as R, WIDE, mountCss, plateCss, px } from "./_mount.mjs";

const [L, Z] = R.halves, y = R.line, bar = (x, v) => `M${x} ${v - 8}v16`;
const start = (h) => h.x + 48, gate = (h) => h.booth.x + 3;
/** A try that ends at the booth's window. */
const stop = (id, h, v) => `<path class="dr try" pathLength="100" id="${id}" d="M${start(h)} ${y}C${start(h) + 90} ${y} ${gate(h) - 110} ${v} ${gate(h)} ${v}${bar(gate(h), v)}"/>`;
/** A try that goes over the roof: ends on the globe, or above the roof. */
const over = (id, h, i, through) => {
  const top = 276 - i * 9.5, mid = h.booth.x + 65, o = h.web, q = ((198 + i * 8.5) * Math.PI) / 180;
  const ex = o.x + (o.r + 7) * Math.cos(q), ey = o.y + (o.r + 7) * Math.sin(q), a = `C${start(h) + 110} ${y} ${start(h) + 120} ${top} ${mid} ${top}`;
  return through
    ? `<path class="dr try" pathLength="100" id="${id}" d="M${start(h)} ${y}${a}S${(ex - 60).toFixed(1)} ${(ey - 42).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}"/><circle class="hit" id="${id}h" cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="5"/>`
    : `<path class="dr try" pathLength="100" id="${id}" d="M${start(h)} ${y}${a}M${mid} ${top - 8}v16"/>`;
};

export default {
  id: "19",
  css: `${plateCss("#s19")}
${mountCss("#s19 .pw", WIDE)}
#s19 .try { stroke-width: 2.6; }
#s19 .st .try { stroke: var(--ink2); }
#s19 .hit { fill: var(--link); stroke: none; }
#s19 .hh { position: absolute; top: 282px; font: 600 20px/1 "JetBrains Mono", monospace; letter-spacing: 3.2px; color: var(--ink); white-space: nowrap; }
#s19 .res { position: absolute; top: 776px; display: flex; align-items: center; gap: 26px; white-space: nowrap; }
#s19 .res b { font: var(--display-w) 100px/1 var(--display); color: var(--ink); min-width: 250px; }
#s19 .res b .v { display: inline-grid; justify-items: center; }
#s19 .res b .v > * { grid-area: 1 / 1; font-style: normal; }
#s19 .res b .v em { color: var(--muted); }
#s19 .res b > i { font-style: normal; color: var(--muted); font-size: 62px; padding: 0 10px; }
#s19 .res > span { font: 600 18px/1.55 "JetBrains Mono", monospace; letter-spacing: 1.8px; color: var(--ink2); }
#s19 .res u { text-decoration: none; }
#s19 #s19-a u { color: var(--link); }
`,
  html(ctx) {
    const X = (u) => px(WIDE, [u, 0])[0];
    return `${ctx.fig(16, "PERPLEXITY'S OWN TEST · 23 SEP AND 11 NOV 2026")}
<div class="head" id="s19-h">Seven get round the gateway</div>
<div class="pw" id="s19-pw">${ctx.plate("round")}</div>
<div class="pw"><svg class="ov" viewBox="0 0 1600 1000">
  <g class="st">${[372, 388, 404, 420, 436].map((v, i) => stop(`s19-s${i}`, L, v)).join("")}</g>
  ${Array.from({ length: 7 }, (_, i) => over(`s19-o${i}`, L, i, true)).join("")}
  <g class="st">${[372, 388, 404, 420, 436].map((v, i) => stop(`s19-z${i}`, Z, v)).join("")}${[0, 2, 4, 6].map((i, n) => over(`s19-z${5 + n}`, Z, i, false)).join("")}</g>
</svg></div>
<div class="hh" id="s19-ha" style="left:${X(L.x) + 70}px">A FEW ADDRESSES ALLOWED</div><div class="hh" id="s19-hz" style="left:${X(Z.x) + 70}px">NO ADDRESS ALLOWED</div>
<div class="res" id="s19-a" style="left:${X(L.x)}px"><b><span class="v"><em id="s19-aq">?</em><u id="s19-an">7</u></span><i>of</i>12</b><span id="s19-al">MODELS, BEFORE THE FIX,<br/>NO HINTS</span></div>
<div class="res" id="s19-z" style="left:${X(Z.x)}px"><b><span class="v"><em id="s19-zq">?</em><u id="s19-zn">0</u></span><i>of</i>54</b><span id="s19-zl">RUNS,<br/>NINE MODELS</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.05);
    k.rise($("#s19-h"), S + 0.05, { y: 14, dur: 0.5 });
    k.drawPlate($(".plate-svg"), S - 0.1, T, { lbl: 0.6, mainSpread: 0.07, detSpread: 0.08 });
    k.rise([$("#s19-ha"), $("#s19-hz")], S + 0.5, { y: 10, dur: 0.45, stagger: 0.12 });
    k.fade([$("#s19-a"), $("#s19-z")], S + 0.7, 0.4);
    // a few allowed: five end at the window, seven go over the roof
    const a = w("few") - 0.1;
    for (let i = 0; i < 5; i++) k.draw([$("#s19-s" + i)], a + i * 0.07, 0.8, 0, "power2.out");
    for (let i = 0; i < 7; i++) {
      const t = w("seven") - 0.15 + i * 0.17;
      k.draw([$("#s19-o" + i)], t, 1.0, 0, "power1.inOut");
      k.pop($(`#s19-o${i}h`), t + 0.9, { from: 0.2, dur: 0.25 });
    }
    tl.fromTo($("#s19-aq"), { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none" }, w("seven") - 0.1);
    k.pop($("#s19-an"), w("seven") - 0.05, { from: 0.7 });
    // none allowed: nine models, and every line ends
    const z = w("none") - 0.35;
    for (let i = 0; i < 9; i++) k.draw([$("#s19-z" + i)], z + i * 0.07, 0.75, 0, "power2.out");
    tl.fromTo($("#s19-zq"), { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none" }, w("nobody") - 0.1);
    k.pop($("#s19-zn"), w("nobody") - 0.05, { from: 0.7 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("few") + 0.5, vol: 0.16 },
      { name: "whoosh", at: ctx.word("seven"), vol: 0.14 },
      { name: "seal", at: ctx.word("seven"), vol: 0.22 },
      { name: "tick", at: ctx.word("none"), vol: 0.16 },
      { name: "seal", at: ctx.word("nobody"), vol: 0.22 },
    ];
  },
};
