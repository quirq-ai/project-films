// 02 · Open World. The name and the promise. The portfolio screenshot again, smaller, on the
// right; on "foot" a ring finds the player (the green hood), on "truck" an arc finds the truck
// at the frame's right edge. On "Godot" the stack from README.md:4 settles under the pills.

import { still, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 960, y: 250, w: 850 };

export default {
  id: "02",
  css: CALLOUT_CSS("s02") + `
#s02 .callouts { position: absolute; left: 0; top: 0; overflow: visible; }
#s02 .name { position: absolute; left: 120px; top: 300px; font: var(--display-w) 132px/1 var(--display); color: var(--ink); letter-spacing: -0.01em; white-space: nowrap; }
#s02 .tag { position: absolute; left: 124px; top: 462px; font: italic var(--serif-w) 44px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
#s02 .pills { position: absolute; left: 120px; top: 562px; display: flex; gap: 18px; }
#s02 .pill { display: inline-flex; align-items: center; gap: 12px; padding: 12px 24px 12px 20px; border: 2px solid var(--link); border-radius: 999px; font: 500 21px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--link); background: var(--surface); white-space: nowrap; }
#s02 .pill svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s02 .stack { position: absolute; left: 124px; top: 676px; }
#s02 .stack .lab { font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s02 .stack .main { margin-top: 14px; font: 500 26px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink); }
#s02 .stack .rest { margin-top: 12px; font: 400 19px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); }
#s02 .lb { top: 752px; }
`,
  html(ctx) {
    const m = still(ctx, { x: 0, y: 0, w: 1000, h: 563 }, M, { id: "s02-m" });
    // the player: x 436 to 559, y 187 to 405 in the file
    const pcx = m.X(497), pcy = m.Y(296), prx = 70 * m.s, pry = 122 * m.s;
    // the truck, cut by the frame's right edge: x 923 to 1000, y 233 to 301
    const tx = m.X(918), ty0 = m.Y(226), ty1 = m.Y(306), tr = m.X(1000);
    const bottom = M.y + Math.round(563 * m.s);
    const foot = `<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="2.4"/><path d="M12 8v7M12 15l-3.5 6M12 15l3.5 6M7.5 11.5h9"/></svg>`;
    const truck = `<svg viewBox="0 0 24 24"><path d="M2.5 16.5V9.5h11v7M13.5 11.5h4.5l3.5 3.5v1.5"/><circle cx="7" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/></svg>`;
    return `${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" class="cw" id="s02-c1" cx="${pcx}" cy="${pcy}" rx="${prx.toFixed(1)}" ry="${pry.toFixed(1)}"/>
  <path pathLength="100" class="cp" id="s02-l1" d="M${pcx} ${Math.round(pcy + pry)}V${bottom + 6}"/>
  <path pathLength="100" class="cw" id="s02-c2" d="M${tr} ${ty0}H${tx + 18}Q${tx} ${ty0} ${tx} ${ty0 + 18}V${ty1 - 18}Q${tx} ${ty1} ${tx + 18} ${ty1}H${tr}"/>
  <path pathLength="100" class="cp" id="s02-l2" d="M${tx + 30} ${ty1}V${bottom + 6}"/>
</svg>
<div class="callout-label lb" id="s02-t1" style="left:${pcx - 70}px">on foot</div>
<div class="callout-label lb" id="s02-t2" style="right:${1920 - (tx + 64)}px">the truck</div>
<div class="name" id="s02-name">Open World</div>
<div class="tag" id="s02-tag">an island to explore</div>
<div class="pills"><div class="pill" id="s02-p1">${foot}ON FOOT</div><div class="pill" id="s02-p2">${truck}IN A 4x4 TRUCK</div></div>
<div class="stack" id="s02-stack"><div class="lab">MADE WITH</div><div class="main">GODOT 4.7.2</div><div class="rest">TERRAIN3D · JOLT PHYSICS · EFFEKSEER · RECAST</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo($("s02-m"), { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("s02-m-cam"), { scale: 1.06, transformOrigin: "50% 55%" }, { scale: 1, duration: T, ease: "none" }, S);
    const open = k.word(seg, "Open");
    k.rise($("s02-name"), open - 0.15, { y: 22, dur: 0.8 });
    k.rise($("s02-tag"), k.word(seg, "island") - 0.12, { y: 14, dur: 0.7 });
    const foot = k.word(seg, "foot");
    k.rise($("s02-p1"), foot - 0.15, { y: 12, dur: 0.55 });
    k.draw([$("s02-c1")], foot - 0.1, 0.5, 0, "power2.inOut");
    k.draw([$("s02-l1")], foot + 0.3, 0.3, 0, "power2.out");
    k.rise($("s02-t1"), foot + 0.45, { y: 8, dur: 0.45 });
    const truck = k.word(seg, "truck");
    k.rise($("s02-p2"), k.word(seg, "four-by-four") - 0.1, { y: 12, dur: 0.55 });
    k.draw([$("s02-c2")], truck - 0.25, 0.5, 0, "power2.inOut");
    k.draw([$("s02-l2")], truck + 0.15, 0.3, 0, "power2.out");
    k.rise($("s02-t2"), truck + 0.3, { y: 8, dur: 0.45 });
    k.rise($("s02-stack"), k.word(seg, "Godot") - 0.15, { y: 12, dur: 0.7 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("foot") - 0.1, vol: 0.12 },
      { name: "tick", at: ctx.word("four-by-four") - 0.05, vol: 0.12 },
    ];
  },
};
