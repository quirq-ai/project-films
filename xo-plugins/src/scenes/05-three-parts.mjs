// 05 · Three parts. The anatomy plate (FACTS.md "F05"): the folder plugins/xo/ draws from the
// start; the brace and 3 PARTS, in the accent, on "three"; XO's MCP server (its .mcp.json, type
// http, https://app.xo.builders/mcp) on "XO's", the HUD counting PARTS 1; its tools, in the
// accent, on "tools"; the launchpad skill on "launchpad" (PARTS 2), the agents-hub skill on
// "agents-hub" (PARTS 3).

import { PL } from "./_mount.mjs";

export default {
  id: "05",
  css: `
#s05 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s05 .plate-svg .K { color: var(--ink); }
#s05 .plate-svg .K text { fill: var(--ink2); }
#s05 .plate-svg .K-0, #s05 .plate-svg .K-2 { color: var(--link); }
#s05 .plate-svg .K-0 text, #s05 .plate-svg .K-2 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(2, "INSIDE A PLUGIN · plugins/xo/ IN THE REPO")}
<div class="pw" id="s05-pw">${ctx.plate("anatomy")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.45, lblSpan: 1.0 });
    tl.fromTo(el.querySelector("#s05-pw"), { scale: 1.02, transformOrigin: "40% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      0: k.word(seg, "three") - 0.1,
      1: k.word(seg, "XO's") - 0.05,
      2: k.word(seg, "tools") - 0.1,
      3: k.word(seg, "launchpad") - 0.15,
      4: k.word(seg, "agents-hub") - 0.15,
    };
    for (const n of [0, 1, 2, 3, 4]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line,ellipse"));
      if (strokes.length) k.draw(strokes, at[n], 0.5, n === 1 ? 0.3 : 0.15, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.06 }, at[n] + 0.15);
    }
    k.counter(at[1] + 0.1, "PARTS", 1, 0.3);
    k.counter(at[3] + 0.1, "PARTS", 2, 0.3);
    k.counter(at[4] + 0.1, "PARTS", 3, 0.3);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("XO's"), vol: 0.12 },
      { name: "tick", at: ctx.word("launchpad") - 0.05, vol: 0.12 },
      { name: "tick", at: ctx.word("agents-hub") - 0.05, vol: 0.12 },
    ];
  },
};
