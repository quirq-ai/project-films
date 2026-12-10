// 02 · How a Tree Eats Air. The name lands on "How", the promise under it, beside the live app
// at year 10, noon (10 Dec 2026). Callouts on the words: the leaf panel on "leaf", the trunk
// on "wood" (the app's own phrase for where the carbon ends up: carbon locked in wood).

import { still, CALLOUT_CSS } from "./_kit.mjs";

// app-y10@2x.png, page y 0 to 815 (file y 0 to 1630), shown 1030 wide
const M = { x: 770, y: 250, w: 1030 };
const PX = (x) => Math.round(M.x + x * (1030 / 1600)), PY = (y) => Math.round(M.y + y * (1030 / 1600));

export default {
  id: "02",
  css: CALLOUT_CSS("s02") + `
#s02 .rig { position: absolute; inset: 0; }
#s02 .nm { position: absolute; left: 120px; top: 206px; font: var(--display-w) 118px/0.98 var(--display); color: var(--ink); }
#s02 .nm div { display: block; white-space: nowrap; }
#s02 .rule { position: absolute; left: 124px; top: 466px; width: 380px; height: 2px; background: var(--ink); transform-origin: 0 50%; }
#s02 .promise { position: absolute; left: 122px; top: 488px; font: italic var(--serif-w) 34px/1.25 var(--serif); color: var(--ink2); white-space: nowrap; }
#s02 .callout-label.c { transform: translateX(-50%); }
`,
  html(ctx) {
    const m = still(ctx, "app-y10@2x.png", { w: 3200, h: 2000 }, { x: 0, y: 0, w: 3200, h: 1630 }, M, { id: "s02-m" });
    // the leaf panel, page x 0 to 352, y 128 to 815; the trunk, page x 789 to 826, y 502 to 661
    const lf = { x: PX(4), y: PY(132), w: PX(348) - PX(4), h: PY(811) - PY(132) };
    const lx = lf.x + Math.round(lf.w / 2), bot = M.y + m.h;
    const tr = { cx: PX(808), cy: PY(585), rx: 30, ry: 70 };
    return `<div class="nm" id="s02-nm"><div id="s02-n1" data-layout-allow-overlap>How a Tree</div><div id="s02-n2" data-layout-allow-overlap>Eats Air</div></div>
<div class="rule" id="s02-rule"></div>
<div class="promise" id="s02-promise">A carbon and oxygen simulation<br>of a growing tree.</div>
<div class="rig" id="s02-rig">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cl" id="s02-c1" x="${lf.x}" y="${lf.y}" width="${lf.w}" height="${lf.h}" rx="10"/>
  <path pathLength="100" class="cp" id="s02-l1" d="M${lx} ${bot + 6}V${bot + 40}"/>
  <ellipse pathLength="100" class="cl" id="s02-c2" cx="${tr.cx}" cy="${tr.cy}" rx="${tr.rx}" ry="${tr.ry}"/>
  <path pathLength="100" class="cl" id="s02-l2a" d="M${tr.cx} ${tr.cy + tr.ry + 6}V${bot}"/>
  <path pathLength="100" class="cp" id="s02-l2b" d="M${tr.cx} ${bot + 6}V${bot + 40}"/>
</svg>
<div class="callout-label c" id="s02-t1" style="left:${lx}px;top:${bot + 46}px">the leaf</div>
<div class="callout-label c" id="s02-t2" style="left:${tr.cx}px;top:${bot + 46}px">carbon locked in wood</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s02-m"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.04);
    tl.fromTo($("#s02-rig"), { scale: 1, transformOrigin: "60% 45%" }, { scale: 1.014, duration: T, ease: "none" }, S);
    const g = k.word(seg, "How");
    k.rise([$("#s02-n1"), $("#s02-n2")], g - 0.3, { y: 26, dur: 0.8, stagger: 0.16 });
    k.strike($("#s02-rule"), k.word(seg, "Air") - 0.05, 0.7);
    k.rise($("#s02-promise"), k.word(seg, "Air") + 0.3, { y: 12, dur: 0.7 });
    // "a leaf": the leaf panel; "into wood": the trunk
    const t1 = k.word(seg, "leaf") - 0.15;
    k.draw([$("#s02-c1")], t1, 0.55, 0, "power2.inOut");
    k.draw([$("#s02-l1")], t1 + 0.4, 0.2, 0, "power2.out");
    k.rise($("#s02-t1"), t1 + 0.5, { y: 8, dur: 0.5 });
    const t2 = k.word(seg, "wood") - 0.2;
    k.draw([$("#s02-c2")], t2, 0.5, 0, "power2.inOut");
    k.draw([$("#s02-l2a")], t2 + 0.3, 0.3, 0, "power2.out");
    k.draw([$("#s02-l2b")], t2 + 0.55, 0.15, 0, "power2.out");
    k.rise($("#s02-t2"), t2 + 0.62, { y: 8, dur: 0.5 });
  },
};
