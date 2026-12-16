// 13 · Keep the newest line of each. The same picture. The three rows reach for the three lines they
// need, the last ones; the strip is torn above them and the rest falls away, and here, for the first
// time, the counter of lost letters moves. Then the thing gets its name.

import { P, paperCss, strip, stub, ov, motion } from "./_paper.mjs";
import { AT, FILE, EDGE, LAST, shoreCss, words, tins } from "./_shore.mjs";
import { BOARD } from "../../assets/plates/src/tower-geo.mjs";

const R = AT.x + P.w, ly = (i) => LAST + i * P.line + P.line / 2, lx = BOARD.x - 8;

export default {
  id: "13",
  css: `${paperCss("#s13")}${shoreCss("#s13")}
#s13 .keep { stroke: var(--link); stroke-width: 3.4; stroke-dasharray: 100 110; }
#s13 .dot { fill: var(--link); stroke: none; }
#s13 .ov text.big { font-family: var(--display); font-weight: var(--display-w); font-size: 132px; letter-spacing: -0.5px; }
#s13 .ov text.db { font-size: 24px; font-weight: 600; letter-spacing: 3px; }
#s13 .ov text.sm { font-size: 19px; font-weight: 500; letter-spacing: 1.2px; fill: var(--muted); }
`,
  html(ctx) {
    return `${ctx.fig(8, "WHO IS ASKING?")}
<div class="pw">${ctx.plate("shore")}
${ov(`${words("s13")}${tins("s13")}
${[0, 1, 2].map((i) => `<path class="q" id="s13-l${i}" pathLength="100" d="M${lx} ${BOARD.rows[i] + 2}C${lx - 170} ${BOARD.rows[i] + 2} ${R + 190} ${ly(i)} ${R + 10} ${ly(i)}"/>`).join("")}
<g class="paper" id="s13-both">${stub({ id: "s13-c", x: AT.x, y: LAST, lines: FILE[5], edge: EDGE })}
${strip({ id: "s13-b", x: AT.x, y: AT.y, panels: FILE.slice(0, 5), torn: EDGE })}</g>
<path class="keep" id="s13-k" pathLength="100" d="M${AT.x - 12} ${LAST + 10}V${LAST + P.h + 12}H${R + 12}V${LAST + 10}"/>
<text class="big" id="s13-w" data-layout-allow-overlap x="${AT.x - 4}" y="296">compaction</text>
<text class="qt" id="s13-w2" x="${AT.x}" y="358">keep the newest, drop the rest</text>
<text class="db" id="s13-db" x="${AT.x}" y="436">KAFKA · ROCKSDB · CASSANDRA</text>
<text class="sm" id="s13-s1" x="${AT.x}" y="476">KAFKA PROMISES AT LEAST THE</text>
<text class="sm" id="s13-s2" x="${AT.x}" y="504">NEWEST. IT MAY KEEP MORE.</text>`)}</div>`;
  },
  motion: motion(function ($, w) {
    const at = (x, n) => w(x, n) - S;
    ["#s13-l0", "#s13-l1", "#s13-l2"].forEach((id, i) => k.draw([$(id)], w("newest") - 0.1 + i * 0.28, 0.9, 0));
    const lines = [0, 1, 2].map((i) => $("#s13-c-p0l" + i)), lit = at("newest") + 0.5;
    k.draw([$("#s13-k")], w("keep") - 0.1, 0.6, 0);
    const tear = at("drop") - 0.08, b = $("#s13-b-m"), rags = el.querySelectorAll(".rag, .rim");
    clock((t) => {
      $("#s13-both").classList.toggle("paper", t < tear); // one shadow until it is torn
      lines.forEach((e, i) => e.classList.toggle("on", t > lit + i * 0.28));
      rags.forEach((e) => (e.style.opacity = ramp(t, tear, tear + 0.12).toFixed(3)));
      const r = ramp(t, tear, tear + 0.4), g = Math.max(0, t - tear - 0.34), y = 1000 * g * g - 70 * g;
      b.setAttribute("transform", "translate(" + (14 * r + 70 * g).toFixed(1) + " " + (-12 * r + Math.max(-20, y)).toFixed(1) + ") rotate(" + (2.6 * r + 15 * g).toFixed(2) + " 330 540)");
      b.style.opacity = (1 - ramp(g, 0.42, 0.8)).toFixed(3);
    });
    // before the tear nothing is lost, after it nearly everything is
    k.counter(S, "LETTERS LOST", 0, 0);
    k.counter(w("drop") + 0.05, "LETTERS LOST", 43289, 0.9);
    k.rise([$("#s13-w")], w("compaction") - 0.15, { y: 26, dur: 0.5 });
    k.rise([$("#s13-w2")], w("compaction") + 0.2, { y: 12, dur: 0.45 });
    k.rise([$("#s13-db")], w("many") - 0.1, { y: 10, dur: 0.4 });
    k.rise([$("#s13-s1"), $("#s13-s2")], w("many") + 0.1, { y: 8, dur: 0.4, stagger: 0.05 });
  }),
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("newest") - 0.1, vol: 0.14 },
      { name: "page", at: ctx.word("drop") - 0.1, vol: 0.42 },
      { name: "whoosh", at: ctx.word("drop") + 0.2, vol: 0.18 },
      { name: "seal", at: ctx.word("compaction"), vol: 0.22 },
    ];
  },
};
