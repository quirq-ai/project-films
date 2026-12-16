// 11 · Every commit where it belongs. The same five jobs, each at its own desk, all on the one
// cabinet. First Git's answers, in the places they had in 04, so that the eye finds the one word
// that is different. Then the hundred rounds in the same tally as in 05: no mark is blue.

import { COMMITS, DESKS, FIVE, JOBS, SHOP, answers, answersCss, count, css, floor, grid, ids, lit, motion, note, num, places, stage, tags, tally, threads } from "./_room.mjs";

const T = tally(DESKS, COMMITS), AWAY = count(T, "x"), ALL = count(T, "xo+");

export default {
  id: "11",
  css: `${css("#s11")}${answersCss("#s11")}${lit("#s11", [SHOP])}
`,
  html(ctx) {
    return `${ctx.fig(7, "LOCAL RUN · FIVE AGENTS, FIVE DESKS")}
${stage(ctx, "s11", "agents")}${threads("s11", 584)}${stage(ctx, "s11", "desks", "cabinet")}${floor("s11")}${tags("s11")}
${ids("s11")}
${answers(ctx, "s11", FIVE, (j) => j)}
${places("s11-wait")}${grid("s11-grid", T)}
${num("s11-n", AWAY, [`OF ${ALL} COMMITS`, "OUT OF PLACE"])}
${note("s11-note", ["CLAUDE CODE AND CODEX", "CAN SET UP ONE", "FOR EACH AGENT"])}`;
  },
  motion: motion((tl, S, T, k, seg, el, H, D) => {
    const { $, $$, w } = H, J = D.JOBS, eyes = $$("#s11-agents .eyes");
    eyes.forEach((e, i) => H.look(e, S + 0.2 + i * 0.05, [0, 0], [-4, 5]));
    // the five answers: each commit is on the branch with its own name
    const t0 = w("five", 0) - 0.25;
    J.forEach((j, i) => {
      const t = t0 + (i ? 0.4 + i * 0.21 : 0), a = $("#s11-a-" + j);
      tl.fromTo(a, { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, t);
      tl.fromTo(a, { clipPath: "inset(-10% 100% -10% 0%)" }, { clipPath: "inset(-10% -2% -10% 0%)", duration: i ? 0.4 : 0.6, ease: "steps(26)" }, t);
      k.strike($$(`#s11-a-${j} .line`), t + 0.45, 0.3, 0);
      H.rise("#s11-c-" + j, t + 0.3, { y: -12, dur: 0.4 });
      H.line(`#s11-w-${j}`, t + 0.45, 0.8);
      H.show(`#s11-cabinet .K-d-${D.ID[i]}`, t + 1.05, 0.2);
    });
    // a hundred rounds
    const a = w("hundred", 0) - 0.12, b = w("commits") + 0.25;
    H.hide(".ans", a - 0.32, 0.25);
    H.show("#s11-wait", a - 0.2, 0.3);
    H.rounds("#s11-grid", a, b - a);
    H.hide("#s11-wait", b - 0.2, 0.3);
    H.show("#s11-n", a - 0.1, 0.3);
    eyes.forEach((e, i) => H.look(e, w("place") + i * 0.05, [-4, 5], [0, 0]));
    // who sets up the desks, in small print
    H.rise("#s11-note", w("one", 0) - 0.1, { y: 10 });
  }, { JOBS, ID: JOBS.map((j) => FIVE[j].slice(0, 2)) }),
  sfx(ctx) {
    const a = ctx.word("hundred", 0), b = ctx.word("commits") + 0.25;
    return [...[0, 1, 2, 3, 4].map((i) => ({ name: "seal", at: ctx.word("five", 0) - 0.25 + (i ? 0.4 + i * 0.21 : 0) + 1.05, vol: 0.1 })), ...Array.from({ length: 8 }, (_, i) => ({ name: "tick", at: a + ((b - a) * (i + 0.4)) / 8, vol: 0.08 })), { name: "bell", at: ctx.word("not"), vol: 0.18 }];
  },
};
