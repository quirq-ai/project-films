// 04 · The goal. The live front page of quirq/quirq (10 Dec 2026): its header and its GOAL
// card. Callouts land on the words: the goal sentence on "goal", the outcomes with their
// count on "outcomes", the column of owners on "someone".

import { mount } from "./_mount.mjs";

const CROP = { x: 284, y: 82, w: 972, h: 508 };
const M = { x: 410, y: 226, w: 1100 };

export default {
  id: "04",
  css: `
#s04 .callout-label.r { left: 1546px; }
#s04 .callout-label.l { right: 1546px; text-align: right; }
`,
  html(ctx) {
    const m = mount(ctx, "live-project@2x.png", CROP, M, { id: "s04-m" });
    const { X, Y } = m;
    const goal = [X(304), Y(275), X(1213), Y(337)];
    const outs = [X(304), Y(343), X(952), Y(522)];
    const who = [X(1094), Y(370), X(1234), Y(522)];
    const cy = (r) => Math.round((r[1] + r[3]) / 2);
    const rect = (id, r) => `<rect pathLength="100" id="${id}" x="${r[0]}" y="${r[1]}" width="${r[2] - r[0]}" height="${r[3] - r[1]}" rx="10"/>`;
    return `${ctx.fig(1, "THE PROJECT · LIVE, 10 DEC 2026")}
<div class="rig" id="s04-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${rect("s04-c1", goal)}
  <path pathLength="100" id="s04-l1" d="M${goal[0] - 4} ${cy(goal)}L392 ${cy(goal)}"/>
  ${rect("s04-c2", outs)}
  <path pathLength="100" id="s04-l2" d="M${outs[0] - 4} ${cy(outs)}L392 ${cy(outs)}"/>
  ${rect("s04-c3", who)}
  <path pathLength="100" id="s04-l3" d="M${who[2] + 4} ${cy(who)}L1530 ${cy(who)}"/>
</svg>
<div class="callout-label l" id="s04-t1" style="top:${cy(goal) - 20}px">what it is for</div>
<div class="callout-label l" id="s04-t2" style="top:${cy(outs) - 20}px">how we know it's met</div>
<div class="callout-label r" id="s04-t3" style="top:${cy(who) - 20}px">who answers for each</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s04-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s04-rig"), { scale: 1, transformOrigin: "50% 45%" }, { scale: 1.018, duration: T, ease: "none" }, S);
    const beats = [["goal", 1], ["outcomes", 2], ["someone", 3]];
    for (const [w, i] of beats) {
      const t = k.word(seg, w) - 0.15;
      k.draw([$(`#s04-c${i}`)], t, 0.6, 0, "power2.inOut");
      k.draw([$(`#s04-l${i}`)], t + 0.35, 0.35, 0, "power2.out");
      k.rise($(`#s04-t${i}`), t + 0.5, { y: 10, dur: 0.5 });
    }
  },
  sfx(ctx) {
    return [["goal", 0.16], ["outcomes", 0.16], ["someone", 0.18]].map(([w, vol]) => ({ name: "pencil", at: ctx.word(w) - 0.1, vol }));
  },
};
