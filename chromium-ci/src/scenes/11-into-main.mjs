// 11 · Into main. The two blank lines of frame 05 are back, and the second lamp comes on. The lime
// sheet crosses the three shelves and becomes a layer of the code. Beside it the afternoon as it
// was, from the proposal to main.

import { act } from "./_act.mjs";
import { AT, fixSheet, form, pileTop, trunk, trunkCss, WAIT } from "./_trunk.mjs";

const ROWS = [["0:00", "proposed"], ["0:10", "the jobs start"], ["1:17", "every job has passed"], ["3:17", "the second yes"], ["3:20", "in main"]];
const Y = (i) => 252 + i * 86, X = 1092;
export default {
  id: "11",
  css: `${trunkCss("#s11")}
#s11 .tm { position: absolute; left: ${X + 34}px; font: var(--display-w) 66px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s11 .tx { left: ${X + 184}px; font-size: 41px; }
#s11 .spine { stroke: var(--ink); stroke-width: 2.4; }
#s11 .dot { position: absolute; left: ${X - 10}px; width: 20px; height: 20px; border-radius: 50%; box-sizing: border-box; border: 3px solid var(--ink); background: var(--bg); }
#s11 .dot.on { border-color: var(--link); background: var(--link); }
#s11 .hot { color: var(--link); }
#s11 #s11-day { left: ${X + 36}px; top: 653px; }
`,
  html(ctx) {
    return `${ctx.fig(10, "INTO MAIN")}
${trunk(ctx, "s11", { tag: "MAIN", n: 31, fix: 30, rings: ["list", "jobs", "tests"] })}
<svg class="wire"><path pathLength="100" class="spine" id="s11-sp" d="M${X} ${Y(0)}V${Y(4)}"/></svg>
${ROWS.map(([a, b], i) => `<i class="dot${i > 2 ? " on" : ""}" id="s11-d${i}" style="top:${Y(i) - 10}px"></i><div class="tm${i > 2 ? " hot" : ""}" id="s11-t${i}" style="top:${Y(i) - 35}px">${a}</div><div class="say tx${i > 2 ? " hot" : ""}" id="s11-x${i}" style="top:${Y(i) - 24}px">${b}</div>`).join("")}
<div class="lab" id="s11-day">HOURS AND MINUTES SINCE THE PROPOSAL</div>
${form("s11", ["on the list", "yes"])}
${fixSheet("s11-fix", { x: WAIT.x, y: WAIT.tests })}`;
  },
  motion: act(({ S, T, k, w, tw, hold, show, gone, rise, hop, line, fig, $, $$, G }) => {
    fig();
    hold("#s11-l0-n", { opacity: 0 });
    hold("#s11-l1-n", { opacity: 0 });
    tw("#s11-a0", { opacity: 0, y: 14 }, { opacity: 1, y: 0 }, S + 0.05, 0.45, "power3.out");
    tw("#s11-a1", { opacity: 0, y: 14 }, { opacity: 1, y: 0 }, S + 0.15, 0.45, "power3.out");
    hold("#s11-fx", { opacity: 0 });
    // the afternoon so far
    line("#s11-sp", S + 0.15, 1.5);
    for (let i = 0; i < 3; i++) { const at = S + 0.2 + i * 0.2; show(["#s11-d" + i, "#s11-t" + i, "#s11-x" + i].map((q) => $(q)), at, 0.3); }
    show("#s11-day", S + 0.8, 0.4);
    // the second yes
    const y = w("yes") - 0.03;
    tw("#s11-l1-y", { opacity: 0 }, { opacity: 1 }, y, 0.14, "none");
    hop("#s11-l1", y, 1.28);
    tw("#s11-said1", { opacity: 0, x: -14 }, { opacity: 1, x: 0 }, y + 0.05, 0.35);
    show(["#s11-d3", "#s11-t3", "#s11-x3"].map((q) => $(q)), y + 0.05, 0.3);
    ["list", "jobs", "tests"].forEach((r, i) => { tw("#s11-rg-" + r, { opacity: 0 }, { opacity: 1 }, w("person") + i * 0.12, 0.2, "none"); tw("#s11-rg-" + r, { opacity: 1 }, { opacity: 0 }, w("main") + 0.5, 0.5, "none"); });
    // past the rules, into the code
    const g = w("Three") - 0.05, m = w("in") - 0.02;
    gone("#s11-fix span", g - 0.1, 0.2);
    tw("#s11-fix", { x: 0, y: 0, scaleX: 1, scaleY: 1 }, { x: -60, y: -160, scaleX: 1, scaleY: 1 }, g, 0.5, "power2.in");
    tw("#s11-fix", { x: -60, y: -160 }, { x: G.tx, y: -190 }, g + 0.5, m - g - 0.62, "power1.inOut");
    tw("#s11-fix", { x: G.tx, y: -190, scaleX: 1, scaleY: 1 }, { x: G.tx, y: G.ty, scaleX: 3.36, scaleY: 0.1 }, m - 0.12, 0.34, "power2.in");
    gone("#s11-fix", m + 0.18, 0.06);
    tw("#s11-fx", { opacity: 0 }, { opacity: 1 }, m + 0.16, 0.06, "none");
    tw("#s11-pile", { y: 0 }, { y: 3 }, m + 0.2, 0.08, "power2.out");
    tw("#s11-pile", { y: 3 }, { y: 0 }, m + 0.28, 0.4, "elastic.out(1, 0.5)");
    show(["#s11-d4", "#s11-t4", "#s11-x4"].map((q) => $(q)), m + 0.2, 0.25);
    k.counter(m + 0.2, "HOURS SINCE THE PROPOSAL", 3, 0.6);
  }, { tx: AT.x + 192 - (WAIT.x + WAIT.w / 2), ty: AT.y + pileTop(31, true) + 7 - (WAIT.tests + WAIT.h / 2) }),
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("yes"), vol: 0.4 },
      { name: "page", at: ctx.word("Three") + 0.2, vol: 0.2 },
      { name: "seal", at: ctx.word("in") + 0.16, vol: 0.34 },
    ];
  },
};
