// 19 · Zip the past first. Fig. 12. The order that keeps both. The strip waits with its tear line
// marked; before anything is torn, a copy of it is folded and put in the empty pigeonhole. Only then
// is the strip torn down to the three lines the board needs.

import { P, paperCss, strip, stub, ghost, ov, motion } from "./_paper.mjs";
import { AT, FILE, EDGE, LAST } from "./_shore.mjs";
import { SHELF, hole } from "../../assets/plates/src/tower-geo.mjs";

const R = AT.x + P.w, H = FILE.length * P.h, our = hole(...SHELF.empty), K = 0.42;
const bx = R + 18, y0 = AT.y + 4, y1 = LAST - 12, ym = (y0 + y1) / 2;

export default {
  id: "19",
  css: `${paperCss("#s19")}
#s19 .q { stroke: var(--link); stroke-width: 3; stroke-dasharray: 100 110; }
#s19 .cut { stroke: var(--link); stroke-width: 3; stroke-dasharray: 11 9; }
#s19 .ov text.qt { font-family: var(--serif); font-style: italic; font-weight: var(--serif-w); font-size: 47px; fill: var(--link); }
#s19 .ov text.qt.s { fill: var(--ink2); font-size: 40px; }
#s19 .ov text.by { font-size: 23px; font-weight: 600; letter-spacing: 2px; }
#s19 .hl { stroke: var(--link); stroke-width: 5; stroke-dasharray: 100 110; }
`,
  html(ctx) {
    return `${ctx.fig(12, "FIRST THE FOLD, THEN THE TEAR")}
<div class="pw">${ctx.plate("shelf")}
${ov(`
${ghost({ id: "s19-g", x: AT.x, y: AT.y, n: 5 })}
<g class="paper" id="s19-both">${stub({ id: "s19-c", x: AT.x, y: LAST, lines: FILE[5], edge: EDGE })}
${strip({ id: "s19-b", x: AT.x, y: AT.y, panels: FILE.slice(0, 5), torn: EDGE })}</g>
<text class="qt" id="s19-a1" x="${R + 58}" y="${our.y + 24}">the past, folded</text><text class="qt" id="s19-a2" x="${R + 58}" y="${our.y + 76}">and put away</text><text class="by" id="s19-a3" x="${R + 58}" y="${our.y + 122}">6,948 BYTES</text>
<path class="hl" id="s19-hl" pathLength="100" d="M${our.x} ${our.y}h${SHELF.w}v${SHELF.h}h-${SHELF.w}Z"/>
<path class="q" id="s19-nl" pathLength="100" d="M${R + 12} ${LAST + 34}H${R + 46}"/><text class="qt" id="s19-n1" x="${R + 58}" y="${LAST + 48}">now, for the board</text><text class="by" id="s19-n2" x="${R + 58}" y="${LAST + 94}">45 BYTES</text>
${strip({ id: "s19-z", x: AT.x, y: AT.y, panels: FILE })}
<g id="s19-ask"><path class="cut" id="s19-cut" d="M${AT.x - 22} ${LAST}H${R + 50}"/><text class="qt s" id="s19-ct" x="${R + 62}" y="${LAST + 12}">compact?</text>
<path class="q" id="s19-br" pathLength="100" d="M${bx} ${y0}C${bx + 20} ${y0} ${bx + 13} ${ym - 60} ${bx + 13} ${ym - 22}C${bx + 13} ${ym - 7} ${bx + 19} ${ym} ${bx + 32} ${ym}C${bx + 19} ${ym} ${bx + 13} ${ym + 7} ${bx + 13} ${ym + 22}C${bx + 13} ${y1 - 100} ${bx + 20} ${y1} ${bx} ${y1}"/>
<text class="qt" id="s19-q1" x="${bx + 48}" y="${ym - 12}">will anyone</text><text class="qt" id="s19-q2" x="${bx + 48}" y="${ym + 40}">want the past?</text></g>`)}</div>`;
  },
  motion: motion(function ($, w) {
    const at = (x, n) => w(x, n) - S;
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.drawPlate($(".plate-svg"), S - 0.3, 2.2, { mainSpread: 0.4, detSpread: 0.4 });
    const b = $("#s19-b-m"), c = $("#s19-c-m"), z = $("#s19-z-m"), g = $("#s19-z"), rags = el.querySelectorAll(".rag, .rim");
    k.fade([$("#s19-cut")], w("compact") - 0.15, 0.3);
    k.rise([$("#s19-ct")], w("compact") - 0.05, { y: 8, dur: 0.4 });
    k.draw([$("#s19-br")], w("ask") - 0.05, 0.8, 0);
    k.rise([$("#s19-q1")], w("anyone") - 0.1, { y: 10, dur: 0.4 });
    k.rise([$("#s19-q2")], w("want") - 0.1, { y: 10, dur: 0.4 });
    const zip = at("zip") - 0.25, put = at("put") - 0.1, tear = at("away") + 0.28, H = 648, K = 0.42;
    tl.fromTo($("#s19-ask"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, S + zip - 0.15);
    clock((t) => {
      const rise = ramp(t, 0, 0.45);
      c.style.opacity = t < zip ? 0 : 1;
      z.style.opacity = rise.toFixed(3);
      // the copy comes off the strip, folding as it goes, then flies to its hole
      const m = out(t, zip, zip + 0.8), f = ramp(t, put, put + 0.62), s = 1 + (K - 1) * f;
      const x = 372 * m + (1162 - 372) * f, y = 24 * (1 - rise) - 204 * f - 150 * Math.sin(Math.PI * f);
      z.setAttribute("transform", "translate(" + x.toFixed(1) + " " + (y + H * (1 - s)).toFixed(1) + ") scale(" + s.toFixed(4) + ")");
      lay(g, ramp(t, zip + 0.1, zip + 0.85), "bottom");
      // only now the tear
      $("#s19-both").classList.toggle("paper", t < tear);
      $("#s19-g").style.opacity = ramp(t, tear + 0.2, tear + 0.6).toFixed(3);
      b.style.opacity = t < zip ? 0 : t < tear + 0.5 ? 1 : (1 - ramp(t, tear + 0.72, tear + 1.1)).toFixed(3);
      const r = ramp(t, tear, tear + 0.4), q = Math.max(0, t - tear - 0.34), d = 1000 * q * q - 70 * q;
      rags.forEach((e) => (e.style.opacity = ramp(t, tear, tear + 0.12).toFixed(3)));
      b.setAttribute("transform", "translate(" + (-14 * r - 70 * q).toFixed(1) + " " + (-12 * r + Math.max(-20, d)).toFixed(1) + ") rotate(" + (-2.6 * r - 15 * q).toFixed(2) + " 0 540)");
    });
    const land = S + put + 0.6;
    k.draw([$("#s19-hl")], land - 0.1, 0.5, 0);
    k.rise([$("#s19-a1"), $("#s19-a2"), $("#s19-a3")], S + put + 0.1, { y: 10, dur: 0.4, stagger: 0.08 });
    k.draw([$("#s19-nl")], S + tear + 0.25, 0.3, 0);
    k.rise([$("#s19-n1"), $("#s19-n2")], S + tear + 0.25, { y: 10, dur: 0.4, stagger: 0.08 });
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("zip") - 0.05, vol: 0.3 },
      { name: "whoosh", at: ctx.word("put"), vol: 0.14 },
      { name: "lock", at: ctx.word("away") + 0.22, vol: 0.24 },
      { name: "page", at: ctx.word("away") + 0.34, vol: 0.34 },
    ];
  },
};
