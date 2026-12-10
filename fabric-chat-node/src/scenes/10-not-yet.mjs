// 10 · Not yet (night). The template's README, live on GitHub (signed out, 11 Dec 2026,
// assets/captures/gh-limits@2x.png): "What to know before relying on it" and "Not built
// yet". On "stand-in" the bullet "It has run on machines standing in for servers, not yet on
// two real ones." is ringed (README.md:218); on "leave" the first thing not built yet is
// underlined, "Leaving a shared workspace, or adding a company to one." (README.md:222).

import { mount } from "./_mount.mjs";

// gh-limits 1x pixels (1600 wide): the README column only
const CROP = { x: 205, y: 226, w: 875, h: 556 };
const M = { x: 150, y: 214, w: 1000 };
const LX = 1196;

export default {
  id: "10",
  css: `
#s10 .rig { position: absolute; inset: 0; }
#s10 .callouts .ul { stroke-width: 3; }
#s10 .lab { left: ${LX}px; }
`,
  html(ctx) {
    const m = mount(ctx, "gh-limits@2x.png", CROP, M, { id: "s10-m" });
    const { X, Y } = m;
    const r = [X(250), Y(494), X(1068), Y(550)];
    const rym = Math.round((r[1] + r[3]) / 2);
    const uy = Y(652);
    return `${ctx.fig(6, "THE README · WHAT TO KNOW BEFORE RELYING ON IT · LIVE, 11 DEC 2026")}
<div class="rig" id="s10-rig">${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s10-rr" x="${r[0]}" y="${r[1]}" width="${r[2] - r[0]}" height="${r[3] - r[1]}" rx="9"/>
  <path pathLength="100" id="s10-rl" d="M${r[2] + 4} ${rym}H${LX - 14}"/>
  <path pathLength="100" class="ul" id="s10-ul" d="M${X(256)} ${uy}H${X(679)}"/>
  <path pathLength="100" id="s10-ll" d="M${X(690)} ${uy - 9}H${LX - 14}"/>
</svg>
<div class="callout-label lab" id="s10-nr" style="top:${rym - 18}px">not yet on two real servers</div>
<div class="callout-label lab" id="s10-nl" style="top:${uy - 27}px">not built yet</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s10-m"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.03);
    const rig = $("#s10-rig");
    tl.fromTo(rig, { scale: 1.04, transformOrigin: "30% 62%" }, { scale: 1, duration: 1.4, ease: "power3.inOut" }, S);
    tl.fromTo(rig, { scale: 1 }, { scale: 1.012, duration: Math.max(0.2, T - 1.4), ease: "none", immediateRender: false }, S + 1.4);
    const st = k.word(seg, "stand-in");
    k.draw([$("#s10-rr")], st - 0.3, 0.7, 0, "power2.inOut");
    k.draw([$("#s10-rl")], st + 0.35, 0.4, 0, "power2.out");
    k.rise($("#s10-nr"), st + 0.55, { y: 8, dur: 0.5 });
    const lv = k.word(seg, "leave");
    k.draw([$("#s10-ul")], lv - 0.3, 0.6, 0, "power2.inOut");
    k.draw([$("#s10-ll")], lv + 0.25, 0.4, 0, "power2.out");
    k.rise($("#s10-nl"), lv + 0.45, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("stand-in") - 0.3, vol: 0.12 }];
  },
};
