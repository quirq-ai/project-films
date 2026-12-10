// 10 · Sub-agents (night). LOCAL RUN with transcript indexing switched on (it powers
// "Task given"): the made-up session's Sub-agents tab, sub-agent #3 selected (two failing
// Bash calls). The list is boxed on "Sub-agents", #3's cost tile on "cost", and its task, as
// it was given (a made-up demo task), on "task".

import { mount } from "./_mount.mjs";

const CROP = { x: 228, y: 495, w: 1352, h: 487 };
const M = { x: 240, y: 262, w: 1250 };

export default {
  id: "10",
  css: `
#s10 .callout-label.r { left: 1522px; }
`,
  html(ctx) {
    const m = mount(ctx, "lr-subagents-err@2x.png", CROP, M, { id: "s10-m" });
    const { X, Y } = m;
    const list = [X(232), Y(499), X(566), Y(798)];
    const cost = [X(782), Y(528), X(972), Y(629)];
    const task = [X(580), Y(642), X(1580), Y(728)];
    const lx = Math.round((list[0] + list[2]) / 2);
    const cx = Math.round((cost[0] + cost[2]) / 2);
    const ty = Math.round((task[1] + task[3]) / 2);
    return `${ctx.fig(8, "SUB-AGENTS · LOCAL RUN, INDEXING ON")}
<div class="rig" id="s10-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s10-c1" x="${list[0]}" y="${list[1]}" width="${list[2] - list[0]}" height="${list[3] - list[1]}" rx="8"/>
  <path pathLength="100" id="s10-l1" d="M${lx} ${list[3] + 4}L${lx} 752"/>
  <rect pathLength="100" id="s10-c2" x="${cost[0]}" y="${cost[1]}" width="${cost[2] - cost[0]}" height="${cost[3] - cost[1]}" rx="8"/>
  <path pathLength="100" id="s10-l2" d="M${cx} ${cost[1] - 4}L${cx} 236"/>
  <rect pathLength="100" id="s10-c3" x="${task[0]}" y="${task[1]}" width="${task[2] - task[0]}" height="${task[3] - task[1]}" rx="8"/>
  <path pathLength="100" id="s10-l3" d="M${task[2] + 4} ${ty}L1510 ${ty}"/>
</svg>
<div class="callout-label" id="s10-t1" style="left:${lx - 150}px;top:758px">four sub-agents, one with errors</div>
<div class="callout-label" id="s10-t2" style="left:${cx + 14}px;top:196px">its own cost</div>
<div class="callout-label r" id="s10-t3" style="top:${ty - 20}px">the task, as given</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s10-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s10-rig"), { scale: 1, transformOrigin: "45% 45%" }, { scale: 1.015, duration: T, ease: "none" }, S);
    const beat = (n, at) => {
      k.draw([$(`#s10-c${n}`)], at, 0.6, 0, "power2.inOut");
      k.draw([$(`#s10-l${n}`)], at + 0.35, 0.3, 0, "power2.out");
      k.rise($(`#s10-t${n}`), at + 0.5, { y: 10, dur: 0.5 });
    };
    beat(1, k.word(seg, "Sub-agents") + 0.1);
    beat(2, k.word(seg, "cost") - 0.15);
    beat(3, k.word(seg, "task") - 0.15);
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.1, vol: 0.14 },
      { name: "tick", at: ctx.word("cost") - 0.1, vol: 0.16 },
      { name: "tick", at: ctx.word("task") - 0.1, vol: 0.16 },
    ];
  },
};
