// 11 · Delivered (night). The channel's output, the simulator, live from its public raw URL
// on the hub (live-sim-failure, 10 Dec 2026): the Line failure scenario at 19.7 s, after the
// Stern line let go at 15 s (sim:68). Left, the page's header and 3D view; right, its Line
// Watch and fender readout, larger. Rings land on what the narrator names: the tanker, the
// "6 DOF · FIXED STEP" pill (sim:9), the live kN column, the fender line (F1 to F4) and the
// two places the page says BROKEN (sim:117).

import { mount } from "./_mount.mjs";

const LC = { x: 0, y: 0, w: 1180, h: 720 };
const LM = { x: 150, y: 236, w: 1040 };
const RC = { x: 1305, y: 315, w: 290, h: 280 };
const RM = { x: 1250, y: 236, w: 560 };

export default {
  id: "11",
  css: `
#s11 .callouts .b { stroke-width: 2.6; }
`,
  html(ctx) {
    const l = mount(ctx, "live-sim-failure@2x.png", LC, LM, { id: "s11-l" });
    const r = mount(ctx, "live-sim-failure@2x.png", RC, RM, { id: "s11-r" });
    const box = (id, m, x1, y1, x2, y2, pad = 6, cls = "") =>
      `<rect class="${cls}" id="${id}" x="${m.X(x1) - pad}" y="${m.Y(y1) - pad}" width="${m.X(x2) - m.X(x1) + 2 * pad}" height="${m.Y(y2) - m.Y(y1) + 2 * pad}" rx="${Math.min(14, pad + 6)}" pathLength="100"/>`;
    const cx = l.X(688), cy = l.Y(395);
    return `${ctx.fig(7, "THE DELIVERED OUTPUT · output/index.html, LIVE ON THE HUB")}
${l.html}
${r.html}
<svg class="callouts" viewBox="0 0 1920 1080">
  <ellipse id="s11-ship" cx="${cx}" cy="${cy}" rx="224" ry="76" transform="rotate(29 ${cx} ${cy})" pathLength="100"/>
  ${box("s11-dof", l, 356, 20, 481, 46, 5)}
  ${box("s11-kn", r, 1418, 345, 1450, 520, 6)}
  ${box("s11-f", r, 1311, 536, 1590, 590, 6)}
  ${box("s11-brk", r, 1536, 371, 1590, 389, 6, "b")}
  ${box("s11-brk2", l, 16, 131, 108, 148, 6, "b")}
</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo($("s11-l"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("s11-r"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.2);
    k.draw([$("s11-ship")], k.word(seg, "tanker") - 0.15, 0.8);
    k.draw([$("s11-dof")], k.word(seg, "six") - 0.15, 0.6);
    k.draw([$("s11-kn")], k.word(seg, "tensions") - 0.3, 0.7);
    k.draw([$("s11-f")], k.word(seg, "fenders") - 0.2, 0.7);
    const b = k.word(seg, "lines") + 0.1;
    k.draw([$("s11-brk"), $("s11-brk2")], b, 0.6, 0.25);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("lines") + 0.15, vol: 0.2 }];
  },
};
