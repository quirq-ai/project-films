// 14 · The rules come too. The fix is in the copy, and so is the whole right half. One line of one
// file is different there now, and with it the same 1,226 marks as in frame 06 go out, all but 257.

import { act } from "./_act.mjs";
import { AT, AT2, strip, TR, trunk, trunkCss } from "./_trunk.mjs";

const Y = 690;
export default {
  id: "14",
  css: `${trunkCss("#s14")}
#s14 .half2 { position: absolute; left: ${AT2.x + TR.rx - 4}px; top: ${AT2.y + 20}px; width: ${TR.half + 8}px; height: 444px; box-sizing: border-box; border: 5px solid var(--link); border-radius: 13px; }
#s14 #s14-spare { left: ${AT2.x}px; width: ${TR.w}px; text-align: center; top: ${Y + 4}px; }
#s14 .file { top: ${Y - 6}px; font-size: 17px; }
#s14 .set { position: absolute; top: ${Y + 22}px; font: 600 33px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; font-variant-ligatures: none; letter-spacing: -.4px; }
#s14 .set b { font-weight: 800; color: var(--link); }
#s14 .cnt { top: ${Y - 4}px; font-size: 70px; }
#s14 .blue { color: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(12, "ONE LINE OF ONE FILE")}
${trunk(ctx, "s14", { tag: "MAIN", n: 38, fix: 30 })}
${trunk(ctx, "s14b", { at: AT2, tag: "RELEASE", n: 34, fix: 30 })}
<div class="half2" id="s14-half"></div>
<div class="word" id="s14-spare">in, with two days to spare</div>
<div class="lab file" id="s14-f0" style="left:${AT.x}px">infra/config/settings.json</div><div class="set" id="s14-v0" style="left:${AT.x}px">"is_main": <b>true</b></div>
<div class="lab file" id="s14-f1" style="left:${AT2.x}px">infra/config/settings.json</div><div class="set" id="s14-v1" style="left:${AT2.x}px">"is_main": <b>false</b>,</div>
<div class="word cnt" id="s14-c0" style="right:${1920 - AT.x - TR.w}px">1,226 jobs</div><div class="word cnt blue" id="s14-c1" style="right:${1920 - AT2.x - TR.w}px">257 jobs</div>
${strip("s14", { waves: 9, keep: true })}`;
  },
  motion: act(({ S, T, k, w, tw, hold, show, gone, rise, hop, line, fig, $, $$, G }) => {
    fig();
    const drop = (i, at) => tw("#s14-s" + i, { y: -190, opacity: 0 }, { y: 0, opacity: 1 }, at, 0.42, "power2.in");
    // the fix is in the copy
    tw("#s14b-fx", { x: 0 }, { x: 13 }, w("fix") - 0.05, 0.25, "power2.out");
    tw("#s14b-fx", { x: 13 }, { x: 0 }, w("in") + 0.1, 0.5, "elastic.out(1, 0.5)");
    rise("#s14-spare", w("in") - 0.2, 16);
    drop(36, w("spare") - 0.2);
    // and so are the rules
    tw("#s14-half", { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1 }, w("rules") - 0.1, 0.4, "power2.out", { transformOrigin: "50% 50%" });
    ["list", "jobs", "tests"].forEach((x, i) => hop("#s14b-lb-" + x, w("files") - 0.15 + i * 0.13, 1.08));
    // one line of them is different
    const o = w("One") - 0.1;
    gone("#s14-spare", o - 0.25, 0.25);
    for (const i of [0, 1]) { show("#s14-f" + i, o + 0.05 + i * 0.1, 0.3); rise("#s14-v" + i, o + 0.1 + i * 0.1, 12, 0.45); }
    hop("#s14-v0 b", w("says") - 0.1, 1.15);
    hop("#s14-v1 b", w("release") - 0.1, 1.2);
    drop(37, w("release") + 0.2);
    // so most of the jobs go out
    const j = w("So");
    gone("#s14-half", j - 0.1, 0.4);
    tw("#s14-strip", { clipPath: "inset(-4px 100% -4px 0%)" }, { clipPath: "inset(-4px -1% -4px 0%)" }, w("release") + 0.1, 0.75, "power2.inOut");
    rise("#s14-c0", j - 0.35, 12);
    const f = w("fifth") - 0.1;
    for (let i = 0; i < 9; i++) tw("#s14-go" + i, { opacity: 1 }, { opacity: 0.17 }, f + i * 0.07, 0.22, "none");
    tw("#s14-keep", { opacity: 0 }, { opacity: 1 }, f + 0.25, 0.5, "none");
    tw("#s14b-rack-all", { opacity: 1 }, { opacity: 0.14 }, f, 0.7, "none");
    rise("#s14-c1", f - 0.05, 12);
    k.countUp($("#s14-c1"), f - 0.05, 0.85, 1226, 257, (v) => Math.round(v).toLocaleString("en-US") + " jobs");
  }),
  sfx(ctx) {
    const f = ctx.word("fifth") - 0.1;
    return [
      { name: "tick", at: ctx.word("in"), vol: 0.22 },
      { name: "pencil", at: ctx.word("rules"), vol: 0.16 },
      { name: "keys", at: ctx.word("One"), vol: 0.14 },
      ...[0, 2, 4, 6, 8].map((i) => ({ name: "tick", at: f + i * 0.07, vol: 0.16 - i * 0.012 })),
    ];
  },
};
