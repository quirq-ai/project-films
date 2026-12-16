// 01 · Five agents, one project. The room draws itself: one long table and the cabinet. Five
// name tags for the five jobs, five agents that rise behind the one table, and then the folder
// itself with what lies in it. The question stands under it in large type.

import { css, floor, motion, stage, tags } from "./_room.mjs";

export const question = (sc) => `
${sc} .say { position: absolute; left: 0; right: 0; top: 676px; text-align: center; font: var(--display-w) 84px/92px var(--display); letter-spacing: -0.005em; color: var(--ink); white-space: nowrap; }
${sc} .q { position: absolute; left: 0; right: 0; top: 768px; text-align: center; font: var(--display-w) 112px/112px var(--display); letter-spacing: -0.01em; color: var(--link); white-space: nowrap; }
${sc} .say span, ${sc} .q span { display: inline-block; white-space: pre; }`;

export default {
  id: "01",
  css: `${css("#s01")}${question("#s01")}
#s01-agents { clip-path: inset(0 0 640px 0); }`,
  html(ctx) {
    return `${stage(ctx, "s01", "agents", "one-desk", "cabinet")}${tags("s01")}${floor("s01")}
<div class="say"><span id="s01-a">Five jobs, </span><span id="s01-b">five agents, </span><span id="s01-c">one project.</span></div>
<div class="q"><span id="s01-q1">All </span><span id="s01-q2">at once?</span></div>`;
  },
  motion: motion((tl, S, T, k, seg, el, H) => {
    const { $$, w } = H;
    H.line("#s01-floor", S + 0.05, 0.9);
    H.draw("#s01-one-desk .K-table", S + 0.1, 1.2);
    H.draw("#s01-cabinet .K-body", S + 0.35, 1.2);
    H.draw("#s01-cabinet .K-grid", S + 0.75, 1.5);
    H.draw("#s01-cabinet .K-name", S + 1.3, 0.5);
    // the five jobs
    const jobs = w("five", 0) - 0.12;
    H.rise(".tag", jobs, { y: -18, stagger: 0.13, dur: 0.45 });
    H.rise("#s01-a", jobs, { y: 22 });
    // the five agents, from behind the table
    const ag = w("five", 1) - 0.15;
    $$("#s01-agents .K").forEach((g, i) => tl.fromTo(g, { y: 150 }, { y: 0, duration: 0.7, ease: "back.out(1.3)" }, ag + i * 0.11));
    H.rise("#s01-b", ag + 0.05, { y: 22 });
    // the one project: the folder, what lies in it, and its first commit in the history
    const pr = w("one", 0) - 0.1;
    H.draw("#s01-one-desk .K-folder", pr, 0.7);
    H.draw("#s01-one-desk .K-papers", pr + 0.1, 0.8);
    H.draw("#s01-one-desk .K-tray", pr + 0.25, 0.8);
    H.draw("#s01-one-desk .K-post", pr + 0.4, 0.5);
    H.draw("#s01-one-desk .K-board", pr + 0.5, 0.7);
    H.show("#s01-one-desk text[data-name=main]", pr + 0.95, 0.3);
    H.show("#s01-cabinet .K-d-a1", pr + 0.5, 0.3);
    H.rise("#s01-c", pr, { y: 22 });
    H.rise("#s01-q1", w("all") - 0.12, { y: 26 });
    H.rise("#s01-q2", w("at") - 0.1, { y: 26 });
    // the agents look at the table, then at each other
    H.look("#s01-agents .eyes", pr + 0.3, [0, 0], [0, 4]);
    $$("#s01-agents .eyes").forEach((e, i) => H.look(e, w("work") + i * 0.03, [0, 4], [i < 2 ? 6 : i > 2 ? -6 : 0, 0]));
  }),
  sfx(ctx) {
    return [...[0, 1, 2, 3, 4].map((i) => ({ name: "tick", at: ctx.word("five", 0) - 0.02 + i * 0.13, vol: 0.16 })), { name: "page", at: ctx.word("one") + 0.1, vol: 0.2 }];
  },
};
