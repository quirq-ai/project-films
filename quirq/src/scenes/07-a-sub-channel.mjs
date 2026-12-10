// 07 · A sub-channel. The live build sub-channel page (live-build-tall, 10 Dec 2026): on the
// left its header ("in #tanker-mooring-simulator", Done, GitHub URL) and its first three
// messages, the last one euler's "Started the Agents Hub task..."; on the right its OUTPUT and
// WHO panel (Owner, Worker). Rings and underlines land on "sub-channel", "worker", "owner"
// and "task"; the note under the panel is CONTRIBUTING.md:75-77. The HUD counts the three new
// messages (5).

import { mount } from "./_mount.mjs";

const LC = { x: 292, y: 230, w: 640, h: 304 };
const LM = { x: 150, y: 236, w: 1000 };
const RC = { x: 945, y: 500, w: 299, h: 196 };
const RM = { x: 1210, y: 236, w: 600 };

export default {
  id: "07",
  css: `
#s07 .note { position: absolute; left: ${RM.x}px; top: 676px; width: 600px; }
#s07 .note .k { font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s07 .note .h { margin-top: 18px; font: 400 23px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s07 .note .v { margin-top: 14px; font: italic var(--serif-w) 27px/1.3 var(--serif); color: var(--ink2); }
#s07 .callouts .u { stroke-width: 3; }
`,
  html(ctx) {
    const l = mount(ctx, "live-build-tall@2x.png", LC, LM, { id: "s07-l" });
    const r = mount(ctx, "live-build-tall@2x.png", RC, RM, { id: "s07-r" });
    const head = { x: l.X(336), y: l.Y(234), w: l.X(652) - l.X(336), h: l.Y(284) - l.Y(234) };
    const task = { x1: l.X(409), x2: l.X(742), y: l.Y(510) };
    const owner = { x1: r.X(1095), x2: r.X(1232), y: r.Y(662) };
    const worker = { x1: r.X(1010), x2: r.X(1232), y: r.Y(689) };
    return `${ctx.fig(4, "THE BUILD SUB-CHANNEL · LIVE ON THE HUB")}
${l.html}
${r.html}
<div class="callout-label" id="s07-lab" style="left:${head.x + head.w + 26}px;top:${head.y + 22}px">the sub-channel</div>
<div class="note" id="s07-note"><div class="k">CONTRIBUTING.md · A SUB-CHANNEL</div><div class="h">## Owner  ## Worker  ## Status</div><div class="v">Worker is the title of the Agents Hub task that runs it; Status is Open or Done.</div></div>
<svg class="callouts" viewBox="0 0 1920 1080">
  <rect id="s07-ring" x="${head.x - 8}" y="${head.y}" width="${head.w + 16}" height="${head.h}" rx="12" pathLength="100"/>
  <path class="u" id="s07-uw" d="M ${worker.x1} ${worker.y} H ${worker.x2}" pathLength="100"/>
  <path class="u" id="s07-uo" d="M ${owner.x1} ${owner.y} H ${owner.x2}" pathLength="100"/>
  <path class="u" id="s07-ut" d="M ${task.x1} ${task.y} H ${task.x2}" pathLength="100"/>
</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo($("s07-l"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("s07-r"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.2);
    const sc = k.word(seg, "sub-channel");
    k.draw([$("s07-ring")], sc - 0.15, 0.7);
    k.rise($("s07-lab"), sc + 0.05, { y: 8, dur: 0.5 });
    k.draw([$("s07-uw")], k.word(seg, "worker") - 0.1, 0.5);
    k.draw([$("s07-uo")], k.word(seg, "owner") - 0.15, 0.5);
    k.rise($("s07-note"), k.word(seg, "run") - 0.1, { y: 12, dur: 0.6 });
    k.draw([$("s07-ut")], k.word(seg, "Agents") - 0.1, 0.8);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("sub-channel") - 0.1, vol: 0.16 }];
  },
};
