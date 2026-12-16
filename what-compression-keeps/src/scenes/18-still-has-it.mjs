// 18 · The zip still has it. Fig. 11 goes on. The folded pack stands where the stub lay, and unfolds
// into the empty place above it: every line is there, and so is the one that was asked for. The
// terminal prints it, and the counter of lost letters goes back to nothing.

import { P, DRAWN, paperCss, strip, ghost, ov, motion } from "./_paper.mjs";
import { AT, FILE } from "./_shore.mjs";
import { CARD, SLOT, proofCss, cmd, says, card } from "./_proof.mjs";

const R = AT.x + P.w, cost = DRAWN.cost.lamp[613], usual = DRAWN.cost.lamp[612];

export default {
  id: "18",
  css: `${paperCss("#s18")}${proofCss("#s18")}
#s18 .ov text.tl.o.k { fill: var(--link); font-weight: 700; }
#s18 .ov text.num { font-family: var(--display); font-weight: var(--display-w); font-size: 168px; fill: var(--link); }
#s18 .ov text.un { font-family: var(--serif); font-style: italic; font-weight: var(--serif-w); font-size: 46px; fill: var(--ink2); }
`,
  html(ctx) {
    return `${ctx.fig(11, "WAS THE LAMP DARK AT 02:13? THE ZIP ANSWERS")}
<div class="pw">${ov(`
${ghost({ id: "s18-g", x: AT.x, y: AT.y, n: 5 })}
${strip({ id: "s18-st", x: AT.x, y: AT.y, panels: FILE })}
${card("s18-k", 286)}
${cmd("s18-c2", 0, "grep '02:13 lamp' small.log")}
${cmd("s18-c3", 2, "unzip -p night.zip | grep '02:13 lamp'", true)}
${says("s18-o", 3, "02:13 lamp dark")}
<path class="ld" id="s18-ld" pathLength="100" d="M${R + 12} ${SLOT.y + 34}C${R + 120} ${SLOT.y + 34} ${CARD.x - 150} ${CARD.y + 408} ${CARD.x + 6} ${CARD.y + 408}"/>
<text class="num" id="s18-n" x="${CARD.tx - 6}" y="${CARD.y + 458}">${cost.toFixed(1)}</text>
<text class="un" id="s18-u" x="${CARD.tx + 318}" y="${CARD.y + 400}">bits, where an ordinary</text><text class="un" id="s18-u2" x="${CARD.tx + 318}" y="${CARD.y + 454}">lamp line takes ${usual.toFixed(1)}</text>`)}</div>`;
  },
  motion: motion(function ($, w) {
    const at = (x, n) => w(x, n) - S;
    k.fade([$(".fig")], S + 0.05, 0.3);
    const g = $("#s18-st"), line = $("#s18-st-p3l0"), hit = $("#s18-o-h"), on = at("it") - 0.1;
    $("#s18-o-t").classList.add("k");
    // open from the bottom, where the pack stands, with a little give at the end
    clock((t) => {
      lay(g, 1 - back(t, 0.5, 1.45, 0.7), "bottom");
      line.classList.toggle("on", t > on);
      hit.style.opacity = ramp(t, on, on + 0.2).toFixed(3);
    });
    k.counter(S, "LETTERS LOST", 43289, 0);
    k.counter(S + 0.55, "LETTERS LOST", 0, 0.9);
    k.typeOn($("#s18-c3-t"), S + 0.08, 1.0);
    k.fade([$("#s18-o-t")], w("it") - 0.15, 0.12);
    k.draw([$("#s18-ld")], w("very") - 0.1, 0.6, 0);
    k.rise([$("#s18-n")], w("line") - 0.05, { y: 20, dur: 0.45 });
    k.rise([$("#s18-u"), $("#s18-u2")], w("that") - 0.05, { y: 10, dur: 0.4, stagger: 0.08 });
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.6, vol: 0.36 },
      { name: "keys", at: ctx.seg.start + 0.1, vol: 0.16 },
      { name: "bell", at: ctx.word("it"), vol: 0.14 },
    ];
  },
};
