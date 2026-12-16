// 02 · A settings file has two readers. The empty place fills: a headset that listens to the file, and a
// pad it writes on. Under the three places, who they are. The board never sees the file, only the pad.

import { stage, stageCss, staged, pencil, READER, DAY } from "./_stage.mjs";

const WHO = [
  [110, 672, "READER 1", "you", "three countries"],
  [822, 340, "READER 2", "the parser", "two countries and a false"],
  [1204, 606, "THE PROGRAM", "the board", "whatever the notes say"],
];

export default {
  id: "02",
  css: `${stageCss("#s02")}
#s02 .ov .wait { stroke: var(--con); stroke-width: 2.4; }
#s02 .ov .rule { stroke: var(--ink); stroke-width: 2.6; }
#s02 .why { position: absolute; left: ${READER.x}px; width: ${READER.w}px; top: 236px; text-align: center; font: var(--display-w) 300px/1 var(--display); color: var(--link); }
#s02 .k1 { position: absolute; top: 664px; font: 500 21px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--ink2); white-space: nowrap; }
#s02 .k2 { position: absolute; top: 696px; font: var(--display-w) 88px/1 var(--display); letter-spacing: -1px; color: var(--ink); white-space: nowrap; }
#s02 .k3 { position: absolute; top: 800px; font: italic var(--serif-w) 32px/1.1 var(--serif); color: var(--ink2); white-space: nowrap; }`,
  html(ctx) {
    const [x, y, w, h] = [READER.x, 206, READER.w, 366], dash = [];
    for (let a = x + 8; a < x + w - 10; a += 27) dash.push(`M${a} ${y}h14`, `M${a} ${y + h}h14`);
    for (let a = y + 10; a < y + h - 10; a += 27) dash.push(`M${x} ${a}v14`, `M${x + w} ${a}v14`);
    return `<svg class="ov" id="s02-gap"><path class="wait" d="${dash.join("")}" style="stroke-dasharray:none"/></svg><div class="why" id="s02-why">?</div>
${stage(ctx, "s02", { states: ["yaml"], dim: [0, 2, 4, 5], board: DAY("FALSE"), hot: [1], hotGlasses: true, pages: [[["DK", "false", "SE"], "12345678901234567", "cafe opens 7"]] })}
<svg class="ov">${WHO.map(([a, b], i) => `<path class="rule" id="s02-r${i}" pathLength="100" d="M${a} 644H${a + b}"/>`).join("")}</svg>
${WHO.map(([a, , n, who, says], i) => `<div class="k1" id="s02-k${i}" style="left:${a}px" data-layout-allow-overlap>${n}</div><div class="k2" id="s02-w${i}" style="left:${a - 3}px" data-layout-allow-overlap>${who}</div><div class="k3" id="s02-l${i}" style="left:${a}px">${says}</div>`).join("")}
${pencil("s02")}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, w } = G;
    G.draw([own("r0"), own("r1"), own("r2")], S + 0.1, 0.6, 0.4);
    ["k0", "k1", "k2"].forEach((id, i) => G.in(id, S + 0.25 + i * 0.12));
    G.hide("why", w("Because") - 0.1, 0.4);
    G.dim([0, 2, 4, 5], w("settings") - 0.1, 1, 0.34, 0.5);
    k.pulseMeter(w("two") - 0.1, 2.2);
    // you
    k.drawPlate(own("gl"), w("you") - 0.35, 0.9, { mainSpread: 0.5 });
    G.in("w0", w("you") - 0.06, { y: 26 });
    G.in("l0", w("you") + 0.25);
    // and a part of the program called the parser
    G.hide("gap", w("part") - 0.1, 0.4);
    k.drawPlate(own("rd"), w("part") - 0.2, 1.7);
    tl.fromTo([own("pad"), own("rings")], { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, w("program") + 0.1);
    G.show("pencil", w("called"), 0.4);
    G.in("w1", w("parser") - 0.1, { y: 26 });
    G.draw(Array.from(own("rd").querySelectorAll(".K-in path, .K-in rect, .K-in line")), w("parser") + 0.25, 0.6, 0.2);
    // it writes down what it hears
    G.write("c0", w("writes") - 0.05, 0.28);
    G.write("c1", w("down") + 0.0, 0.34);
    G.write("c2", w("hears") - 0.1, 0.22);
    G.write("a", w("hears") + 0.25, 0.36);
    G.write("f", w("hears") + 0.75, 0.3);
    G.rest(w("hears") + 1.1);
    G.in("l1", w("hears") + 0.1);
    // and the board only sees its notes
    G.in("w2", w("board") - 0.1, { y: 26 });
    G.draw(Array.from(own("rd").querySelectorAll(".K-out path, .K-out rect, .K-out line")), w("only") - 0.1, 0.5, 0.2);
    G.in("l2", w("sees"));
    G.flap(1, "FALSE ON TIME", w("sees") + 0.05, { all: true, min: 5, span: 4 });
  }),
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("part") - 0.1, vol: 0.18 },
      { name: "lock", at: ctx.word("parser") + 0.3, vol: 0.14 },
      { name: "pencil", at: ctx.word("writes"), vol: 0.22 },
      { name: "keys", at: ctx.word("sees") + 0.05, vol: 0.22 },
    ];
  },
};
