// 19 · Ask the parser what it heard. The first file again, and what became of it: NO on the left, FALSE
// on the right. This time the question goes the other way, from the parser's pad back to the file.

import { stage, stageCss, staged, pencil, DAY, BOARD, where, ringPath } from "./_stage.mjs";
import { airCss, plane } from "./_airfield.mjs";
import { closeCss, closeHtml } from "./_close.mjs";

const GO = [["Denmark", 1090], ["Norway", 1372], ["Sweden", 1654]], SKY = 700; // as in 01

export default {
  id: "19",
  css: `${stageCss("#s19")}${airCss("#s19")}${closeCss("#s19")}
#s19 .to { position: absolute; top: 762px; width: 260px; text-align: center; font: italic var(--serif-w) 40px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s19 .to.no2 { color: var(--link); opacity: 0; }
#s19 .ask { position: absolute; left: 0; right: 0; top: 602px; text-align: center; font: var(--display-w) 74px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s19 .ask em { font-style: normal; color: var(--link); }
#s19 .ask span { display: inline-block; }
#s19 .ov .hotb { stroke: var(--flaphot); }`,
  html(ctx) {
    const no = where("yaml", "NO");
    return `${stage(ctx, "s19", { states: ["yaml"], pages: [[["DK", "false", "SE"], "12345678901234567", "cafe opens 7"]], board: DAY("FALSE"), hot: [1], hotGlasses: true })}
<div id="s19-af"><div class="pw">${ctx.plate("airfield")}</div>${GO.map(([name, x], i) => `${plane("s19-jet" + i, x, SKY, -12, 1, false)}<div class="to" id="s19-to${i}" style="left:${x - 130}px">${name}</div>`).join("")}<div class="to no2" id="s19-fa" style="left:${GO[1][1] - 130}px" data-layout-allow-overlap>false</div></div>
<svg class="ov"><path id="s19-no" pathLength="100" d="${ringPath(no, 4, 0)}"/>
<path class="hotb" id="s19-fl" pathLength="100" d="${ringPath({ x: BOARD.c0, y: BOARD.rows[1], w: BOARD.pitch * 5 - 2, h: BOARD.ch }, 5, 3)}"/>
<ellipse id="s19-he" pathLength="100" cx="992" cy="398" rx="60" ry="27"/>
<path id="s19-hp" pathLength="100" d="M941 413C914 429 860 428 824 411C780 390 744 337 682 319C652 311 622 311 592 312M606 302L591 312L606 323"/></svg>
<div class="ask">${["Ask", "the", "parser", "what it", "<em>heard.</em>"].map((t, i) => `<span id="s19-q${i}">${t}</span>`).join(" ")}</div>
${closeHtml("s19")}${pencil("s19")}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, w } = G;
    // the airport of the first picture: its planes hang where they hung, and drift on
    [0, 1, 2].forEach((i) => tl.fromTo(own("jet" + i), { x: 0, y: 0 }, { x: 16, y: -9, duration: w("trust") - S, ease: "none" }, S));
    // you wrote NO, and the board said false
    G.draw("no", w("NO") - 0.05, 0.4);
    G.draw("fl", w("false") - 0.08, 0.45);
    // because a settings file has two readers
    k.pulseMeter(w("two") - 0.1, 2.4);
    G.show("gl2", w("two"), 0.4);
    // and they don't always hear the same thing
    G.draw("he", w("hear") - 0.05, 0.5);
    G.hide("to1", w("they") - 0.1, 0.2);
    G.in("fa", w("they") + 0.05, { y: 14, dur: 0.35 });
    G.hide("af", w("file", 1) + 0.02, 0.45);
    G.hide("gl2", w("So") - 0.1, 0.4);
    G.hide("fl", w("So") - 0.1, 0.3);
    // so before you trust the file, ask the parser what it heard
    G.draw("hp", w("ask") - 0.1, 0.9);
    ["ask", "the", "parser", "what", "heard"].forEach((x, i) => tl.fromTo(own("q" + i), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, w(x, x === "the" ? 3 : 0) - 0.06));
    // the closing row
    const end = seg.voStart + seg.vo.duration;
    k.rise(own("more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise(own("url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise(own("credit"), end + 0.8, { y: 12, dur: 0.8 });
  }),
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("NO"), vol: 0.24 },
      { name: "tick", at: ctx.word("false"), vol: 0.24 },
      { name: "pencil", at: ctx.word("ask") - 0.05, vol: 0.18 },
      { name: "bell", at: ctx.word("heard"), vol: 0.26 },
    ];
  },
};
