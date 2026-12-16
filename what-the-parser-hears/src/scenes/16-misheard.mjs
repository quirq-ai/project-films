// 16 · The reader who misheard. Six slips say the same, and all six are right by TOML's rules. The
// counter that went up in 13 goes down to nothing, and the glasses light up: it was you.

import { stage, stageCss, staged, pencil, DAY, line, col, row, ringPath } from "./_stage.mjs";
import { heard, heardCss, sixCss, sixSlips, pageAt } from "./_desk.mjs";

export default {
  id: "16",
  css: `${stageCss("#s16")}${heardCss("#s16")}${sixCss("#s16")}
#s16 .reach { position: absolute; left: ${col(0) - 11}px; top: ${row(4)}px; width: 290px; height: ${40 * 4}px; box-sizing: border-box; border-left: 5px solid var(--link); background: color-mix(in oklab, var(--link) 17%, transparent); border-radius: 0 6px 6px 0; }
#s16 .you { position: absolute; left: 566px; top: 376px; width: 170px; text-align: center; font: var(--display-w) 64px/1 var(--display); color: var(--link); }
#s16 .mend { position: absolute; left: ${col(0)}px; top: ${row(3)}px; white-space: pre; font: 600 30px/40px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--link); }
#s16 .heard .l { color: var(--ink); }`,
  html(ctx) {
    const no = ["DK", "NO", "SE"], digits = "12345678901234567", x = col(13) + 12;
    return `${ctx.fig(11, "SIX PARSERS, ONE ANSWER")}
${stage(ctx, "s16", { states: ["snow"], plain: true, pages: [[no, digits, "cafe closed"]], board: [...DAY("NO").slice(0, 3), line("CAFE", "CLOSED")], hot: [3], hotGlasses: true })}
<div class="reach" id="s16-reach"></div>
<div class="mend" id="s16-mend">closed = true</div><div class="you" id="s16-you" data-layout-allow-overlap>you</div>
<div class="small" id="s16-sm" style="left:110px;top:592px">MOVED ABOVE [cafe], IT CLOSES THE AIRPORT</div>
${heard("s16", "6", 6)}${sixSlips("s16", "closed")}
<svg class="ov">${[0, 1, 2, 3, 4, 5].map((i) => { const a = pageAt(i), u = a.x + a.w - 38, v = a.y + 18; return `<path id="s16-ok${i}" pathLength="100" d="M${u} ${v + 10}L${u + 9} ${v + 19}L${u + 25} ${v - 2}" style="stroke-width:4.5"/>`; }).join("")}
<path id="s16-mv" pathLength="100" d="M${x} ${row(7) + 20}H${x + 46}Q${x + 62} ${row(7) + 20} ${x + 62} ${row(7) + 4}V${row(3) + 36}Q${x + 62} ${row(3) + 20} ${x + 46} ${row(3) + 20}H${x + 4}M${x + 14} ${row(3) + 10}L${x + 4} ${row(3) + 20}L${x + 14} ${row(3) + 30}"/></svg>${pencil("s16")}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, $$, w } = G;
    G.fig();
    // every parser agrees
    G.show("heard", S + 0.05, 0.35);
    tl.fromTo($$(".six"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", stagger: 0.07 }, S + 0.1);
    // and every parser is right
    [0, 1, 2, 3, 4, 5].forEach((i) => G.draw("ok" + i, w("right") - 0.25 + i * 0.07, 0.3));
    // this time, the reader who misheard is you
    G.show("gl2", w("reader") - 0.05, 0.4);
    k.pulseMeter(w("reader") - 0.1, 2.4);
    G.count("n", w("who") - 0.02, w("is", 1) - w("who") + 0.05, 6, 0);
    tl.fromTo(own("you"), { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(1.7)" }, w("you") - 0.08);
    // the mend, small: the same line, above the heading
    const t = w("you") + 0.75;
    G.in("sm", t);
    G.hide("reach", t - 0.1, 0.4);
    G.dim([7], t, 0.34, 1, 0.4);
    G.draw("mv", t + 0.1, 0.6);
    G.in("mend", t + 0.4, { y: 12, dur: 0.4 });
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.15, vol: 0.18 },
      { name: "tick", at: ctx.word("right"), vol: 0.24 },
      { name: "keys", at: ctx.word("who"), vol: 0.2 },
      { name: "bell", at: ctx.word("you"), vol: 0.24 },
    ];
  },
};
