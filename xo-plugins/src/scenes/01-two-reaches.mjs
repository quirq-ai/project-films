// 01 · Two reaches. The hook: the reach plate (FACTS.md "F05" and "F09", README.md:37-43) draws
// as the line names its parts. Claude Code with the xo plugin from the first frame; Launchpad and your apps,
// through XO's MCP server, on "manage"; a coding task handed off on "hand"; your own Agents Hub,
// where the task is a chat with its own sandbox, on "Agents"; check back later, in the accent,
// on "check". The HUD opens on PLUGINS 2 (the marketplace's two plugins).

import { PL } from "./_mount.mjs";

export default {
  id: "01",
  css: `
#s01 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s01 .plate-svg .K { color: var(--ink); }
#s01 .plate-svg .K text { fill: var(--ink2); }
#s01 .plate-svg .K-5 { color: var(--link); }
#s01 .plate-svg .K-5 text { fill: var(--link); }
`,
  html(ctx) {
    return `<div class="pw" id="s01-pw">${ctx.plate("reach")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.3 });
    tl.fromTo(el.querySelector("#s01-pw"), { scale: 1.035, transformOrigin: "50% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: S + 0.12,
      2: k.word(seg, "manage") - 0.12,
      3: k.word(seg, "hand") - 0.12,
      4: k.word(seg, "Agents") - 0.15,
      5: k.word(seg, "check") - 0.1,
    };
    for (const n of [1, 2, 3, 4, 5]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line,ellipse"));
      const big = n === 2 || n === 4;
      if (strokes.length) k.draw(strokes, at[n], big ? 0.6 : 0.5, big ? 0.35 : 0.2, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.06 }, at[n] + 0.18);
    }
    // the cursor in the terminal blinks while the reaches draw
    const cur = svg.querySelector(".K-1 rect:nth-of-type(2)");
    if (cur) for (let t = at[1] + 0.9; t < S + T - 0.4; t += 1.0) tl.to(cur, { opacity: 0, duration: 0.01, ease: "none", repeat: 1, yoyo: true, repeatDelay: 0.48 }, t);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("manage") - 0.05, vol: 0.12 },
      { name: "tick", at: ctx.word("hand") - 0.05, vol: 0.12 },
      { name: "tick", at: ctx.word("Agents") - 0.05, vol: 0.12 },
      { name: "bell", at: ctx.word("check") - 0.02, vol: 0.14 },
    ];
  },
};
