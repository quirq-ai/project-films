// 12 · On the web (night). The live web build (10 Dec 2026, tick 3131, round 2) runs offline:
// the page starts the game with no arguments, so main.gd picks offline mode (index.html
// GODOT_CONFIG args [], main.gd:41-51), You against Bot Tide (offline.gd:27-33). The game's
// own readout comes up in a loupe on "offline" and its tick is underlined on "tick"; Bot Tide
// is ringed on "Bot"; on "frame" the 22-byte frame offline.gd still builds every tick
// (offline.gd:54-77, sim.gd:96-97) draws on beside it.

import { mount, badge, CALLOUT_CSS } from "./_mount.mjs";

const CROP = { x: 170, y: 190, w: 1280, h: 770 };
const M = { x: 120, y: 226, w: 1060 };
const RCROP = { x: 1522, y: 4, w: 74, h: 30 };
const RM = { x: 1240, y: 270, w: 370 };

export default {
  id: "12",
  css: CALLOUT_CSS("s12") + `
#s12 .ul { background: #a9c2ff; }
#s12 .fs rect { stroke-width: 2; }
#s12 .fs text { fill: var(--muted); stroke: none; font: 400 14px "JetBrains Mono", monospace; letter-spacing: 2px; }
`,
  html(ctx) {
    const m = mount(ctx, "a-w2@2x.png", CROP, M, { id: "s12-m" });
    const r = mount(ctx, "a-w2@2x.png", RCROP, RM, { id: "s12-r", cls: "loupe" });
    const { X, Y } = m;
    const tide = { x: X(833), y: Y(482) };
    // the frame strip: 1 flags byte, 4 slots of 3, 3 drones of 3
    const fx = 1240, fy = 600, cw = 19, ch = 34;
    let x = fx, cells = "";
    for (let i = 0; i < 22; i++) {
      if (i === 1 || i === 13) x += 10;
      cells += `<rect pathLength="100" x="${x}" y="${fy}" width="${cw}" height="${ch}" rx="3"/>`;
      x += cw;
    }
    const u = (x0, x1, y) => `left:${r.X(x0)}px;top:${r.Y(y)}px;width:${r.X(x1) - r.X(x0)}px`;
    return `${ctx.fig(8, "ON THE WEB · LIVE, 10 DEC 2026")}
<div class="rig" id="s12-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <circle pathLength="100" class="cl" id="s12-c1" cx="${tide.x}" cy="${tide.y}" r="40"/>
  ${badge("s12-b1", 1, tide.x + 36, tide.y - 36)}
</svg>
</div>
<div class="mcap" id="s12-rc" style="left:${RM.x}px;top:238px">THE GAME'S OWN READOUT</div>
${r.html}
<div class="ul" id="s12-u1" style="${u(1567, 1591, 18.5)}"></div>
<div class="ul" id="s12-u2" style="${u(1530, 1563, 31)}"></div>
<div class="li" id="s12-i1" style="left:${RM.x}px;top:466px"><b>1</b><span>Bot Tide, run on this machine</span></div>
<div class="mcap" id="s12-fc" style="left:${fx}px;top:566px">EVERY TICK, ONE FRAME · 22 B</div>
<svg class="callouts fs" id="s12-fs" viewBox="0 0 1920 1080" width="1920" height="1080">${cells}</svg>
<div class="mcap" id="s12-fl" style="left:${fx}px;top:${fy + ch + 22}px">1 + 4 × 3 + 3 × 3 BYTES</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s12-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s12-rig"), { scale: 1, transformOrigin: "45% 50%" }, { scale: 1.016, duration: T, ease: "none" }, S);
    const off = k.word(seg, "offline");
    k.rise($("#s12-rc"), off - 0.45, { y: 8, dur: 0.45 });
    tl.fromTo($("#s12-r"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, off - 0.4);
    k.strike($("#s12-u1"), off + 0.1, 0.4, 0);
    const bot = k.word(seg, "Bot") - 0.15;
    k.draw([$("#s12-c1")], bot, 0.55, 0, "power2.out");
    tl.fromTo($("#s12-b1"), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)" }, bot + 0.25);
    k.rise($("#s12-i1"), bot + 0.15, { y: 10, dur: 0.45 });
    const fr = k.word(seg, "frame") - 0.2;
    k.rise($("#s12-fc"), fr, { y: 8, dur: 0.45 });
    k.draw(Array.from(el.querySelectorAll("#s12-fs rect")), fr + 0.1, 0.35, 0.9, "power2.out");
    k.fade($("#s12-fl"), fr + 0.8, 0.5);
    k.strike($("#s12-u2"), k.word(seg, "tick") - 0.1, 0.45, 0);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("tick") - 0.05, vol: 0.2 }];
  },
};
