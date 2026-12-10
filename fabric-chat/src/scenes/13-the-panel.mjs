// 13 · The panel (night). The app's "Under the hood" panel following one message (the
// project's screenshot docs/screens/private.png, Alice's view of #pricing): Alice's floor
// price in block 7. The panel is cropped to its four steps; the message it follows is ringed on
// "message", and each step is named on its word: her own certificate (CN=alice) on
// "certificate", both companies' endorsing peers on "peers", block 7 on "seven", and VALID on
// "verdict".

import { mount } from "./_mount.mjs";

const CROP = { x: 1530, y: 150, w: 630, h: 755 };
const M = { x: 610, y: 212, w: 540 };

export default {
  id: "13",
  css: `
#s13 .cap { width: 410px; }
#s13 .cap-line { max-width: 410px; }
#s13 .lab { left: 1206px; }
`,
  html(ctx) {
    const m = mount(ctx, "repo-private.png", CROP, M, { id: "s13-m" });
    const { X, Y } = m;
    const ring = (id, x0, y0, x1, y1, pad = 6, rx = 9) => `<rect pathLength="100" id="${id}" x="${X(x0) - pad}" y="${Y(y0) - pad}" width="${X(x1) - X(x0) + 2 * pad}" height="${Y(y1) - Y(y0) + 2 * pad}" rx="${rx}"/>`;
    // the four steps' key lines, in private.png pixels
    const R = [
      ["s13-r1", 1586, 274, 1940, 298, "Alice's own certificate"],
      ["s13-r2", 1586, 410, 1940, 459, "both companies' peers"],
      ["s13-r3", 1586, 597, 1902, 625, "block 7, transaction 7 of 8"],
      ["s13-r4", 1586, 786, 1677, 813, "every peer checked it"],
    ];
    const lx = 1196;
    const rings = R.map(([id, x0, y0, x1, y1]) => ring(id, x0, y0, x1, y1)).join("\n  ");
    const leads = R.map(([id, , y0, x1, y1]) => `<path pathLength="100" id="${id}l" d="M${X(x1) + 8} ${Math.round((Y(y0) + Y(y1)) / 2)}L${lx} ${Math.round((Y(y0) + Y(y1)) / 2)}"/>`).join("\n  ");
    const labels = R.map(([id, , y0, , y1, t]) => `<div class="callout-label lab" id="${id}t" style="top:${Math.round((Y(y0) + Y(y1)) / 2) - 18}px">${t}</div>`).join("\n");
    return `${ctx.fig(8, "THE PANEL")}
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${ring("s13-rh", 1553, 163, 1834, 190, 6, 9)}
  ${rings}
  ${leads}
</svg>
${labels}
${ctx.cap("s13", { big: "4", unit: "steps", title: "One message", line: "Alice's floor price in #pricing, as Aster Labs' peer holds it." })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s13-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s13-m-cam"), { scale: 1.02, transformOrigin: "50% 30%" }, { scale: 1, duration: 1.4, ease: "power2.out" }, S);
    k.capBlock("s13", k.word(seg, "panel") - 0.1);
    k.draw([$("#s13-rh")], k.word(seg, "message") - 0.15, 0.6, 0, "power2.inOut");
    const beats = [["s13-r1", "certificate"], ["s13-r2", "peers"], ["s13-r3", "seven"], ["s13-r4", "verdict"]];
    for (const [id, w] of beats) {
      const t = k.word(seg, w) - 0.15;
      k.draw([$("#" + id)], t, 0.5, 0, "power2.inOut");
      k.draw([$("#" + id + "l")], t + 0.3, 0.3, 0, "power2.out");
      k.rise($("#" + id + "t"), t + 0.45, { y: 8, dur: 0.45 });
    }
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("verdict") - 0.05, vol: 0.2 }];
  },
};
