// 11 · The date comes first. The glass finds the command in the brackets, it drops a level as it did
// in 06, and this time it runs, while the press still says it has not started. Its answer is taken
// off the calendar and pasted over the whole of $( ... ).

import { stage, stageCss, glass, staged } from "./_stage.mjs";
import { smallCss, nameCss, name } from "./_bench.mjs";
import { termCss, termCard } from "./_term.mjs";
import { left, right, TOP, CH, DROP } from "../../assets/plates/src/stage-geo.mjs";

const L = left(12), R = right(24), Y = TOP + DROP;
const spot = (id, a, b) => `<rect id="s11-${id}" class="hot" pathLength="100" x="${left(a) + 1}" y="${TOP - 2}" width="${34 * (b - a + 1) - 2}" height="${CH + 4}" rx="5"/>`;

export default {
  id: "11",
  css: `${stageCss("#s11")}${smallCss("#s11")}${nameCss("#s11")}${termCss("#s11", { font: 30, lh: 54, pad: 18, padX: 28 })}
#s11 .t { left: 134px; top: 486px; width: 392px; }
#s11 .own { left: 134px; top: 662px; }
#s11 .hot { stroke: var(--link); stroke-width: 4; }
#s11 .hole { stroke: var(--con); stroke-width: 1.6; }
#s11 .slit { position: absolute; left: calc(50% - 50px); top: -5px; bottom: -5px; width: 8px; box-sizing: border-box; background: var(--bg); border: solid var(--link); border-width: 0 2.4px; }
#s11 .ans { position: absolute; left: 700px; top: 694px; width: 180px; height: 74px; box-sizing: border-box; background: var(--surface); border: 2.6px solid var(--link); border-radius: 5px; box-shadow: 0 16px 26px -14px rgba(28,27,24,.5); text-align: center; font: 600 40px/68px "JetBrains Mono", monospace; color: var(--link); white-space: pre; }
#s11 .today { left: 956px; top: 700px; }
#s11 .plate-calendar .L-lbl { color: var(--ink); }`,
  html(ctx) {
    return `${ctx.fig(7, "BASH · THE SECOND READING, WORD BY WORD")}
${stage(ctx, "s11", { words: ["cp", "bare", "quoted", "echo", "saved"], labels: { bare: "two words" }, frame: true, soft: [16, 21, 26], patch: [["bare", 3, 7, `my notes.txt<u class="slit"></u>`, 22], ["date", 10, 25, "16 Dec", 38]] })}
<div class="term t" id="s11-t">${termCard("s11", { note: "WHAT RAN", lines: [["o", "++ date '+%d %b'"]] })}</div>
<div class="small own" id="s11-two">THE COMMAND INSIDE GETS TWO<br>READINGS TOO, IN A COPY OF BASH</div>
<svg class="ov">${spot("q0", 9, 9)}${spot("q1", 32, 32)}${spot("b0", 10, 11)}${spot("b1", 25, 25)}
<g id="s11-lift"><path class="hole" pathLength="100" d="M${L - 1} ${TOP + CH + 14}V${Y - 6}M${R + 1} ${TOP + CH + 14}V${Y - 6}"/><path pathLength="100" stroke="var(--ink)" stroke-width="2.4" d="M${L - 16} ${Y + 68}H${R + 16}M${L - 16} ${Y + 76}H${R + 16}"/></g>
<rect id="s11-ns" pathLength="100" stroke="var(--link)" stroke-width="3" x="1396" y="782" width="208" height="36" rx="6"/></svg>
<div class="pw" id="s11-ca">${ctx.plate("calendar")}</div>
<div class="pw" id="s11-pr">${ctx.plate("press")}</div>
<div class="st" id="s11-st">NOT STARTED</div>
${name("s11-n1", 1, "my")}${name("s11-n2", 2, "notes.txt")}
<div class="say today" id="s11-today">today's date</div>
<div class="ans" id="s11-ans" data-layout-allow-overlap>16 Dec</div>
${glass("s11", { n: 2, pairs: [[10.5, "$("]] })}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, w } = G, D = 212;
    G.start(9);
    k.drawPlate(own("ca").querySelector(".plate-svg"), S - 0.1, 2.4, { lbl: 0.9, mainSpread: 0.2, detSpread: 0.25 });
    tl.fromTo(own("t"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.1);
    // the next word is in quotes
    k.draw([own("q0"), own("q1")], w("quotes") - 0.15, 0.5, 0.2);
    // the command in the brackets
    G.go(10.5, w("Bash") - 0.1, 0.5);
    k.draw([own("b0"), own("b1")], w("Bash") + 0.15, 0.45, 0.2);
    const down = w("runs") - 0.1;
    tl.fromTo([own("q0"), own("q1")], { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, down - 0.2);
    tl.fromTo(own("lift"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, down);
    tl.fromTo(own("run-i"), { y: 0 }, { y: D, duration: 0.6, ease: "power3.inOut" }, down);
    G.go(12, down, 0.55, "power3.inOut");
    G.level(0, D, down, 0.6);
    G.read(13, 24, down + 0.66, 0.085);
    // ... runs now
    tl.fromTo(own("l0"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, w("now") - 0.05);
    G.in(own("two"), w("now") + 0.35, { y: 10, dur: 0.45 });
    // before the copy has even started
    k.draw([own("ns")], w("copy") - 0.1, 0.7, 0);
    tl.fromTo(own("st"), { color: "var(--muted)" }, { color: "var(--link)", duration: 0.3, ease: "none" }, w("copy"));
    // its answer, taken off the calendar and pasted in
    const p = w("puts") - 0.05, t = w("there");
    tl.fromTo([own("run-i"), own("lift")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, p);
    G.level(D, 0, p, 0.6);
    G.go(26, p, 0.6, "power3.inOut");
    tl.fromTo(own("ans"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, p + 0.05);
    tl.fromTo(own("ans"), { x: 0, y: 0 }, { x: -17, y: -32, duration: 0.35, ease: "power2.out" }, p + 0.05);
    tl.fromTo(own("ans"), { x: -17, y: -32 }, { x: -17, y: -415, duration: 0.6, ease: "power3.inOut", immediateRender: false }, t - 0.6);
    tl.fromTo(own("ans"), { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "none", immediateRender: false }, t + 0.06);
    tl.fromTo(own("patch-date"), { clipPath: "inset(-8px 34% -20px 34%)", opacity: 0 }, { clipPath: "inset(-8px 34% -20px 34%)", opacity: 1, duration: 0.04, ease: "none" }, t + 0.02);
    tl.fromTo(own("patch-date"), { clipPath: "inset(-8px 34% -20px 34%)" }, { clipPath: "inset(-8px -1% -20px -1%)", duration: 0.4, ease: "power3.out", immediateRender: false }, t + 0.06);
    tl.fromTo([own("b0"), own("b1")], { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, t);
    G.in(own("today"), w("today's") - 0.3, { y: 10, dur: 0.45 });
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("runs") - 0.05, vol: 0.2 },
      { name: "keys", at: ctx.word("command"), vol: 0.12 },
      { name: "tick", at: ctx.word("now"), vol: 0.22 },
      { name: "seal", at: ctx.word("there") + 0.02, vol: 0.2 },
    ];
  },
};
