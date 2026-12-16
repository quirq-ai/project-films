// 16 · Dawn. The question of frame 01 again, in its place and its type, and the answer where "All at
// once?" stood. The reason comes over the room, word by word, as the room shows it: the five
// threads run to the one cabinet, and the five names light up, login first. Then the closing row
// takes the question's place.

import { CX, FIVE, JOBS, JOINS, SHOP, css, floor, lit, motion, stage, tags, threads } from "./_room.mjs";
import { question } from "./01-open.mjs";
import { closeCss, closeHtml } from "./_close.mjs";

export default {
  id: "16",
  css: `${css("#s16")}${question("#s16")}${lit("#s16", [SHOP, ...Object.values(FIVE), ...JOINS])}${closeCss("#s16")}
#s16 .name5 { position: absolute; top: 496px; width: 112px; height: 28px; box-sizing: border-box; border-radius: 3px; background: var(--link); color: var(--surface); text-align: center; font: 500 18px/28px "JetBrains Mono", monospace; white-space: nowrap; }
#s16-head { position: absolute; left: 112px; width: 1272px; top: 196px; text-align: center; font: var(--display-w) 78px/90px var(--display); letter-spacing: -0.005em; color: var(--ink); white-space: nowrap; }
#s16-head em { font-style: normal; color: var(--link); }
#s16-head span { display: inline-block; white-space: pre; }`,
  html(ctx) {
    return `${stage(ctx, "s16", "agents")}${threads("s16", 524)}${stage(ctx, "s16", "desks", "cabinet")}${floor("s16")}${tags("s16")}
${JOBS.map((j, i) => `<div class="name5" id="s16-n-${j}" data-layout-allow-overlap style="left:${CX[i] - 56}px">${j}/</div>`).join("")}
<div id="s16-ask"><div class="say"><span id="s16-q1">Can five agents work </span><span id="s16-q2">in one project </span><span id="s16-q3">at once?</span></div><div class="q"><span id="s16-yes">Yes.</span></div></div>
<div id="s16-head"><span id="s16-h1">One history </span><span id="s16-h2">for all of them, </span><em><span id="s16-h3">and a desk </span><span id="s16-h4">for each.</span></em></div>
${closeHtml("s16")}`;
  },
  motion: motion((tl, S, T, k, seg, el, H, D) => {
    const { $, $$, w } = H, eyes = $$("#s16-agents .eyes"), J = D.JOBS;
    // the question
    H.rise("#s16-q1", w("so"), { y: 22 });
    H.rise("#s16-q2", w("five") - 0.1, { y: 22 });
    H.rise("#s16-q3", w("agents") + 0.1, { y: 22 });
    eyes.forEach((e, i) => H.look(e, w("agents") + i * 0.05, [0, 0], [i < 2 ? 6 : i > 2 ? -6 : 0, 0]));
    // yes
    const yes = w("yes") - 0.12;
    H.rise("#s16-yes", yes, { y: 28 });
    eyes.forEach((e, i) => H.look(e, yes + i * 0.04, [i < 2 ? 6 : i > 2 ? -6 : 0, 0], [0, 0]));
    H.hide(".tag", yes + 0.2, 0.35);
    // one history for all of them: the threads run to the one cabinet
    H.rise("#s16-h1", w("one", 1) - 0.12, { y: 16 });
    J.forEach((j, i) => H.line("#s16-w-" + j, w("history") - 0.1 + i * 0.16, 0.7, 0, "power2.inOut"));
    H.rise("#s16-h2", w("for", 0) - 0.1, { y: 16 });
    // and a desk for each: the five names light up
    H.rise("#s16-h3", w("and") - 0.05, { y: 16 });
    H.rise("#s16-h4", w("for", 1) - 0.1, { y: 16 });
    J.forEach((j, i) => H.show("#s16-n-" + j, w("desk") - 0.05 + i * 0.15, 0.12));
    // the answer stays over the room, and the closing row comes in under it
    const end = seg.voStart + seg.vo.duration;
    H.hide("#s16-ask", end - 0.1, 0.25);
    k.rise($("#s16-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s16-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s16-credit"), end + 0.8, { y: 12, dur: 0.8 });
  }, { JOBS }),
  sfx(ctx) {
    return [{ name: "bell", at: ctx.word("yes") - 0.05, vol: 0.2 }, ...[0, 1, 2, 3, 4].map((i) => ({ name: "tick", at: ctx.word("desk") - 0.04 + i * 0.15, vol: 0.14 }))];
  },
};
