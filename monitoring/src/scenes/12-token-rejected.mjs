// 12 · Token rejected (night). The live Health page in dark mode (10 Dec 2026): its banner, "GitHub
// token rejected", and its Sources list, "97 reads for this page, 84 unreadable", each line
// unknown with its reason ("token rejected"). This is why every note on the Board was paper.
// The HUD switches to UNREADABLE 84 on "eighty-four"; callouts land on "rejected",
// "eighty-four" and "reason".

import { mount } from "./_mount.mjs";

// The banner, and the Sources header with its first five lines, 1x capture pixels (rawdark-health).
const CROP_A = { x: 282, y: 188, w: 1036, h: 80 };
const CROP_B = { x: 282, y: 1596, w: 1036, h: 370 };
const MA = { x: 300, y: 226, w: 1320 };
const MB = { x: 300, y: 372, w: 1320 };

export default {
  id: "12",
  css: `
#s12 .callout-label { font-size: 30px; }
`,
  html(ctx) {
    const a = mount(ctx, "rawdark-health@2x.png", CROP_A, MA, { id: "s12-a" });
    const b = mount(ctx, "rawdark-health@2x.png", CROP_B, MB, { id: "s12-b" });
    const title = [a.X(322), a.Y(203), a.X(482), a.Y(226)];
    const cnt = { cx: b.X(478), cy: b.Y(1647), rx: Math.round(55 * b.s), ry: Math.round(14 * b.s) };
    const reasons = [[305, 423, 1712], [305, 437, 1771], [305, 382, 1830], [305, 382, 1889], [305, 382, 1948]]
      .map(([x1, x2, y], i) => `<path pathLength="100" class="s12-u" d="M${b.X(x1)} ${b.Y(y + 9)}L${b.X(x2)} ${b.Y(y + 9)}"/>`)
      .join("");
    return `${ctx.fig(8, "HEALTH · LIVE, 10 DEC 2026")}
<div class="rig" id="s12-rig" style="position:absolute;inset:0">
${a.html}
${b.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s12-c1" x="${title[0]}" y="${title[1]}" width="${title[2] - title[0]}" height="${title[3] - title[1]}" rx="6"/>
  <ellipse pathLength="100" id="s12-c2" cx="${cnt.cx}" cy="${cnt.cy}" rx="${cnt.rx}" ry="${cnt.ry}"/>
  ${reasons}
</svg>
<div class="callout-label" id="s12-t2" style="left:${b.X(760)}px;top:${b.Y(1749) - 22}px">84 of 97: unknown, never green</div>
<div class="callout-label" id="s12-t3" style="left:${b.X(760)}px;top:${b.Y(1867) - 22}px">each with its reason</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s12-a"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s12-b"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.3);
    tl.fromTo($("#s12-rig"), { scale: 1, transformOrigin: "30% 40%" }, { scale: 1.02, duration: T, ease: "none" }, S);
    k.draw([$("#s12-c1")], k.word(seg, "rejected") - 0.15, 0.5, 0, "power2.inOut");
    const n = k.word(seg, "eighty-four") - 0.1;
    k.draw([$("#s12-c2")], n, 0.6, 0, "power2.inOut");
    k.counter(n + 0.1, "UNREADABLE", 84, 1.2);
    k.rise($("#s12-t2"), k.word(seg, "unknown") - 0.1, { y: 10, dur: 0.5 });
    const r = k.word(seg, "each") - 0.1;
    k.draw(Array.from(el.querySelectorAll(".s12-u")), r, 0.4, 0.5, "power2.out");
    k.rise($("#s12-t3"), r + 0.3, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("eighty-four"), vol: 0.2 }, { name: "tick", at: ctx.word("eighty-four") + 0.6, vol: 0.18 }];
  },
};
