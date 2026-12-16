// 01 · Nobody has read it. The question of the film, on one screen: the receipts, the six lines the agent
// wrote (lab/add.sh, typed as it is), an empty "read by", and a button that is ready to be pressed.

import { slip } from "./_parts.mjs";
import { plateCss } from "./_mount.mjs";

const LINES = ["total=0", "while read n", "do", "  total=$((total + n))", '  echo "total $total"', "done"];

export default {
  id: "01",
  css: `${plateCss("#s01")}
#s01 .ov { left: 0; top: 0; width: 1920px; height: 1080px; }
#s01 .you { position: absolute; left: 118px; top: 214px; width: 580px; height: 118px; border: 2.5px solid var(--ink); border-radius: 10px; background: var(--surface); }
#s01 .you i { position: absolute; left: 24px; top: 20px; font: 600 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s01 .you span { position: absolute; left: 24px; top: 50px; font: italic var(--serif-w) 42px/1.1 var(--serif); color: var(--ink); white-space: pre; }
#s01 .card { position: absolute; left: 764px; top: 214px; width: 1042px; height: 560px; border: 2.5px solid var(--ink); border-radius: 12px; background: var(--surface); box-shadow: 0 40px 80px -40px rgba(28,27,24,.45); }
#s01 .card .h { position: absolute; left: 34px; top: 24px; font: 600 18px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--ink); white-space: nowrap; }
#s01 .card .hr { position: absolute; left: 0; right: 0; height: 2px; background: var(--line); }
#s01 .ln { position: absolute; left: 34px; height: 60px; display: flex; align-items: center; white-space: pre; font: 400 37px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); }
#s01 .ln i { font-style: normal; width: 62px; font-size: 22px; color: var(--muted); }
#s01 .six { position: absolute; right: 60px; top: 96px; width: 230px; text-align: center; }
#s01 .six b { display: block; font: var(--display-w) 270px/1 var(--display); color: var(--link); }
#s01 .six span { display: block; margin-top: 2px; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s01 .read { position: absolute; left: 34px; top: 484px; display: flex; align-items: baseline; gap: 22px; white-space: nowrap; }
#s01 .read i { font: 600 18px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s01 .ask { position: absolute; inset: 0; }
#s01 .read b { position: relative; min-width: 250px; font: italic var(--serif-w) 46px/1 var(--serif); color: var(--link); }
#s01 .read s { position: absolute; left: 116px; width: 280px; bottom: -10px; height: 2px; background: var(--ink2); }
#s01 .run { position: absolute; right: 34px; top: 473px; width: 196px; height: 64px; border-radius: 999px; background: var(--link); color: var(--surface); display: flex; align-items: center; justify-content: center; gap: 16px; font: 600 27px/1 "JetBrains Mono", monospace; letter-spacing: 2px; }
#s01 .run svg { width: 22px; height: 24px; fill: currentColor; }
#s01 .halo { position: absolute; right: 22px; top: 461px; width: 220px; height: 88px; border-radius: 999px; border: 3px solid var(--link); }
#s01 .q { position: absolute; left: 118px; top: 794px; font: var(--display-w) 90px/1 var(--display); color: var(--ink); white-space: nowrap; }
`,
  html(ctx) {
    const e = (s) => ctx.esc(s).replace(/"/g, "&quot;");
    return `${ctx.fig(1, "AN EXAMPLE · SMALL ENOUGH TO READ")}
<div class="ask" id="s01-g"><div class="you" id="s01-y"><i>YOU ASK</i><span id="s01-ask" data-text="Add up my receipts.">Add up my receipts.</span></div>
<svg class="ov" viewBox="0 0 1920 1080">${slip("s01-r3", "", 578, 552, { w: 148, rot: 9 })}${slip("s01-r1", 12, 222, 560, { w: 158, rot: -7 })}${slip("s01-r2", 20, 402, 548, { w: 158, rot: 2 })}</svg></div>
<div class="card" id="s01-c"><div class="h">THE AGENT WRITES</div><div class="hr" style="top:62px"></div>
${LINES.map((l, i) => `<div class="ln" style="top:${76 + i * 61}px"><i id="s01-n${i}">${i + 1}</i><span id="s01-l${i}" data-text="${e(l)}">${ctx.esc(l)}</span></div>`).join("")}
<div class="six" id="s01-six"><b data-layout-allow-overlap>6</b><span data-layout-allow-overlap>LINES</span></div>
<div class="hr" style="top:450px"></div>
<div class="read"><i>READ BY</i><b id="s01-no">nobody</b><s></s></div>
<div class="halo" id="s01-halo"></div><div class="run" id="s01-run"><svg viewBox="0 0 22 24"><path d="M2 1.5L21 12L2 22.5Z"/></svg>RUN</div></div>
<div class="q" id="s01-q">Where should it run?</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    // in the first second: the receipts drop, the question and an empty page are there
    ["#s01-r3", "#s01-r1", "#s01-r2"].forEach((id, i) => tl.fromTo($(id), { opacity: 0, y: -90 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.05 + i * 0.14));
    k.rise($("#s01-y"), S + 0.05, { y: 12, dur: 0.45 });
    // they have the screen to themselves until the agent starts to write
    tl.fromTo($("#s01-g"), { x: 552, y: 120, scale: 1.3, transformOrigin: "408px 420px" }, { x: 552, y: 96, scale: 1.34, duration: w("It") - 0.55 - S, ease: "none" }, S);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.3);
    k.typeOn($("#s01-ask"), w("ask") - 0.05, 1.5);
    const g = w("It") - 0.55;
    tl.fromTo($("#s01-g"), { x: 552, y: 96, scale: 1.34 }, { x: 0, y: 0, scale: 1, duration: 0.9, ease: "power3.inOut", immediateRender: false }, g);
    tl.fromTo($("#s01-c"), { opacity: 0, x: 220 }, { opacity: 1, x: 0, duration: 0.75, ease: "power3.out" }, g + 0.3);
    // six lines, written
    const a = w("writes") - 0.1, z = w("long") - 0.15, n = [7, 12, 2, 22, 21, 4], sum = n.reduce((p, q) => p + q, 0);
    let t = a;
    n.forEach((len, i) => {
      const d = Math.max(0.16, ((z - a) * len) / sum);
      tl.fromTo($("#s01-n" + i), { opacity: 0.35 }, { opacity: 1, duration: 0.1, ease: "none" }, t);
      k.typeOn($("#s01-l" + i), t, d);
      t += d;
    });
    k.pop($("#s01-six"), w("six") - 0.05, { from: 0.7 });
    // and ready to run
    k.pop($("#s01-run"), w("run") - 0.1, { from: 0.6 });
    k.fade($("#s01-no"), w("Nobody") - 0.05, 0.25);
    tl.fromTo($("#s01-no"), { x: -16 }, { x: 0, duration: 0.5, ease: "power3.out" }, w("Nobody") - 0.05);
    k.rise($("#s01-q"), w("where") - 0.2, { y: 24, dur: 0.6 });
    tl.fromTo($("#s01-halo"), { opacity: 0, scale: 0.9 }, { opacity: 0.8, scale: 1, duration: 0.5, ease: "power2.out" }, w("run", 1) - 0.05);
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.1, vol: 0.2 },
      { name: "keys", at: ctx.word("ask"), vol: 0.2 },
      { name: "keys", at: ctx.word("writes"), vol: 0.22 },
      { name: "keys", at: ctx.word("program"), vol: 0.22 },
      { name: "seal", at: ctx.word("run"), vol: 0.2 },
      { name: "tick", at: ctx.word("Nobody"), vol: 0.2 },
    ];
  },
};
