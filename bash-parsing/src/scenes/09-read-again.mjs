// 09 · Now each word is read again. cp, drawn as a copying press, is handed a dollar sign and cannot
// use it: the card is its real answer. So before the press starts, the glass comes back to the left
// end with a 2 on it, and the places it will have to fill light up in the line.

import { stage, stageCss, glass, staged } from "./_stage.mjs";
import { smallCss, nameCss } from "./_bench.mjs";
import { termCss, termCard } from "./_term.mjs";
import { left } from "../../assets/plates/src/stage-geo.mjs";

const place = (id, a, b) => `<rect id="s09-${id}" class="pl" pathLength="100" x="${left(a) - 1}" y="281" width="${34 * (b - a + 1) + 2}" height="70" rx="5"/>`;

export default {
  id: "09",
  css: `${stageCss("#s09")}${smallCss("#s09")}${nameCss("#s09")}${termCss("#s09", { font: 31, lh: 54 })}
#s09 .t { left: 134px; top: 486px; width: 880px; }
#s09 .pl { stroke: var(--link); stroke-width: 4; }
#s09 .why { left: 134px; top: 766px; }`,
  html(ctx) {
    return `${ctx.fig(5, "BASH · THE SECOND READING, WORD BY WORD")}
${stage(ctx, "s09", { words: ["cp", "bare", "quoted", "echo", "saved"], frame: true, soft: [16, 21, 26] })}
<svg class="ov">${place("pc", 0, 1)}${place("p1", 3, 7)}${place("p2", 10, 25)}${place("p3", 27, 31)}</svg>
<div class="term t" id="s09-t">${termCard("s09", { note: "LOCAL RUN", lines: [["c", "cp '$file' copy.txt"], ["o", "cp: $file: No such file or directory", "$file"]] })}</div>
<div class="small why" id="s09-why">WHY IT WAITS UNTIL NOW: A COMMAND<br>BEFORE IT CAN STILL CHANGE THE VALUE</div>
<div class="pw" id="s09-pr">${ctx.plate("press")}</div>
<div class="st" id="s09-st">NOT STARTED</div>
${glass("s09", { n: 2 })}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, w } = G;
    G.fig();
    G.start(0, { hidden: true });
    const pr = own("pr").querySelector(".plate-svg");
    pr.querySelector(".K-r3").style.display = "none";
    k.drawPlate(pr, S, 3.2, { lbl: 0.7, mainSpread: 0.2, detSpread: 0.3 });
    tl.fromTo(pr.querySelector(".K-bar"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.8);
    k.draw([own("pc")], w("cp") - 0.05, 0.45, 0);
    tl.fromTo(own("pc"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w("has") + 0.2);
    // handed a dollar sign: its real answer
    tl.fromTo(own("t"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.15);
    k.typeOn(own("cmd0"), w("program"), 0.9);
    tl.fromTo(own("l1"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, w("no") - 0.05);
    k.strike([own("u1-0")], w("dollar") - 0.1, 0.45);
    // so, just before it starts
    G.in(own("st"), w("before") - 0.1, { y: 8, dur: 0.4 });
    G.in(own("why"), w("just") - 0.1, { y: 10, dur: 0.45 });
    G.show(w("bash") + 0.1, 0.4);
    G.go(1, w("each"), 0.6);
    k.draw([own("p1")], w("fill") - 0.2, 0.45, 0);
    k.draw([own("p2")], w("fill") + 0.05, 0.5, 0);
    k.draw([own("p3")], w("fill") + 0.3, 0.45, 0);
  }),
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("program") + 0.05, vol: 0.2 },
      { name: "page", at: ctx.word("bash") + 0.05, vol: 0.18 },
      { name: "pencil", at: ctx.word("fill") - 0.2, vol: 0.14 },
    ];
  },
};
