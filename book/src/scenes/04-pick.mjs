// 04 · Pick. The live month view (book.quirq.dev, 10 Dec 2026, visitor zone Europe/London,
// Tuesday the 15th chosen). Callouts land on the words: the open times on "open", the time
// zone on "zone", the month and week switch on "month", the two lengths on "thirty".

import { mount } from "./_mount.mjs";

const CROP = { x: 280, y: 228, w: 1040, h: 544 };
const M = { x: 420, y: 230, w: 1080 };

export default {
  id: "04",
  css: `
#s04 .callout-label.r { left: 1540px; }
#s04 .callout-label.l { right: 1540px; text-align: right; }
`,
  html(ctx) {
    const m = mount(ctx, "live-month-15@2x.png", CROP, M, { id: "s04-m" });
    const { X, Y } = m;
    // capture pixels (1x) of the parts the narrator names
    const times = [X(1058), Y(339), X(1301), Y(733)];
    const tz = { cx: X(368), cy: Y(577), rx: Math.round(76 * m.s), ry: Math.round(20 * m.s) };
    const dur = { cx: X(382), cy: Y(489), rx: Math.round(60 * m.s), ry: Math.round(24 * m.s) };
    const sw = [X(1141), Y(228), X(1321), Y(266)];
    return `${ctx.fig(1, "THE PAGE · LIVE, 10 DEC 2026")}
<div class="rig" id="s04-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s04-c1" x="${times[0]}" y="${times[1]}" width="${times[2] - times[0]}" height="${times[3] - times[1]}" rx="10"/>
  <path pathLength="100" id="s04-l1" d="M${times[2] + 4} 470L1528 470"/>
  <ellipse pathLength="100" id="s04-c2" cx="${tz.cx}" cy="${tz.cy}" rx="${tz.rx}" ry="${tz.ry}"/>
  <path pathLength="100" id="s04-l2" d="M${tz.cx - tz.rx - 4} ${tz.cy}L392 ${tz.cy}"/>
  <rect pathLength="100" id="s04-c3" x="${sw[0]}" y="${sw[1]}" width="${sw[2] - sw[0]}" height="${sw[3] - sw[1]}" rx="10"/>
  <path pathLength="100" id="s04-l3" d="M${sw[2] + 4} ${Math.round((sw[1] + sw[3]) / 2)}L1528 ${Math.round((sw[1] + sw[3]) / 2)}"/>
  <ellipse pathLength="100" id="s04-c4" cx="${dur.cx}" cy="${dur.cy}" rx="${dur.rx}" ry="${dur.ry}"/>
  <path pathLength="100" id="s04-l4" d="M${dur.cx - dur.rx - 4} ${dur.cy}L392 ${dur.cy}"/>
</svg>
<div class="callout-label r" id="s04-t1" style="top:${470 - 20}px">open times, live</div>
<div class="callout-label l" id="s04-t2" style="top:${tz.cy - 20}px">their own time zone</div>
<div class="callout-label r" id="s04-t3" style="top:${Math.round((sw[1] + sw[3]) / 2) - 20}px">by month or week</div>
<div class="callout-label l" id="s04-t4" style="top:${dur.cy - 20}px">30 or 60 minutes</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s04-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s04-rig"), { scale: 1, transformOrigin: "50% 45%" }, { scale: 1.018, duration: T, ease: "none" }, S);
    const beats = [["open", 1], ["zone", 2], ["month", 3], ["thirty", 4]];
    for (const [w, i] of beats) {
      const t = k.word(seg, w) - 0.15;
      k.draw([$(`#s04-c${i}`)], t, 0.6, 0, "power2.inOut");
      k.draw([$(`#s04-l${i}`)], t + 0.35, 0.35, 0, "power2.out");
      k.rise($(`#s04-t${i}`), t + 0.5, { y: 10, dur: 0.5 });
    }
  },
};
