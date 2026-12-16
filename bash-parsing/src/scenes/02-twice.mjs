// 02 · It reads your line twice. The line is set in type on its ledge, where it stays to the end of
// the film, and the glass that reads it comes out on its rail. Two passes, both from left to right,
// the first with a 1 on the carriage and the second with a 2; under them the two things it looks for.

import { stage, stageCss, glass, staged } from "./_stage.mjs";
import { smallCss } from "./_bench.mjs";

export default {
  id: "02",
  css: `${stageCss("#s02")}${smallCss("#s02")}
#s02 .d { position: absolute; left: 134px; font: var(--display-w) 78px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s02 .d.b { color: var(--link); font-size: 104px; left: 131px; }
#s02 .i { position: absolute; left: 136px; font: italic var(--serif-w) 40px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s02 .row { position: absolute; left: 800px; width: 986px; height: 160px; border-top: 2px solid var(--line); }
#s02 .row .no { position: absolute; left: 0; top: 34px; width: 92px; height: 92px; box-sizing: border-box; border: 4px solid var(--link); border-radius: 50%; text-align: center; font: 600 46px/82px "JetBrains Mono", monospace; color: var(--link); background: var(--surface); }
#s02 .row .h { position: absolute; left: 132px; top: 26px; font: var(--display-w) 66px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s02 .row .g { position: absolute; left: 134px; top: 100px; font: italic var(--serif-w) 38px/1 var(--serif); color: var(--ink2); white-space: nowrap; }`,
  html(ctx) {
    const row = (n, y, h, g) => `<div class="row" id="s02-r${n}" style="top:${y}px"><div class="no" id="s02-n${n}">${n}</div><div class="h" id="s02-h${n}">${h}</div><div class="g" id="s02-g${n}">${g}</div></div>`;
    return `${stage(ctx, "s02", {})}
<div class="d" id="s02-sh" style="top:452px">the shell</div>
<div class="i" id="s02-re" style="top:544px">reads what you type</div>
<div class="i" id="s02-is" style="top:640px" data-layout-allow-overlap>this one is</div>
<div class="d b" id="s02-ba" style="top:676px" data-layout-allow-overlap>bash</div>
<div class="small" id="s02-zsh" style="left:134px;top:806px">IN ZSH, WHICH NEW MACS OPEN WITH, THIS LINE WORKS</div>
${row(1, 452, "its shape", "where words end, and how they join")}${row(2, 634, "its words", "filled in, just before they are used")}
${glass("s02", { n: 1 })}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, w } = G;
    G.start(0, { hidden: true });
    const bench = own("bench").querySelector(".plate-svg");
    k.drawPlate(bench, S - 0.1, 2.6, { lbl: 0.6, mainSpread: 0.15, detSpread: 0.2 });
    // the line is set, piece by piece
    tl.fromTo(G.$$(".strip .c"), { opacity: 0, y: -34 }, { opacity: 1, y: 0, duration: 0.28, ease: "power3.in", stagger: 0.036 }, S + 0.1);
    // two places wait for what it looks for
    tl.fromTo([own("r1"), own("r2")], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.12 }, S + 0.3);
    G.in(own("sh"), w("shell") - 0.1, { y: 16, dur: 0.5 });
    G.in(own("re"), w("reads") - 0.1, { y: 12, dur: 0.5 });
    G.show(w("reads") - 0.25, 0.35);
    G.in(own("is"), w("This") - 0.05, { y: 12, dur: 0.45 });
    G.in(own("ba"), w("bash") - 0.12, { y: 18, dur: 0.5 });
    G.in(own("zsh"), w("bash") + 0.35, { y: 10, dur: 0.45 });
    // twice, both times from left to right
    G.go(46, w("reads", 1) - 0.12, 0.95, "power1.inOut");
    G.in(own("h1"), w("reads", 1), { y: 14, dur: 0.45 });
    G.again(0, w("twice") - 0.12, 2);
    G.go(46, w("twice") + 0.42, 0.95, "power1.inOut");
    G.in(own("h2"), w("twice") + 0.35, { y: 14, dur: 0.45 });
    G.in(own("g1"), w("looking") - 0.1, { y: 10, dur: 0.45 });
    G.in(own("g2"), w("something") - 0.1, { y: 10, dur: 0.45 });
  }),
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.2, vol: 0.16 },
      { name: "keys", at: ctx.seg.start + 1.0, vol: 0.14 },
      { name: "page", at: ctx.word("reads", 1) - 0.05, vol: 0.18 },
      { name: "page", at: ctx.word("twice") + 0.4, vol: 0.18 },
    ];
  },
};
