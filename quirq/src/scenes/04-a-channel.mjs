// 04 · A channel. The live channel page (live-tanker-tall, 10 Dec 2026): on the left its
// header and the first two messages (the crop stops above the "Deployed" message, a private
// link); on the right the hub's INPUT and OUTPUT panel, which the hub reads from the
// channel's README. Under the conversation, the channel's folder as it is at 876b598 (`git
// ls-tree`, top level). On "README" its row lights; on "input" and "output" a line runs from
// the README's two sections to the panel that shows them (README.md lines 3 and 7).

import { mount } from "./_mount.mjs";

const LC = { x: 292, y: 232, w: 640, h: 268 };
const LM = { x: 150, y: 236, w: 900 };
const RC = { x: 945, y: 298, w: 299, h: 300 };
const RM = { x: 1270, y: 236, w: 540 };

export default {
  id: "04",
  css: `
#s04 .tree { position: absolute; left: 150px; top: 652px; font: 400 22px/44px "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s04 .tree .r { position: relative; height: 44px; }
#s04 .tree .r > span { position: absolute; top: 0; }
#s04 .tree .g { left: 8px; color: var(--muted); }
#s04 .tree .f { left: 40px; }
#s04 .tree .n { left: 420px; font: italic var(--serif-w) 25px/44px var(--serif); color: var(--muted); }
#s04 .tree .h { color: var(--ink2); }
#s04 .tree .top { left: 0; font-weight: 500; }
#s04 .tree .top svg { width: 24px; height: 24px; vertical-align: -4px; margin-right: 12px; stroke: var(--ink2); stroke-width: 2; fill: none; stroke-linejoin: round; }
#s04 .callouts .acc { stroke: var(--link); }
`,
  html(ctx) {
    const l = mount(ctx, "live-tanker-tall@2x.png", LC, LM, { id: "s04-l" });
    const r = mount(ctx, "live-tanker-tall@2x.png", RC, RM, { id: "s04-r" });
    // the README row ends near x 953 (mono 22 is 13.2 px a character; its sections start at 570)
    const name = { x: l.X(338) - 8, y: l.Y(238) - 5, w: l.X(616) - l.X(338) + 16, h: l.Y(259) - l.Y(238) + 10 };
    const inp = { top: r.Y(306), bot: r.Y(488) };
    const out = { top: r.Y(506), bot: r.Y(592) };
    const BX = RM.x - 38;
    const yIn = Math.round((inp.top + inp.bot) / 2);
    const yOut = Math.round((out.top + out.bot) / 2);
    const yRow = 652 + 44 + 22;
    const folder = `<svg viewBox="0 0 24 24"><path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2.5h8.5A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/></svg>`;
    return `${ctx.fig(1, "THE CHANNEL · LIVE ON THE HUB, 10 DEC 2026")}
${l.html}
${r.html}
<div class="tree" id="s04-tree">
  <div class="r" id="s04-t0"><span class="top">${folder}Chat/tanker-mooring-simulator/</span></div>
  <div class="r" id="s04-t1"><span class="g">├</span><span class="f" id="s04-readme">README.md</span><span class="f" style="left:420px"><span class="h" id="s04-hin">## Input</span>  ·  <span class="h" id="s04-hout">## Output format</span></span></div>
  <div class="r" id="s04-t2"><span class="g">├</span><span class="f">chat.json, chat.log.jsonl</span><span class="n">the conversation</span></div>
  <div class="r" id="s04-t3"><span class="g">├</span><span class="f">output/index.html</span><span class="n">the one delivered output</span></div>
  <div class="r" id="s04-t4"><span class="g">└</span><span class="f">build/, wiki/</span><span class="n">two sub-channels</span></div>
</div>
<div class="callout-label" id="s04-lab" style="left:${name.x + name.w + 22}px;top:${name.y + 8}px">the channel</div>
<svg class="callouts" viewBox="0 0 1920 1080">
  <rect id="s04-ring" x="${name.x}" y="${name.y}" width="${name.w}" height="${name.h}" rx="12" pathLength="100"/>
  <path id="s04-ul" d="M 190 ${yRow + 16} H 309" pathLength="100"/>
  <path id="s04-pin" d="M 972 ${yRow} H ${BX - 36} V ${yIn} H ${BX - 6}" pathLength="100"/>
  <path id="s04-bin" d="M ${BX + 10} ${inp.top} H ${BX} V ${inp.bot} H ${BX + 10}" pathLength="100"/>
  <path id="s04-pout" d="M ${BX - 36} ${yOut} H ${BX - 6}" pathLength="100"/>
  <path id="s04-bout" d="M ${BX + 10} ${out.top} H ${BX} V ${out.bot} H ${BX + 10}" pathLength="100"/>
</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo($("s04-l"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("s04-r"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.2);
    const c = k.word(seg, "channel");
    k.draw([$("s04-ring")], c - 0.15, 0.7);
    k.rise($("s04-lab"), c, { y: 8, dur: 0.5 });
    const f = k.word(seg, "folder");
    k.rise(["s04-t0", "s04-t1", "s04-t2", "s04-t3", "s04-t4"].map($), f - 0.15, { y: 12, dur: 0.5, stagger: 0.1 });
    const r = k.word(seg, "README");
    k.draw([$("s04-ul")], r - 0.05, 0.45);
    tl.fromTo($("s04-readme"), { color: "var(--ink)" }, { color: "var(--link)", duration: 0.3, ease: "none" }, r);
    const i = k.word(seg, "input");
    tl.fromTo($("s04-hin"), { color: "var(--ink2)" }, { color: "var(--link)", duration: 0.3, ease: "none" }, i - 0.2);
    k.draw([$("s04-pin"), $("s04-bin")], i - 0.25, 0.8, 0.35);
    const o = k.word(seg, "output");
    tl.fromTo($("s04-hout"), { color: "var(--ink2)" }, { color: "var(--link)", duration: 0.3, ease: "none" }, o - 0.2);
    k.draw([$("s04-pout"), $("s04-bout")], o - 0.2, 0.6, 0.25);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("input") - 0.2, vol: 0.16 },
      { name: "tick", at: ctx.word("output") - 0.15, vol: 0.16 },
    ];
  },
};
