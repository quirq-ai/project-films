// 13 · One branch, one desk. Night: a bulb on a cord over each desk. Under the cabinet stands the
// list of branches, which all five share; a branch moves on with each commit, so Git puts a
// padlock on every one of them. prices asks for login's, and the refusal stands there in large
// type, as Git wrote it in the lab.

import { CX, FIVE, JOBS, SHOP, css, floor, hot, icon, ids, light, list, lit, lock, motion, note, over, stage, stroke, tags, threads } from "./_room.mjs";

export const branches = (sc, head = "BRANCHES, ONE LIST FOR ALL", more = []) => list(sc, head, [...JOBS.map((j) => [j, icon(j, 22), j, `<span class="sha old">${SHOP}</span><span class="sha new${j === "login" ? " hot" : ""}">${FIVE[j]}</span>${lock()}`]), ...more]);

export default {
  id: "13",
  css: `${css("#s13")}${lit("#s13", [SHOP, ...Object.values(FIVE)])}
#s13 .t { position: absolute; white-space: pre; font-family: "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); }
#s13-cmd { left: 120px; top: 672px; font-size: 34px; line-height: 46px; color: var(--ink2); }
#s13-r1, #s13-r2 { left: 119px; font-size: 56px; line-height: 70px; }
#s13-r1 { top: 728px; } #s13-r2 { top: 798px; }
#s13-r1 i { font-style: normal; color: var(--muted); }
#s13-r1 em { font-style: normal; font-weight: 600; color: var(--link); }
#s13 #s13-why { left: 122px; top: 684px; font: 500 21px/28px "JetBrains Mono", monospace; letter-spacing: 1.5px; color: var(--ink2); }
#s13 .b { position: absolute; top: 742px; height: 92px; }
#s13-name { left: 120px; display: flex; align-items: center; gap: 22px; font: 600 64px/92px "JetBrains Mono", monospace; color: var(--ink); }
#s13-box { left: 560px; width: 320px; box-sizing: border-box; border: 3px solid var(--ink); border-radius: 8px; background: var(--surface); overflow: hidden; text-align: center; font: 500 62px/84px "JetBrains Mono", monospace; color: var(--ink); }
#s13-box span { position: absolute; inset: 0; }
#s13-box .n { margin: -3px; line-height: 90px; background: var(--link); color: var(--surface); }
#s13-lock .lk { position: static; width: 74px; height: 88px; stroke-width: 1.7; }
#s13-lock { left: 920px; }`,
  html(ctx) {
    return `${light("s13")}${ctx.fig(8, "LOCAL RUN · ONE BRANCH, ONE DESK")}
${stage(ctx, "s13", "bulbs", "agents")}${threads("s13", 584)}${stage(ctx, "s13", "desks", "cabinet")}${floor("s13")}${tags("s13")}
${hot("s13", "prices")}
${ids("s13")}${branches("s13")}
<div id="s13-branch"><div class="t" id="s13-why">WITH EACH COMMIT, A BRANCH MOVES ON</div>
<div class="b" id="s13-name">${icon("login", 62, 4)}<span>login</span></div><div class="b" id="s13-box"><span class="o">${SHOP}</span><span class="n">${FIVE.login}</span></div><div class="b" id="s13-lock">${lock(0)}</div>
${over([stroke("M446,788H536M518,772l18,16l-18,16", "s13-to")])}</div>
${over([stroke("M226,424H340V469H226Z", "s13-ring"), stroke("M1443,699H1802V730H1443Z", "s13-ring2")])}
<div class="t" id="s13-cmd">prices$ git switch login</div>
<div class="t" id="s13-r1"><i>fatal:</i> 'login' is <em>already checked out</em></div><div class="t" id="s13-r2">at '.../login'</div>
${note("s13-note", ["GIT 2.39.5. NEWER ONES SAY", "“ALREADY USED BY WORKTREE AT”"], { x: 690, y: 812 })}`;
  },
  motion: motion((tl, S, T, k, seg, el, H, D) => {
    const { $, $$, w } = H, J = D.JOBS, eyes = $$("#s13-agents .eyes");
    J.forEach((j, i) => {
      const l = "#s13-l-" + j, t = S + 0.12 + i * 0.13;
      tl.fromTo(l, { opacity: 0 }, { opacity: 0.9, duration: 0.05, ease: "none" }, t);
      tl.fromTo(l, { opacity: 0.9 }, { opacity: 0.4, duration: 0.05, ease: "none", immediateRender: false }, t + 0.07);
      tl.fromTo(l, { opacity: 0.4 }, { opacity: 1, duration: 0.3, ease: "power2.out", immediateRender: false }, t + 0.13);
    });
    // the list of branches, and how a branch moves on
    H.rise("#s13-lh", w("share") - 0.15, { y: 10 });
    J.forEach((j, i) => {
      H.rise("#s13-b-" + j, w("share") + 0.05 + i * 0.09, { y: 10, dur: 0.4 });
      const t = w("does") + 0.1 + i * 0.16;
      H.hide(`#s13-b-${j} .old`, t, 0.12);
      tl.fromTo(`#s13-b-${j} .new`, { opacity: 0, x: 14 }, { opacity: 1, x: 0, duration: 0.25, ease: "power3.out" }, t + 0.06);
    });
    // the same for one of them, in large: login's name moves from the first commit to its own
    H.rise("#s13-name", w("share") - 0.1, { y: 16 });
    H.line("#s13-to", w("share") + 0.2, 0.5);
    H.rise("#s13-box", w("share") + 0.35, { y: 16 });
    H.rise("#s13-why", w("branch", 0) - 0.35, { y: 10 });
    const mv = w("does") + 0.1;
    H.to("#s13-box .o", mv, 0.35, { y: 0 }, { y: -90 });
    H.to("#s13-box .n", mv, 0.35, { y: 94 }, { y: 0 }, { first: true });
    // so Git guards them
    H.locks("#s13-lock .lk", w("guards") - 0.16);
    H.locks("#s13 .row .lk", w("guards") - 0.1, 0.11);
    H.hide("#s13-branch", w("Ask") - 0.28, 0.2);
    // prices asks for the branch that is open at login's desk
    const ask = w("Ask") - 0.1;
    H.hot("prices", ask);
    tl.fromTo("#s13-cmd", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 -1% 0 0)", duration: 0.9, ease: "steps(24)" }, ask + 0.1);
    H.look(eyes[1], ask, [0, 0], [-6, 3]);
    H.line("#s13-ring", w("open") - 0.05, 0.5);
    H.line("#s13-ring2", w("another") - 0.05, 0.5);
    H.look(eyes[0], w("another"), [0, 0], [6, 2]);
    // and Git says no
    const no = w("says") - 0.22;
    H.show("#s13-r1", no, 0.08);
    H.show("#s13-r2", no + 0.28, 0.08);
    const bd = $("#s13-desks .K-k-prices .bd");
    [-7, 6, -4, 2, 0].reduce((a, b, i) => (tl.fromTo(bd, { rotation: a }, { rotation: b, duration: 0.07, ease: "none", transformOrigin: "50% 50%", immediateRender: false }, no + i * 0.07), b), 0);
    H.look(eyes[1], w("no") + 0.1, [-6, 3], [0, 6]);
    H.rise("#s13-note", w("says") + 0.02, { y: 10 });
  }, { JOBS }),
  sfx(ctx) {
    return [...[0, 1, 2, 3, 4].map((i) => ({ name: "tick", at: ctx.seg.start + 0.14 + i * 0.13, vol: 0.2 })), { name: "lock", at: ctx.word("guards") + 0.1, vol: 0.3 }, { name: "keys", at: ctx.word("Ask"), vol: 0.22 }, { name: "seal", at: ctx.word("says") - 0.2, vol: 0.3 }];
  },
};
