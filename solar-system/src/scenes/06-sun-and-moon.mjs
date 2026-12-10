// 06 · The Sun and the Moon. The terms plate engraves every periodic term the app adds to the
// Sun's and the Moon's mean motion, each the wave it really makes from 10 Dec 2026, to one
// scale: the headers and small terms first, then on "largest" the accent, the biggest term of
// each (1.913° for the Sun, 6.289° and 5.128° for the Moon). ephemeris.ts:22 to :57.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "06",
  css: KEYED_CSS("s06") + `
#s06 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s06 .cap { width: 560px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE SUN AND THE MOON")}
<div class="pw" id="s06-pw">${ctx.plate("terms")}</div>
${ctx.cap("s06c", { big: "13", unit: "PERIODIC TERMS", title: "Sun and Moon", line: "the largest ones, cut down from Meeus" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s06-pw"), { scale: 1.025, transformOrigin: "60% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: W("largest") - 0.1, lbl: 0.8, mainSpread: 0.12, detSpread: 0.3, accSpread: 0.5 });
    k.capBlock("s06c", S);
  },
};
