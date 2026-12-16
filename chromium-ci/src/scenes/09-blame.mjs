// 09 · Is the fix to blame? Three tests failed; one of them is followed. Three small trunks in a row,
// the same test each time, and between them one thing changes: the lime layer is in, in, out. All
// three lamps say no.

import { act } from "./_act.mjs";
import { AT, fixSheet, lamp, mini, MINI, miniPlace, trunk, trunkCss, WAIT } from "./_trunk.mjs";

const W = 232, H = (W * MINI.h) / MINI.w, X = [1062, 1321, 1580], Y = 352, LY = 282;
const FAIL = [{ x: 164, t: "Android" }, { x: 320, t: "ChromeOS" }, { x: 476, t: "ChromeOS" }], FY = 758;
const COL = [["with the fix", "THE FIRST RUN"], ["with the fix", "10 MINUTES LATER"], ["without it", "6 MINUTES LATER"]];
export default {
  id: "09",
  css: `${trunkCss("#s09")}
#s09 .cap { width: ${W}px; text-align: center; font-size: 37px; top: ${Y + H + 22}px; }
#s09 .tm { width: ${W}px; text-align: center; font-size: 18.5px; top: ${Y + H + 72}px; letter-spacing: .6px; }
#s09 .fl { width: 150px; text-align: center; font-size: 31px; top: ${FY + 56}px; }
#s09 .ar { stroke: var(--ink); stroke-width: 2.4; }
#s09 #s09-q { left: 690px; top: 712px; font-size: 88px; }
#s09 #s09-no { left: 1124px; top: 712px; font-size: 88px; color: var(--link); }
#s09 #s09-own { left: 692px; top: 812px; font-size: 26px; font-weight: 700; color: var(--ink); letter-spacing: 0; }
#s09 #s09-ownt { left: 692px; top: 852px; }
`,
  html(ctx) {
    const my = Y + H / 2;
    return `${ctx.fig(8, "ONE TEST, THREE TIMES")}
${trunk(ctx, "s09", { tag: "MAIN", n: 30, rings: ["tests"] })}
${X.map((x, i) => `${miniPlace(`s09-w${i}`, { x, y: Y, w: W, ly: LY, lr: 38 })}${lamp(`s09-l${i}`, { x: x + W / 2, y: LY, r: 40 })}${mini(`s09-m${i}`, { x, y: Y, w: W })}<div class="say cap" id="s09-c${i}" style="left:${x}px">${COL[i][0]}</div><div class="lab tm" id="s09-t${i}" style="left:${x}px">${COL[i][1]}</div>`).join("")}
<svg class="wire"><path pathLength="100" id="s09-from" d="M${FAIL[0].x} ${FY - 46}V690H1040Q1050 690 1050 680V${LY + 10}Q1050 ${LY} 1060 ${LY}H${X[0] + W / 2 - 52}"/><path pathLength="100" class="ar" id="s09-a1" d="M${X[0] + W + 4} ${my}h17m-7 -7l7 7l-7 7"/><path pathLength="100" class="ar" id="s09-a2" d="M${X[1] + W + 4} ${my}h17m-7 -7l7 7l-7 7"/></svg>
${FAIL.map((f, i) => `${lamp(`s09-f${i}`, { x: f.x, y: FY, r: 37 })}<div class="say fl" id="s09-n${i}" style="left:${f.x - 75}px">${f.t}</div>`).join("")}
<div class="word" id="s09-q">Was it the fix?</div><div class="word" id="s09-no">No.</div>
<div class="lab" id="s09-own">ignored as they also fail without patch</div><div class="lab" id="s09-ownt">THE JOB'S OWN WORDS. A PATCH IS A CHANGE.</div>
${fixSheet("s09-fix", { x: WAIT.x, y: WAIT.tests })}`;
  },
  motion: act(({ S, T, k, w, tw, hold, show, gone, rise, hop, line, fig, $, $$, G }) => {
    fig();
    const lampIn = (id, at) => { tw(id, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1 }, at, 0.4, "back.out(1.8)", { transformOrigin: "50% 50%" }); hold(id + "-y", { opacity: 0 }); };
    const fail = (id, at) => { tw(id + "-n", { opacity: 0 }, { opacity: 1 }, at, 0.1, "none"); tw(id, { rotation: 0 }, { rotation: -9 }, at, 0.07, "power2.out", { transformOrigin: "50% 50%" }); tw(id, { rotation: -9 }, { rotation: 0 }, at + 0.07, 0.5, "elastic.out(1, 0.4)", { transformOrigin: "50% 50%" }); };
    tw("#s09-fix", { y: G.up }, { y: 0 }, S + 0.05, 0.6, "power3.inOut");
    tw("#s09-rg-tests", { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1 }, w("tests") - 0.15, 0.35, "power2.out", { transformOrigin: "50% 50%" });
    for (let i = 0; i < 3; i++) tw("#s09-w" + i, { opacity: 0 }, { opacity: 0.34 }, S + 0.5 + i * 0.15, 0.5, "none");
    // three failures
    for (let i = 0; i < 3; i++) {
      const at = w("three") - 0.1 + i * 0.17;
      lampIn("#s09-f" + i, at - 0.1);
      fail("#s09-f" + i, at + 0.25);
      show("#s09-n" + i, at + 0.25, 0.3);
    }
    tw("#s09-q", { opacity: 0, y: 26 }, { opacity: 1, y: 0 }, w("Was") - 0.1, 0.55, "power3.out");
    hop("#s09-fix", w("fix") - 0.05, 1.1);
    // one of them is followed: first with the fix ...
    const trunkIn = (i, at) => { tw("#s09-w" + i, { opacity: 0.34 }, { opacity: 0 }, at + 0.05, 0.3, "none"); tw("#s09-m" + i, { opacity: 0, y: 26 }, { opacity: 1, y: 0 }, at, 0.5, "power3.out"); lampIn("#s09-l" + i, at + 0.12); rise("#s09-c" + i, at + 0.2, 12, 0.45); };
    const o = w("One") - 0.05;
    tw("#s09-f1", { opacity: 1 }, { opacity: 0.3 }, o, 0.4, "none");
    tw("#s09-f2", { opacity: 1 }, { opacity: 0.3 }, o, 0.4, "none");
    tw("#s09-n1", { opacity: 1 }, { opacity: 0.3 }, o, 0.4, "none");
    tw("#s09-n2", { opacity: 1 }, { opacity: 0.3 }, o, 0.4, "none");
    line("#s09-from", o, 0.7);
    trunkIn(0, o + 0.15);
    fail("#s09-l0", o + 0.62);
    show("#s09-t0", o + 0.62, 0.3);
    // ... then again with the fix ...
    const r = w("ran") + 0.12;
    line("#s09-a1", r, 0.3);
    trunkIn(1, r + 0.1);
    fail("#s09-l1", w("failed", 1) + 0.05);
    show("#s09-t1", w("failed", 1) + 0.1, 0.3);
    // ... and then without it
    const m = w("machine") - 0.1;
    line("#s09-a2", m, 0.3);
    tw("#s09-m2", { opacity: 0, y: 26 }, { opacity: 1, y: 0 }, m + 0.1, 0.5, "power3.out");
    lampIn("#s09-l2", m + 0.22);
    tw("#s09-w2", { opacity: 0.34 }, { opacity: 0 }, m + 0.15, 0.3, "none");
    tw("#s09-m2-f", { x: 0, y: 0, opacity: 1 }, { x: 0, y: -62, opacity: 1 }, w("fix", 1) - 0.1, 0.45, "power2.inOut");
    tw("#s09-m2-f", { x: 0, y: -62, opacity: 1 }, { x: 60, y: -124, opacity: 0 }, w("out") + 0.02, 0.45, "power2.in");
    rise("#s09-c2", w("out") + 0.1, 12, 0.45);
    tw("#s09-m2", { scale: 1 }, { scale: 1.05 }, w("rebuilt") - 0.05, 0.2, "power2.out", { transformOrigin: "50% 100%" });
    tw("#s09-m2", { scale: 1.05 }, { scale: 1 }, w("rebuilt") + 0.2, 0.5, "elastic.out(1, 0.5)", { transformOrigin: "50% 100%" });
    fail("#s09-l2", w("failed", 2) + 0.02);
    show("#s09-t2", w("failed", 2) + 0.1, 0.3);
    // so it was not the fix
    const b = w("wasn't") - 0.1;
    tw("#s09-no", { opacity: 0, x: -20 }, { opacity: 1, x: 0 }, b, 0.45, "power3.out");
    rise("#s09-own", b + 0.2, 12);
    show("#s09-ownt", b + 0.3, 0.35);
  }, { up: WAIT.jobs - WAIT.tests }),
  sfx(ctx) {
    return [
      ...[0, 1, 2].map((i) => ({ name: "tick", at: ctx.word("three") + 0.15 + i * 0.17, vol: 0.2 })),
      { name: "tick", at: ctx.word("One") + 0.57, vol: 0.24 },
      { name: "tick", at: ctx.word("failed", 1) + 0.05, vol: 0.24 },
      { name: "page", at: ctx.word("out"), vol: 0.24 },
      { name: "keys", at: ctx.word("rebuilt"), vol: 0.14 },
      { name: "tick", at: ctx.word("failed", 2) + 0.02, vol: 0.3 },
    ];
  },
};
