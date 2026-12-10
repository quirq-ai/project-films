// 04 · Starts empty (FIG. 1). The live hub at data.quirq.dev, looked at without signing in on
// 10 Dec 2026: 0 members, 0 agents, 0 projects, 0 B stored (FACTS.md). Callouts land on the
// words: the sidebar's "The team's hub" on "team", the empty counts on "empty", and the dock's
// Sign in (a second crop of the same capture) on "sign": the first to sign in owns the hub
// (module/src/index.ts:527-538).

import { mount } from "./_mount.mjs";

const CROP = { x: 0, y: 0, w: 1260, h: 490 };
const M = { x: 560, y: 230, w: 1240 };
const DOCK = { x: 588, y: 908, w: 364, h: 84 };
const MD = { x: 560, y: 746, w: 420 };

export default {
  id: "04",
  css: `
#s04 .callout-label.l { right: 1390px; text-align: right; }
#s04 .callout-label.r { left: 1012px; }
`,
  html(ctx) {
    const m = mount(ctx, "live-hub-empty@2x.png", CROP, M, { id: "s04-m" });
    const d = mount(ctx, "live-hub-empty@2x.png", DOCK, MD, { id: "s04-d" });
    const { X, Y } = m;
    const team = { cx: X(100), cy: Y(41), rx: Math.round(58 * m.s), ry: Math.round(16 * m.s) };
    const empty = { cx: X(516), cy: Y(126), rx: Math.round(156 * m.s), ry: Math.round(17 * m.s) };
    const sign = { cx: d.X(913), cy: d.Y(946), rx: Math.round(34 * d.s), ry: Math.round(36 * d.s) };
    const lx = 542;
    return `${ctx.fig(1, "A NEW HUB · DATA.QUIRQ.DEV, LIVE · 10 DEC 2026")}
<div class="rig" id="s04-rig" style="position:absolute;inset:0">
${m.html}
${d.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" id="s04-c1" cx="${team.cx}" cy="${team.cy}" rx="${team.rx}" ry="${team.ry}"/>
  <path pathLength="100" id="s04-l1" d="M${team.cx - team.rx - 4} ${team.cy}L${lx} ${team.cy}"/>
  <ellipse pathLength="100" id="s04-c2" cx="${empty.cx}" cy="${empty.cy}" rx="${empty.rx}" ry="${empty.ry}"/>
  <path pathLength="100" id="s04-l2" d="M${empty.cx - empty.rx - 4} ${empty.cy}L${empty.cx - empty.rx - 38} 392L${lx} 392"/>
  <ellipse pathLength="100" id="s04-c3" cx="${sign.cx}" cy="${sign.cy}" rx="${sign.rx}" ry="${sign.ry}"/>
  <path pathLength="100" id="s04-l3" d="M${sign.cx + sign.rx + 4} ${sign.cy}L998 ${sign.cy}"/>
</svg>
<div class="callout-label l" id="s04-t1" style="top:${team.cy - 20}px">one team, one hub</div>
<div class="callout-label l" id="s04-t2" style="top:${392 - 20}px">a new hub: empty</div>
<div class="callout-label r" id="s04-t3" style="top:${Math.round(sign.cy) - 20}px">the first to sign in owns it</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s04-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s04-d"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.35);
    tl.fromTo($("#s04-rig"), { scale: 1, transformOrigin: "60% 45%" }, { scale: 1.015, duration: T, ease: "none" }, S);
    const beats = [["team", 1], ["empty", 2], ["sign", 3]];
    for (const [w, i] of beats) {
      const t = k.word(seg, w) - 0.15;
      k.draw([$(`#s04-c${i}`)], t, 0.6, 0, "power2.inOut");
      k.draw([$(`#s04-l${i}`)], t + 0.35, 0.4, 0, "power2.out");
      k.rise($(`#s04-t${i}`), t + 0.55, { y: 10, dur: 0.5 });
    }
  },
};
