// 06 · Round over. The live game at tick 2674 (10 Dec 2026): 45 seconds into a three-minute
// round, a core drops into your pocket (the orange burst) and the round ends, so that was your
// last life (sim.gd:325-341 ends a round early only when one player is left); the game's own
// banner names the winner. The round clock comes up in a loupe on "three minutes", from the
// same session at tick 1968 (it counts down from 3:00: 2:27 left after 32.8 s), and its time is
// underlined on "time". Numbered callouts on "last" and "wins"; the margin keeps them.

import { mount, badge, CALLOUT_CSS } from "./_mount.mjs";

const CROP = { x: 150, y: 200, w: 1350, h: 760 };
const M = { x: 120, y: 226, w: 1060 };
const CCROP = { x: 742, y: 4, w: 116, h: 24 };
const CM = { x: 1240, y: 282, w: 420 };

export default {
  id: "06",
  css: CALLOUT_CSS("s06") + `
#s06 .ul { background: #a9c2ff; }
`,
  html(ctx) {
    const m = mount(ctx, "a-o3@2x.png", CROP, M, { id: "s06-m" });
    const c = mount(ctx, "a-o1@2x.png", CCROP, CM, { id: "s06-c", cls: "loupe" });
    const { X, Y, s } = m;
    const burst = { x: X(300), y: Y(815), rx: Math.round(135 * s), ry: Math.round(88 * s) };
    const ban = [X(668), Y(462), X(932), Y(498)];
    const items = ["your last life goes", "Bot Tide, the last one standing"];
    return `${ctx.fig(3, "ROUND OVER · LIVE, 10 DEC 2026")}
<div class="rig" id="s06-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" class="cl" id="s06-c1" cx="${burst.x}" cy="${burst.y}" rx="${burst.rx}" ry="${burst.ry}"/>
  <rect pathLength="100" class="cl" id="s06-c2" x="${ban[0]}" y="${ban[1]}" width="${ban[2] - ban[0]}" height="${ban[3] - ban[1]}" rx="10"/>
  ${badge("s06-b1", 1, burst.x + Math.round(burst.rx * 0.74), burst.y - Math.round(burst.ry * 0.74))}
  ${badge("s06-b2", 2, ban[2] + 4, ban[1] - 6)}
</svg>
</div>
<div class="mcap" id="s06-cc" style="left:${CM.x}px;top:250px">THE ROUND CLOCK, AT TICK 1968</div>
${c.html}
<div class="ul" id="s06-u" style="left:${c.X(821)}px;top:${c.Y(23.5)}px;width:${c.X(851) - c.X(821)}px"></div>
${items.map((t, i) => `<div class="li" id="s06-i${i + 1}" style="left:${CM.x}px;top:${440 + i * 68}px"><b>${i + 1}</b><span>${ctx.esc(t)}</span></div>`).join("\n")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s06-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s06-rig"), { scale: 1, transformOrigin: "30% 50%" }, { scale: 1.016, duration: T, ease: "none" }, S);
    const three = k.word(seg, "three") - 0.15;
    k.rise($("#s06-cc"), three, { y: 8, dur: 0.45 });
    tl.fromTo($("#s06-c"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, three + 0.05);
    const beats = [[k.word(seg, "last") - 0.15, 1], [k.word(seg, "wins") - 0.15, 2]];
    for (const [t, n] of beats) {
      k.draw([$(`#s06-c${n}`)], t, 0.55, 0, "power2.out");
      tl.fromTo($(`#s06-b${n}`), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)" }, t + 0.25);
      k.rise($(`#s06-i${n}`), t + 0.15, { y: 10, dur: 0.45 });
    }
    k.strike($("#s06-u"), k.word(seg, "time") - 0.1, 0.45, 0);
  },
  sfx(ctx) {
    return [{ name: "bell", at: ctx.word("wins") - 0.05, vol: 0.16 }];
  },
};
