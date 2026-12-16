// 17 · The line that is gone. Fig. 11. The torn stub where it was left, and above it only the dashed
// place of everything that came before. The three lines answer for now; asked for 02:13 they have
// nothing to say, and the terminal prints nothing, as it did in the lab.

import { P, minute, paperCss, stub, ghost, ov, motion } from "./_paper.mjs";
import { AT, EDGE, LAST } from "./_shore.mjs";
import { CARD, SLOT, row, proofCss, cmd, says, card } from "./_proof.mjs";

const R = AT.x + P.w;

export default {
  id: "17",
  css: `${paperCss("#s17")}${proofCss("#s17")}
#s17 .slot { stroke: var(--link); stroke-width: 3; stroke-dasharray: 9 8; fill: color-mix(in oklab, var(--link) 10%, transparent); }
#s17 .ov text.sl { font-size: 25px; font-weight: 700; fill: var(--link); }
#s17 .ov text.lost { font-family: var(--serif); font-style: italic; font-weight: var(--serif-w); font-size: 40px; fill: var(--ink2); }
#s17 .cur { fill: var(--link); stroke: none; }
`,
  html(ctx) {
    return `${ctx.fig(11, "WAS THE LAMP DARK AT 02:13? THE THREE LINES ANSWER")}
<div class="pw">${ov(`
${ghost({ id: "s17-g", x: AT.x, y: AT.y, n: 5 })}
<text class="lost" id="s17-l1" x="${AT.x + P.w / 2}" y="${AT.y + 128}" text-anchor="middle">2,877 lines,</text><text class="lost" id="s17-l2" x="${AT.x + P.w / 2}" y="${AT.y + 176}" text-anchor="middle">torn off</text>
<g id="s17-sl"><rect class="slot" x="${SLOT.x}" y="${SLOT.y}" width="${SLOT.w}" height="${SLOT.h + 6}" rx="4"/><text class="sl" x="${SLOT.x + SLOT.w / 2}" y="${SLOT.y + 28}" text-anchor="middle">02:13</text></g>
<path class="ld" id="s17-ld" pathLength="100" d="M${R + 12} ${SLOT.y + 19}H${R + 62}"/><text class="an" id="s17-q" x="${R + 76}" y="${SLOT.y + 33}">gone</text>
${stub({ id: "s17-c", x: AT.x, y: LAST, lines: minute("07:59"), edge: EDGE })}
<path class="ld" id="s17-nd" pathLength="100" d="M${R + 12} ${LAST + 20}H${R + 62}"/><text class="an" id="s17-n" x="${R + 76}" y="${LAST + 33}">true, now</text>
${card("s17-k", 468)}
${cmd("s17-c1", 0, "cat small.log")}${["07:59 lamp lit", "07:59 wind 14", "07:59 door shut"].map((t, i) => says(`s17-o${i}`, i + 1, t)).join("")}
${cmd("s17-c2", 4.4, "grep '02:13 lamp' small.log", true)}
<rect class="cur" id="s17-cu" x="${CARD.tx}" y="${row(5.4) - 30}" width="18" height="38"/>
<text class="an" id="s17-no" x="${CARD.tx + 44}" y="${row(5.4) + 3}">nothing: no such line</text>`)}</div>`;
  },
  motion: motion(function ($, w) {
    const at = (x, n) => w(x, n) - S;
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.rise([$("#s17-c-m")], S, { y: 22, dur: 0.5 });
    k.fade([$("#s17-g"), $("#s17-l1"), $("#s17-l2")], S + 0.2, 0.5);
    k.rise([$("#s17-k")], S + 0.05, { y: 18, dur: 0.5 });
    k.fade([$("#s17-c1"), $("#s17-o0"), $("#s17-o1"), $("#s17-o2")], S + 0.35, 0.35);
    // right about now
    const line = $("#s17-c-p0l0"), h = [0, 1, 2].map((i) => $("#s17-o" + i + "-h")), a = at("lamp") - 0.1, b = at("now") + 1.0;
    k.draw([$("#s17-nd")], w("lit") - 0.1, 0.4, 0);
    k.rise([$("#s17-n")], w("now") - 0.35, { y: 8, dur: 0.4 });
    // no word about then
    const ty = at("line") - 0.1, cu = $("#s17-cu"), done = at("gone") - 0.2;
    k.fade([$("#s17-c2")], S + ty - 0.1, 0.15);
    k.typeOn($("#s17-c2-t"), S + ty, done - ty - 0.15);
    clock((t) => {
      line.classList.toggle("on", t > a);
      h.forEach((e, i) => (e.style.opacity = (i ? 0 : ramp(t, a, a + 0.2) * (1 - ramp(t, b, b + 0.4))).toFixed(3)));
      cu.style.opacity = t < done ? 0 : (t * 1.6) % 1 < 0.6 ? 1 : 0.15;
    });
    k.pop([$("#s17-sl")], w("thirteen") - 0.1, { from: 0.9, dur: 0.4 });
    k.draw([$("#s17-ld")], w("gone") - 0.15, 0.35, 0);
    k.rise([$("#s17-q")], w("gone") - 0.05, { y: 8, dur: 0.4 });
    k.rise([$("#s17-no")], w("nothing") - 0.1, { y: 8, dur: 0.4 });
  }),
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("lit"), vol: 0.14 },
      { name: "keys", at: ctx.word("from"), vol: 0.2 },
      { name: "lock", at: ctx.word("gone"), vol: 0.2 },
    ];
  },
};
