// 07 · Being careful isn't enough. First what helps: each agent looks at the sign before it saves,
// and the tally of 05 changes mark by mark into the careful run. Then what no care can mend: the
// papers are shared too. login.js comes up from the table as the lab left it, half written, and
// the same tests fail for all five.

import { CARELESS, CAREFUL, COMMITS, CX, JOBS, ONE, SHOP, count, css, floor, grid, lit, motion, note, num, over, says, stage, stroke, tags, tally } from "./_room.mjs";

const A = tally(CARELESS, COMMITS), B = tally(CAREFUL, COMMITS), F = tally(CAREFUL, "each job's tests");
const own = (t, a, b) => count(Object.fromEntries(JOBS.map((j) => [j, t[j].slice(a, b)])), "o+");
// how many stand on their own branch while the careful marks take the place of the others
const RUN = Array.from({ length: 101 }, (_, n) => own(B, 0, n) + own(A, n, 100));
const FAILED = count(F, "x");
const CODE = ['const users = { ada: "tea" };', "export const login = (name, password) => {", "  if (!(name in users)) return false;", ""];
const Y0 = 436, LH = 45;

export default {
  id: "07",
  css: `${css("#s07")}${lit("#s07", [SHOP, ...Object.values(ONE)])}${says("#s07", "help")}
#s07-big { position: absolute; left: 112px; top: ${Y0}px; width: 1272px; height: 206px; box-sizing: border-box; border: 2.5px solid var(--ink); border-radius: 4px; background: var(--surface); }
#s07-big .ln { position: absolute; left: 0; white-space: pre; font: 400 32px/${LH}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); }
#s07-big .ln i { display: inline-block; width: 46px; margin-right: 26px; text-align: right; font-style: normal; font-size: 22px; color: var(--muted); }
#s07-big .ln span { display: inline-block; white-space: pre; }
#s07-caret { position: absolute; left: 72px; width: 18px; height: 36px; background: var(--link); }
#s07-err { position: absolute; left: 108px; white-space: pre; font: 600 28px/${LH}px "JetBrains Mono", monospace; color: var(--link); }
#s07-name { position: absolute; right: 26px; top: 14px; font: 600 28px/38px "JetBrains Mono", monospace; color: var(--ink); }
#s07-half { position: absolute; right: 26px; top: 52px; font: italic var(--serif-w) 38px/46px var(--serif); color: var(--link); }
#s07 .test { position: absolute; top: 676px; width: 220px; height: 190px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 5px; background: var(--surface); text-align: center; }
#s07 .test p { position: absolute; left: 0; right: 0; top: 14px; margin: 0; font: 500 20px/28px "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s07 .test em { position: absolute; left: 0; right: 0; top: 131px; font: var(--display-w) 42px/46px var(--display); color: var(--link); }
#s07 .ov .cross { stroke: var(--link); stroke-width: 8; }`,
  html(ctx) {
    return `${ctx.fig(4, "LOCAL RUN · 100 ROUNDS, EACH AGENT CHECKS THE SIGN")}
${stage(ctx, "s07", "agents", "one-desk", "cabinet")}${floor("s07")}${tags("s07")}
${over([stroke("M1049,401H1233V466H1049Z", "s07-ring1"), stroke("M289,385H462V474H289Z", "s07-ring2")])}
<div id="s07-tally" class="st">${grid("s07-a", A)}${grid("s07-b", B)}${num("s07-n", own(A, 0, 100), [`OF <span id="s07-of1">${count(A, "xo+")}</span> ON`, "ITS OWN BRANCH"], "ok sm")}</div>
<div id="s07-big"><div id="s07-name">login.js</div><div id="s07-half">half written</div>${CODE.map((c, i) => `<div class="ln" style="top:${8 + i * LH}px"><i>${i + 1}</i><span id="s07-c${i}">${ctx.esc(c)}</span></div>`).join("")}<div id="s07-caret" style="top:${8 + 3 * LH + 5}px"></div><div id="s07-err" style="top:${8 + 3 * LH}px">SyntaxError: Unexpected end of input</div></div>
${JOBS.map((j, i) => `<div class="test" id="s07-x-${j}" style="left:${CX[i] - 110}px"><p>$ node test.js</p><em id="s07-e-${j}">failed</em></div>`).join("")}
${over(JOBS.map((j, i) => stroke(`M${CX[i] - 28},736l56,56M${CX[i] + 28},736l-56,56`, `s07-k-${j}`, "cross")))}
${num("s07-m", FAILED, ["OF 500 TEST", "RUNS FAILED"])}
${note("s07-note", ["EVEN WITH CARE.", "188 ON A HALF-WRITTEN FILE,", "THE REST ON TWO JOBS THAT CLASH."])}`;
  },
  motion: motion((tl, S, T, k, seg, el, H, D) => {
    const { $, $$, w } = H, J = D.JOBS, eyes = $$("#s07-agents .eyes");
    // look at the sign first, and turn it back if you must
    H.line("#s07-ring1", w("check") - 0.1, 0.5);
    eyes.forEach((e, i) => H.look(e, w("check") + i * 0.07, [0, 0], [i < 4 ? 6 : -6, 4]));
    H.turn("#s07-one-desk .K-board", ["help", "login"].map((n) => `#s07-one-desk text[data-name=${n}]`), [S, w("before") - 0.1], 0.3);
    H.hide("#s07-ring1", w("But") - 0.1, 0.3);
    // and that helps: round by round, the careful run in place of the careless one
    const a = w("and") - 0.05, d = 1.25;
    tl.fromTo($$("#s07-a .rd"), { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "none", stagger: d / 100 }, a);
    H.rounds("#s07-b", a, d);
    H.runs("#s07-n-n", a, d, D.RUN);
    k.countUp($("#s07-of1"), a, d, D.OF[0], D.OF[1]);
    // the papers come up from the table
    H.line("#s07-ring2", w("papers") - 0.2, 0.45);
    const up = w("shared") - 0.15;
    H.hide("#s07-ring2", up, 0.2);
    tl.fromTo("#s07-big", { opacity: 0, x: -372, y: -108, scale: 0.12 }, { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.7, ease: "power3.inOut" }, up);
    H.hide("#s07-one-desk", up + 0.5, 0.2);
    H.hide("#s07-tally", up + 0.1, 0.4);
    eyes.forEach((e, i) => H.look(e, up + 0.2, [i < 4 ? 6 : -6, 4], [0, 6]));
    // the fix, as far as it has got
    const at = [w("While") - 0.1, w("login") - 0.05, w("is") + 0.12], dur = [0.4, 0.7, 0.62];
    at.forEach((t, i) => {
      tl.fromTo("#s07-c" + i, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: dur[i], ease: `steps(${D.LEN[i]})` }, t);
    });
    H.show("#s07-caret", w("half") + 0.2, 0.02);
    for (let i = 0; i < 2; i++) { H.hide("#s07-caret", w("half") + 0.75 + i * 0.9, 0.02); H.show("#s07-caret", w("half") + 1.2 + i * 0.9, 0.02, { first: false }); }
    H.rise("#s07-half", w("half") - 0.1, { y: 12 });
    // the same tests for all five: they wait there while the fix is being written
    H.rise(J.map((j) => $("#s07-x-" + j)), w("shared") + 0.2, { y: 18, stagger: 0.08 });
    H.show("#s07-err", w("fail") - 0.12, 0.2);
    J.forEach((j, i) => {
      H.line("#s07-k-" + j, w("fail") + 0.02 + i * 0.17, 0.3);
      H.show("#s07-e-" + j, w("fail") + 0.12 + i * 0.17, 0.2);
    });
    const n = w("five") - 0.1;
    H.show("#s07-m", n, 0.25);
    k.countUp($("#s07-m-n"), n, 0.9, 0, D.FAILED);
    H.rise("#s07-note", n + 0.15, { y: 10 });
  }, { JOBS, RUN, OF: [count(A, "xo+"), count(B, "xo+")], LEN: CODE.map((c) => Math.max(1, c.length)), FAILED }),
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("before"), vol: 0.2 }, { name: "page", at: ctx.word("shared"), vol: 0.24 },
      { name: "keys", at: ctx.word("While"), vol: 0.2 }, { name: "keys", at: ctx.word("login") + 0.4, vol: 0.2 },
      ...[0, 1, 2, 3, 4].map((i) => ({ name: "seal", at: ctx.word("fail") + 0.1 + i * 0.17, vol: 0.13 })),
    ];
  },
};
