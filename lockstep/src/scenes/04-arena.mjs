// 04 · The arena. The live game from above (10 Dec 2026, tick 1968, round 1): You (orange)
// against Bot Tide (blue). Numbered callouts land on the words and a list in the margin keeps
// them: your ball on "ball", the two corner pockets on "corner" and "pocket" (yours orange,
// Bot Tide's blue; arena.gd:14-16), a core on "core", and on "costs" the burst a goal leaves
// in the pocket owner's colour (view.gd:340-348), one life gone (sim.gd:311-315).

import { mount, badge, CALLOUT_CSS } from "./_mount.mjs";

const CROP = { x: 40, y: 150, w: 1440, h: 810 };
const M = { x: 120, y: 226, w: 1100 };

export default {
  id: "04",
  css: CALLOUT_CSS("s04"),
  html(ctx) {
    const m = mount(ctx, "a-o1@2x.png", CROP, M, { id: "s04-m" });
    const { X, Y, s } = m;
    const you = { x: X(1190), y: Y(425) };
    const p1 = { x: X(325), y: Y(440), rx: Math.round(62 * s), ry: Math.round(46 * s) };
    const p2 = { x: X(1345), y: Y(508), rx: Math.round(96 * s), ry: Math.round(58 * s) };
    const core = { x: X(757), y: Y(458) };
    const burst = { x: X(185), y: Y(505), rx: Math.round(140 * s), ry: Math.round(215 * s) };
    const items = ["your ball", "a pocket each, yours and Bot Tide's", "a core", "one dropped in: a life gone"];
    return `${ctx.fig(1, "THE ARENA · LIVE, 10 DEC 2026")}
<div class="rig" id="s04-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <circle pathLength="100" class="cl" id="s04-c1" cx="${you.x}" cy="${you.y}" r="27"/>
  <ellipse pathLength="100" class="cl" id="s04-c2a" cx="${p1.x}" cy="${p1.y}" rx="${p1.rx}" ry="${p1.ry}"/>
  <ellipse pathLength="100" class="cl" id="s04-c2b" cx="${p2.x}" cy="${p2.y}" rx="${p2.rx}" ry="${p2.ry}"/>
  <circle pathLength="100" class="cl" id="s04-c3" cx="${core.x}" cy="${core.y}" r="30"/>
  <ellipse pathLength="100" class="cl" id="s04-c4" cx="${burst.x}" cy="${burst.y}" rx="${burst.rx}" ry="${burst.ry}"/>
  ${badge("s04-b1", 1, you.x + 30, you.y - 32)}
  ${badge("s04-b2a", 2, p1.x + p1.rx + 4, p1.y - p1.ry - 4)}
  ${badge("s04-b2b", 2, p2.x - p2.rx + 6, p2.y - p2.ry - 4)}
  ${badge("s04-b3", 3, core.x + 32, core.y - 32)}
  ${badge("s04-b4", 4, burst.x + Math.round(burst.rx * 0.72), burst.y + Math.round(burst.ry * 0.72))}
</svg>
</div>
${items.map((t, i) => `<div class="li" id="s04-i${i + 1}" style="left:1272px;top:${300 + i * 68}px"><b>${i + 1}</b><span>${ctx.esc(t)}</span></div>`).join("\n")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s04-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s04-rig"), { scale: 1, transformOrigin: "32% 45%" }, { scale: 1.018, duration: T, ease: "none" }, S);
    const beats = [
      [k.word(seg, "ball") - 0.15, ["#s04-c1"], ["#s04-b1"], 1],
      [k.word(seg, "corner") - 0.15, ["#s04-c2a"], ["#s04-b2a"], 2],
      [k.word(seg, "pocket") - 0.1, ["#s04-c2b"], ["#s04-b2b"], 0],
      [k.word(seg, "core") - 0.15, ["#s04-c3"], ["#s04-b3"], 3],
      [k.word(seg, "costs") - 0.2, ["#s04-c4"], ["#s04-b4"], 4],
    ];
    for (const [t, rings, badges, li] of beats) {
      k.draw(rings.map((r) => $(r)), t, 0.55, 0, "power2.out");
      tl.fromTo(badges.map((b) => $(b)), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)" }, t + 0.25);
      if (li) k.rise($(`#s04-i${li}`), t + 0.15, { y: 10, dur: 0.45 });
    }
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("costs") - 0.05, vol: 0.2 }];
  },
};
