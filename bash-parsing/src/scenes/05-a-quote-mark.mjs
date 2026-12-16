// 05 · A quote mark changes the rule. The glass meets the quote mark and the switch is thrown. The
// word it opens has no end yet, so its bracket stays open. What the new rule means is shown on the
// line the viewer typed first, whose closing quote is in sight: one word, with a space in it.

import { stage, stageCss, glass, staged } from "./_stage.mjs";
import { switchBox, switchCss, smallCss, tilesCss, tiles, SWITCH } from "./_bench.mjs";

const Y = 574, C = 46, X = 134; // the first line, in larger type
const TEXT = 'file="my notes.txt"';
const x = (i) => X + i * C;

export default {
  id: "05",
  css: `${stageCss("#s05")}${switchCss("#s05")}${smallCss("#s05")}${tilesCss("#s05")}
#s05 .h1 { left: ${X}px; top: ${Y - 46}px; }
#s05 .one { left: ${(x(5) + x(19)) / 2}px; top: ${Y + 112}px; transform: translateX(-50%); }
#s05 .ring { stroke: var(--link); stroke-width: 4; }`,
  html(ctx) {
    return `${ctx.fig(2, "BASH · THE FIRST READING, FOR THE SHAPE")}
${stage(ctx, "s05", { words: ["cp", "bare"], labels: { cp: "a word", bare: "a word" } })}
<svg class="ov"><path id="s05-open" class="br" pathLength="100" d="M471 372V383H688"/><path id="s05-dots" class="br" pathLength="100" d="M697 383H703M712 383H717M726 383H730"/></svg>
<div class="lab h1" id="s05-h">THE LINE TYPED BEFORE IT</div>
${tiles("s05-ex", TEXT, { x: X, y: Y, cell: C, h: 78, font: 52 })}
<svg class="ov"><rect class="qring" id="s05-q0" pathLength="100" stroke="var(--link)" stroke-width="4" x="${x(5) + 2}" y="${Y + 1}" width="${C - 4}" height="76" rx="5"/><rect class="qring" id="s05-q1" pathLength="100" stroke="var(--link)" stroke-width="4" x="${x(18) + 2}" y="${Y + 1}" width="${C - 4}" height="76" rx="5"/><path id="s05-span" pathLength="100" stroke="var(--link)" stroke-width="2.6" d="M${x(5) + 6} ${Y + 90}V${Y + 102}H${x(19) - 6}V${Y + 90}"/></svg>
<div class="say one" id="s05-one">one word, with a space in it</div>
<div class="sw" id="s05-sw" style="${switchBox(SWITCH.x, SWITCH.y)}">${ctx.plate("switch")}</div>
${glass("s05", { n: 1 })}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, w } = G;
    G.start(8);
    const sw = own("sw").querySelector(".plate-svg"), K = (x) => sw.querySelector(".K-" + x);
    tl.fromTo(K("lever"), { rotation: -36, svgOrigin: "800 852" }, { rotation: 36, duration: 0.45, ease: "back.out(1.5)" }, w("changes") - 0.12);
    tl.fromTo(K("ends"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, w("changes") - 0.05);
    tl.fromTo(K("char"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, w("changes") + 0.15);
    G.in(own("h"), S + 0.05, { y: 8, dur: 0.4 });
    tl.fromTo(own("ex"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.1);
    G.go(9, w("quote") - 0.3, 0.45);
    k.draw([own("open")], w("mark") + 0.1, 0.7, 0, "power2.out");
    tl.fromTo(own("dots"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("mark") + 0.7);
    // from here ... to the closing quote
    k.draw([own("q0")], w("From") + 0.02, 0.45, 0);
    k.draw([own("span")], w("to") - 0.1, 0.9, 0, "power1.inOut");
    k.draw([own("q1")], w("closing") - 0.05, 0.45, 0);
    tl.fromTo(own("ex-t8"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, w("space") - 0.02);
    G.in(own("one"), w("just") - 0.3, { y: 10, dur: 0.45 });
  }),
  sfx(ctx) {
    return [
      { name: "lock", at: ctx.word("changes") + 0.02, vol: 0.2 },
      { name: "pencil", at: ctx.word("From"), vol: 0.14 },
      { name: "tick", at: ctx.word("space"), vol: 0.16 },
    ];
  },
};
