// 15 · The last heading above it. In TOML a heading reaches down to the next one, or to the end of the
// file, and the empty line between them changes nothing. The last heading was the cafe's.

import { stage, stageCss, staged, pencil, DAY, line, col, row, ringPath } from "./_stage.mjs";
import { airCss, plane, shutter, snow, GROUND, WHEELS, CAFE } from "./_airfield.mjs";

export default {
  id: "15",
  css: `${stageCss("#s15")}${airCss("#s15")}
#s15 .reach { position: absolute; left: ${col(0) - 11}px; top: ${row(4)}px; width: 290px; height: ${40 * 4}px; box-sizing: border-box; border-left: 5px solid var(--link); background: color-mix(in oklab, var(--link) 17%, transparent); transform-origin: 50% 0; border-radius: 0 6px 6px 0; }`,
  html(ctx) {
    const no = ["DK", "NO", "SE"], digits = "12345678901234567", cx = CAFE.x + CAFE.w / 2;
    return `${ctx.fig(10, "HOW FAR A HEADING REACHES")}
<div id="s15-st">${stage(ctx, "s15", { states: ["snow"], plain: true, pages: [[no, digits, "~cafe closed|cafe closed"]], board: [...DAY("NO").slice(0, 3), line("CAFE", "CLOSED")] })}</div>
<div class="reach" id="s15-reach"></div>
<div class="small" id="s15-sm" style="left:822px;top:592px">A HEADING REACHES TO THE NEXT ONE, OR TO THE END OF THE FILE</div>
<div class="pw">${ctx.plate("airfield")}</div>${shutter("s15")}
${[0, 1].map((i) => plane("s15-jet" + i, 996, GROUND - WHEELS)).join("")}${snow("s15")}
<svg class="ov"><path id="s15-l" pathLength="100" d="${ringPath({ x: col(0), y: row(7), w: 13 * 18, h: 40 }, 8, -1)}"/><path id="s15-h" pathLength="100" d="${ringPath({ x: col(0), y: row(4), w: 6 * 18, h: 40 }, 8, -1)}"/>
<path id="s15-to" pathLength="100" d="M330 586V628Q330 646 348 646H${cx - 18}Q${cx} 646 ${cx} 664V676M${cx - 9} 667L${cx} 677L${cx + 9} 667"/></svg>${pencil("s15")}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, w } = G;
    G.fig();
    G.snow(S, T);
    tl.fromTo(own("shut"), { y: -80 }, { y: -80, duration: 0.01 }, S);
    G.fly("jet0", S - 2.4); // the one that was rolling as the last picture ended
    // in TOML, a line belongs to the last heading above it
    G.draw("l", w("line") - 0.06, 0.45);
    G.in("sm", w("belongs") - 0.1);
    G.draw("h", w("heading") - 0.08, 0.4);
    tl.fromTo(own("reach"), { scaleY: 0 }, { scaleY: 1, duration: 0.7, ease: "power2.inOut" }, w("above") - 0.1);
    // and that was the cafe
    G.draw("to", w("that") - 0.02, 0.75);
    // so the cafe is closed
    const t = w("closed");
    tl.fromTo(own("shut"), { y: -80 }, { y: 0, duration: 0.42, ease: "bounce.out", immediateRender: false }, t - 0.2);
    G.flap(3, "CAFE  CLOSED", t - 0.3, { all: true, min: 3, span: 3, hot: true });
    G.fade("p0-f", t - 0.1, 0, 1, 0.1);
    tl.fromTo(own("p0-fb"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, t - 0.05);
    G.fly("jet1", t + 0.35);
  }),
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("heading"), vol: 0.24 },
      { name: "pencil", at: ctx.word("above") - 0.1, vol: 0.16 },
      { name: "seal", at: ctx.word("closed") - 0.08, vol: 0.3 },
    ];
  },
};
