// 01 · Why does the board say false? A line of a settings file on the left, a departures board on the
// right. Nothing stands between them yet: an empty place, and on "why" a question mark in it.

import { stage, stageCss, staged, BLANK, READER, BOARD, where, under, ringPath } from "./_stage.mjs";
import { airCss, plane } from "./_airfield.mjs";

const GO = [["Denmark", "DK", 1090], ["Norway", "NO", 1372], ["Sweden", "SE", 1654]]; // x: where each plane hangs
const SKY = 700;

export default {
  id: "01",
  css: `${stageCss("#s01")}${airCss("#s01")}
#s01 .to { position: absolute; top: 762px; width: 260px; text-align: center; font: italic var(--serif-w) 40px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s01 .to i { position: absolute; inset: 0; color: var(--link); opacity: 0; }
#s01 .ov .wait { stroke: var(--con); stroke-width: 2.4; } #s01 .ov .hotb { stroke: var(--flaphot); }
#s01 .why { position: absolute; left: ${READER.x}px; width: ${READER.w}px; top: 236px; text-align: center; font: var(--display-w) 300px/1 var(--display); color: var(--link); }`,
  html(ctx) {
    const [x, y, w, h] = [READER.x, 206, READER.w, 366], dash = [];
    // the empty place between them, in dashes
    for (let a = x + 8; a < x + w - 10; a += 27) dash.push(`M${a} ${y}h14`, `M${a} ${y + h}h14`);
    for (let a = y + 10; a < y + h - 10; a += 27) dash.push(`M${x} ${a}v14`, `M${x + w} ${a}v14`);
    return `${stage(ctx, "s01", { states: ["yaml"], reader: false, glasses: false, dim: [0, 2, 4, 5], board: [BLANK, BLANK, BLANK, BLANK] })}
<div class="small" id="s01-sm" style="left:110px;top:592px">A MADE-UP AIRPORT, A REAL PARSER: PYYAML 6.0.3</div>
<div class="pw" id="s01-af">${ctx.plate("airfield")}</div>
${GO.map(([name, , px], i) => `${plane("s01-jet" + i, px, SKY, -12, 1, false)}<div class="to" id="s01-to${i}" style="left:${px - 130}px">${name}${i === 1 ? `<i id="s01-hot">${name}</i>` : ""}</div>`).join("")}
<div class="why" id="s01-why">?</div>
<svg class="ov"><path class="wait" id="s01-gap" pathLength="100" d="${dash.join("")}"/>
<path id="s01-ln" pathLength="100" d="M${where("yaml", "flies_to").x - 2} ${where("yaml", "flies_to").y + 41}H${where("yaml", "SE").x + 56}"/>
${GO.map(([, c], i) => `<path id="s01-u${i}" pathLength="100" d="${under(where("yaml", c), 1)}"/>`).join("")}
<path id="s01-no" pathLength="100" d="${ringPath(where("yaml", "NO"), 4, 0)}"/>
<path id="s01-a1" pathLength="100" d="M790 389H813M804 380L813 389L804 398"/><path id="s01-a2" pathLength="100" d="M1171 389H1194M1185 380L1194 389L1185 398"/>
<path class="hotb" id="s01-fl" pathLength="100" d="${ringPath({ x: BOARD.c0, y: BOARD.rows[1], w: BOARD.pitch * 5 - 2, h: BOARD.ch }, 5, 3)}"/></svg>`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, w } = G;
    tl.fromTo([own("file"), own("toks")], { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, S + 0.02);
    k.drawPlate(own("bd"), S, 0.8);
    tl.fromTo(own("flaps"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, S + 0.1);
    // the flaps rattle from the first moment, and FALSE can be read before the second is out
    ["DK    ON TIME", "FALSE ON TIME", "SE    ON TIME", "CAFE  OPENS AT 7"].forEach((s, r) => G.flap(r, s, S + 0.12 + r * 0.07, { all: true, min: 8, span: 8, hot: r === 1, seed: r }));
    k.drawPlate(own("af"), S + 0.25, 2.2);
    G.draw("gap", S + 0.3, 0.8);
    G.in("sm", S + 1.1);
    // this line tells a small airport where its planes go
    G.draw("ln", w("line") - 0.05, 0.5);
    G.hide("ln", w("go") - 0.1);
    ["Denmark", "Norway", "Sweden"].forEach((name, i) => {
      const p = own("jet" + i), at = w(name) + 0.1;
      tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, at - 0.85);
      tl.fromTo(p, { x: -150, y: 46 }, { x: 0, y: 0, duration: 0.85, ease: "power2.out" }, at - 0.85);
      // and then it hangs there, climbing a little all the time
      tl.fromTo(p, { x: 0, y: 0 }, { x: 16, y: -9, duration: S + T - at, ease: "none", immediateRender: false }, at);
      G.draw("u" + i, w(name) - 0.05, 0.3);
      G.in("to" + i, w(name) - 0.05, { y: 12, dur: 0.4 });
      G.hide("u" + i, w("wrote") - 0.1);
    });
    // you wrote NO, for Norway
    G.draw("no", w("NO") - 0.05, 0.45);
    G.show("hot", w("Norway", 1) - 0.05, 0.3);
    // so why does the board say false?
    G.draw("a1", w("So") + 0.1, 0.25);
    tl.fromTo(own("why"), { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.6)" }, w("why") - 0.05);
    G.draw("a2", w("board") - 0.1, 0.25);
    G.draw("fl", w("false") - 0.08, 0.5);
  }),
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.15, vol: 0.3 },
      { name: "keys", at: ctx.seg.start + 0.75, vol: 0.2 },
      { name: "whoosh", at: ctx.word("Denmark") - 0.7, vol: 0.16 },
      { name: "tick", at: ctx.word("NO"), vol: 0.26 },
      { name: "bell", at: ctx.word("false"), vol: 0.2 },
    ];
  },
};
