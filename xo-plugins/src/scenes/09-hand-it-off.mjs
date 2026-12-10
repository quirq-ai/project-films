// 09 · Hand it off. The handoff plate (FACTS.md "F09"), from the agents-hub skill: the skill's
// seven calls draw from the start (the HUD reads HUB CALLS 7); Claude Code on "Ask"; the start
// call, with the skill's own example task (EXAMPLE), on "run"; your hub on "hub"; the task, a
// chat, on "task"; its own sandbox on "sandbox"; the read, later, on "reads"; the result, in
// the accent, on "result". The start and read rows of the table light up with their calls.

import { PL } from "./_mount.mjs";

export default {
  id: "09",
  css: `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .plate-svg .K { color: var(--ink); }
#s09 .plate-svg .K text { fill: var(--ink2); }
#s09 .plate-svg .K-7 { color: var(--link); }
#s09 .plate-svg .K-7 text { fill: var(--link); }
#s09 .hl { position: absolute; height: 2.6px; background: var(--link); transform-origin: 0 50%; }
`,
  html(ctx) {
    // the start and read rows of the calls table (plate x from 700, rows at y 664 and 720),
    // inside the plate's box so they move with it
    const p = (v) => Math.round(v * PL.s);
    const row = (id, y, x1) => `<div class="hl" id="${id}" style="left:${p(700)}px;top:${p(y + 8)}px;width:${p(x1) - p(700)}px"></div>`;
    return `${ctx.fig(5, "HAND A TASK OFF · THE agents-hub SKILL")}
<div class="pw" id="s09-pw">${ctx.plate("handoff")}${row("s09-h0", 664, 1084)}${row("s09-h2", 720, 1118)}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.4, lblSpan: 1.2 });
    tl.fromTo($("#s09-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "Ask") - 0.1,
      2: k.word(seg, "run") - 0.1,
      3: k.word(seg, "hub") - 0.15,
      4: k.word(seg, "task") - 0.1,
      5: k.word(seg, "sandbox") - 0.15,
      6: k.word(seg, "reads") - 0.15,
      7: k.word(seg, "result") - 0.05,
    };
    for (const n of [1, 2, 3, 4, 5, 6, 7]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line,ellipse"));
      if (strokes.length) k.draw(strokes, at[n], n === 3 ? 0.6 : 0.45, n === 4 || n === 5 ? 0.3 : 0.12, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.05 }, at[n] + 0.15);
    }
    k.strike($("#s09-h0"), at[2] + 0.2, 0.4, 0);
    k.strike($("#s09-h2"), at[6] + 0.2, 0.4, 0);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("run"), vol: 0.12 },
      { name: "tick", at: ctx.word("sandbox"), vol: 0.12 },
      { name: "bell", at: ctx.word("result"), vol: 0.13 },
    ];
  },
};
