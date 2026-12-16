// 12 · A board that only shows now. Fig. 8. The whole strip on the left, with the question of what
// can go; on the right the one who asks: a notice board on the quay, three rows, no past. Its tin
// plates come as the voice says what it shows.

import { P, paperCss, strip, ov, motion } from "./_paper.mjs";
import { AT, FILE, shoreCss, words, tins } from "./_shore.mjs";

const bx = AT.x + P.w + 20, y0 = AT.y + 4, y1 = AT.y + FILE.length * P.h - 4, ym = (y0 + y1) / 2 - 90;

export default {
  id: "12",
  css: `${paperCss("#s12")}${shoreCss("#s12")}`,
  html(ctx) {
    return `${ctx.fig(8, "WHO IS ASKING?")}
<div class="pw">${ctx.plate("shore")}
${ov(`${words("s12")}${tins("s12")}
${strip({ id: "s12-st", x: AT.x, y: AT.y, panels: FILE })}
<path class="q" id="s12-br" pathLength="100" d="M${bx} ${y0}C${bx + 22} ${y0} ${bx + 14} ${ym - 60} ${bx + 14} ${ym - 24}C${bx + 14} ${ym - 8} ${bx + 20} ${ym} ${bx + 34} ${ym}C${bx + 20} ${ym} ${bx + 14} ${ym + 8} ${bx + 14} ${ym + 24}C${bx + 14} ${y1 - 120} ${bx + 22} ${y1} ${bx} ${y1}"/>
<text class="qt" id="s12-q1" x="${bx + 50}" y="${ym + 13}">what can go?</text>
<path class="q" id="s12-ar" pathLength="100" d="M${bx + 176} ${ym + 36}C${bx + 176} ${ym + 104} ${bx + 230} ${ym + 120} ${bx + 342} ${ym + 120}m-20 -13l20 13l-20 13"/>`)}</div>`;
  },
  motion: motion(function ($, w) {
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.rise([$("#s12-st-m")], S + 0.05, { y: 34, dur: 0.7 });
    k.drawPlate($(".plate-svg"), S, 2.4, { mainSpread: 0.45, detSpread: 0.4 });
    k.fade([$("#s12-bt"), $("#s12-bl0"), $("#s12-bl1"), $("#s12-bl2")], S + 1.1, 0.5);
    k.draw([$("#s12-br")], w("something") - 0.05, 0.9, 0);
    k.rise([$("#s12-q1")], w("What") - 0.1, { y: 10, dur: 0.45 });
    k.draw([$("#s12-ar")], w("who's") - 0.1, 0.7, 0);
    // the plates drop onto their hooks and swing a little
    [["only", 0], ["lighthouse", 1], ["now", 2]].forEach(([word, i]) => {
      const t = w(word) - 0.12, e = $("#s12-tin" + i);
      tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, t);
      tl.fromTo(e, { y: -34, rotation: i % 2 ? 4 : -4, transformOrigin: "50% 0%" }, { y: 0, rotation: 0, duration: 0.8, ease: "elastic.out(1, 0.55)" }, t);
    });
  }),
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("only") - 0.02, vol: 0.2 },
      { name: "tick", at: ctx.word("lighthouse") - 0.02, vol: 0.2 },
      { name: "seal", at: ctx.word("now") - 0.02, vol: 0.2 },
    ];
  },
};
