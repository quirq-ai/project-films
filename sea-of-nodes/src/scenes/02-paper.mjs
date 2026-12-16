// 02 · The odd idea. The first page of the 1995 paper, and beside it the program as a numbered
// list. "Isn't a list": the numbers and the rules go. "Only the steps": the words drift apart.
// "What each one needs": thin lines run between them.

import { SHEET, act, layer, thread, worldCss } from "./_world.mjs";

// the five steps: where each stands in the list, and where it drifts to [middle, half width]
const ROW = (i) => [1010, 300 + i * 106];
const STEPS = [["mul", "multiply", [1232, 528], 98], ["test", "test", [946, 424], 44], ["add", "add", [1488, 548], 42], ["ret", "return", [1690, 690], 72], ["ret0", "return 0", [980, 742], 92]];
const at = Object.fromEntries(STEPS.map(([k, , c, hw]) => [k, [...c, hw]]));
at.x = [1086, 318, 15]; at.y = [1376, 318, 15];
/** A thin line between two words: from the edge of one word's box to the edge of the other's. */
const edge = ([cx, cy, hw], [tx, ty], hh = 24) => { const dx = tx - cx, dy = ty - cy, s = Math.min(hw / (Math.abs(dx) || 1e-6), hh / (Math.abs(dy) || 1e-6)); return [cx + dx * s, cy + dy * s, 3]; };
const line = (id, a, b, bow) => thread(`s02-${id}`, edge(at[a], at[b]), edge(at[b], at[a]), bow);

export default {
  id: "02",
  css: `${worldCss("#s02")}
#s02 .pt { position: absolute; left: ${SHEET.x + 44}px; top: ${SHEET.y + 44}px; width: 470px; font: var(--display-w) 50px/1.06 var(--display); color: var(--ink); }
#s02 .pa { position: absolute; left: ${SHEET.x + 44}px; top: ${SHEET.y + 222}px; font: italic var(--serif-w) 28px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s02 .pd { position: absolute; left: ${SHEET.x + 44}px; top: ${SHEET.y + 264}px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--ink2); white-space: nowrap; }
#s02 .pd b { position: relative; font-weight: 600; color: var(--ink); }
#s02 .pd u { position: absolute; left: -2px; right: -2px; bottom: -8px; height: 3px; background: var(--ink); transform-origin: 0 50%; }
#s02 .ttl { position: absolute; left: 900px; top: 206px; font: italic var(--serif-w) 40px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s02 .no { position: absolute; left: 900px; width: 60px; font: var(--display-w) 66px/1 var(--display); color: var(--ink); }
#s02 .ru { position: absolute; left: 900px; width: 560px; height: 2px; background: var(--line); transform-origin: 0 50%; }
#s02 .wd { position: absolute; width: 0; height: 0; }
#s02 .wd span { position: absolute; left: 0; top: 0; font: var(--display-w) 66px/1 var(--display); color: var(--ink); white-space: nowrap; transform: translate(-50%, -50%); }
#s02 .wd.mul span { color: var(--link); }
#s02 .wd.gv span { font-size: 54px; }`,
  html(ctx) {
    return `${ctx.fig(2, "C. CLICK AND M. PALECZNY, IR'95, SAN FRANCISCO")}
<div class="stage">${ctx.plate("sheet")}</div>
<div class="pt" id="s02-pt">A Simple Graph-Based Intermediate Representation</div>
<div class="pa" id="s02-pa">Cliff Click, Michael Paleczny</div>
<div class="pd" id="s02-pd">SAN FRANCISCO, JANUARY <b>1995<u id="s02-yr"></u></b></div>
<div class="ttl" id="s02-t1">a list of steps</div>
<div class="ttl" id="s02-t2">only the steps, and what each one needs</div>
${layer(line("t1", "add", "mul", 0) + line("t2", "mul", "x", 0) + line("t3", "mul", "y", 0) + line("t4", "test", "x", 0) + line("t5", "ret", "add", 0))}
${STEPS.map(([k, word, c], i) => `<div class="no" id="s02-n${i + 1}" style="top:${ROW(i)[1] - 33}px">${i + 1}</div><div class="ru" id="s02-r${i + 1}" style="top:${ROW(i)[1] + 48}px"></div><div class="wd ${k}" id="s02-${k}" style="left:${c[0]}px;top:${c[1]}px"><span>${word}</span></div>`).join("")}
<div class="wd gv" id="s02-x" style="left:${at.x[0]}px;top:${at.x[1]}px"><span>x</span></div><div class="wd gv" id="s02-y" style="left:${at.y[0]}px;top:${at.y[1]}px"><span>y</span></div>`;
  },
  motion: act((tl, S, T, k, seg, el, h) => {
    const { $, $$, w } = h;
    // where the words stand in the list: left edge at x 990
    const steps = [["mul", 1232, 528, 98], ["test", 946, 424, 44], ["add", 1488, 548, 42], ["ret", 1690, 690, 72], ["ret0", 980, 742, 92]];
    k.drawPlate($(".plate-sheet"), S - 0.25, T, { mainSpread: 0.05, detSpread: 0.07 });
    k.rise([$("#s02-pt"), $("#s02-pa"), $("#s02-pd")], S + 0.15, { y: 12, dur: 0.45, stagger: 0.14 });
    tl.fromTo($("#s02-yr"), { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: "power3.inOut" }, w("1995") + 0.1);
    // the list
    k.rise($("#s02-t1"), S + 0.25, { y: 10, dur: 0.4 });
    const go = w("only") - 0.15;
    steps.forEach(([id, cx, cy, hw], i) => {
      const b = $("#s02-" + id), from = [990 + hw - cx, 300 + i * 106 - cy], t = S + 0.35 + i * 0.11;
      k.fade(b, t, 0.35);
      tl.fromTo(b, { x: from[0], y: from[1] }, { x: 0, y: 0, duration: 1.05, ease: "power2.inOut" }, go + i * 0.05);
      k.fade($("#s02-n" + (i + 1)), t, 0.3);
      tl.fromTo($("#s02-r" + (i + 1)), { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "power2.out" }, t);
      // it isn't one
      h.to([$("#s02-n" + (i + 1))], w("isn't") + i * 0.1, 1, 0, 0.3);
      h.to([$("#s02-r" + (i + 1))], w("list") + i * 0.07, 1, 0, 0.3);
    });
    h.to([$("#s02-t1")], w("list") + 0.1, 1, 0, 0.3);
    k.rise($("#s02-t2"), w("steps", 1) - 0.35, { y: 10, dur: 0.45 });
    // what each one needs
    k.fade([$("#s02-x"), $("#s02-y")], w("what") - 0.15, 0.35);
    ["t1", "t2", "t3", "t4", "t5"].forEach((id, i) => h.thread("#s02-" + id, w("what") + i * 0.16, 0.5));
  }),
  sfx: (ctx) => [{ name: "page", at: ctx.word("only") - 0.1, vol: 0.2 }, { name: "pencil", at: ctx.word("what"), vol: 0.18 }],
};
