// 04 · The calendar. The live Calendar (10 Dec 2026) with Tuesday 8 December open: the strip of
// the last seven UTC days, today first, and that day's changes by time, newest first (18:23
// innernet canary noop, 03:41 xo-space canary shipped 1d902511201b, 03:41 canary moved to
// 1d90251). The token banner above the strip is cropped away here; chapter II comes to it.
// Callouts land on "seven", "today", "Open" and "time".

import { mount } from "./_mount.mjs";

// From "Last 7 days" to the end of the day's list, 1x capture pixels (raw-day-08).
const CROP = { x: 400, y: 296, w: 800, h: 428 };
const M = { x: 358, y: 222, w: 1204 };

export default {
  id: "04",
  css: `
#s04 .callout-label.l { right: ${1920 - 330}px; text-align: right; }
`,
  html(ctx) {
    const m = mount(ctx, "raw-day-08@2x.png", CROP, M, { id: "s04-m" });
    const { X, Y } = m;
    const strip = [X(410), Y(320), X(1190), Y(433)];
    const today = [X(412), Y(321), X(522), Y(432)];
    const tue = [X(633), Y(321), X(745), Y(432)];
    const times = [X(424), Y(548), X(480), Y(668)];
    const midStrip = Math.round((strip[1] + strip[3]) / 2);
    const midTimes = Math.round((times[1] + times[3]) / 2);
    return `${ctx.fig(1, "THE CALENDAR · LIVE, 10 DEC 2026")}
<div class="rig" id="s04-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s04-c1" x="${strip[0]}" y="${strip[1]}" width="${strip[2] - strip[0]}" height="${strip[3] - strip[1]}" rx="12"/>
  <path pathLength="100" id="s04-l1" d="M${strip[0] - 4} ${midStrip}L330 ${midStrip}"/>
  <rect pathLength="100" id="s04-c2" x="${today[0]}" y="${today[1]}" width="${today[2] - today[0]}" height="${today[3] - today[1]}" rx="14"/>
  <rect pathLength="100" id="s04-c3" x="${tue[0]}" y="${tue[1]}" width="${tue[2] - tue[0]}" height="${tue[3] - tue[1]}" rx="14"/>
  <path pathLength="100" id="s04-l3" d="M${X(689)} ${tue[3] + 4}L${X(689)} ${Y(467)}L${X(700)} ${Y(467)}"/>
  <path pathLength="100" id="s04-c4" d="M${times[0]} ${times[1]}L${times[0] - 10} ${times[1]}L${times[0] - 10} ${times[3]}L${times[0]} ${times[3]}"/>
  <path pathLength="100" id="s04-l4" d="M${times[0] - 14} ${midTimes}L330 ${midTimes}"/>
</svg>
<div class="callout-label l" id="s04-t1" style="top:${midStrip - 38}px">seven UTC days,<br>today first</div>
<div class="callout-label" id="s04-t3" style="left:${X(706)}px;top:${Y(467) - 21}px">one day, opened</div>
<div class="callout-label l" id="s04-t4" style="top:${midTimes - 38}px">by time,<br>newest first</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s04-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s04-rig"), { scale: 1, transformOrigin: "50% 60%" }, { scale: 1.015, duration: T, ease: "none" }, S);
    const t1 = k.word(seg, "seven") - 0.15;
    k.draw([$("#s04-c1")], t1, 0.6, 0, "power2.inOut");
    k.draw([$("#s04-l1")], t1 + 0.35, 0.35, 0, "power2.out");
    k.rise($("#s04-t1"), t1 + 0.5, { y: 10, dur: 0.5 });
    k.draw([$("#s04-c2")], k.word(seg, "today") - 0.1, 0.6, 0, "power2.inOut");
    const t3 = k.word(seg, "Open") - 0.15;
    k.draw([$("#s04-c3")], t3, 0.6, 0, "power2.inOut");
    k.draw([$("#s04-l3")], t3 + 0.35, 0.4, 0, "power2.out");
    k.rise($("#s04-t3"), t3 + 0.55, { y: 10, dur: 0.5 });
    const t4 = k.word(seg, "line") - 0.15;
    k.draw([$("#s04-c4")], t4, 0.6, 0, "power2.inOut");
    k.draw([$("#s04-l4")], t4 + 0.35, 0.35, 0, "power2.out");
    k.rise($("#s04-t4"), t4 + 0.5, { y: 10, dur: 0.5 });
  },
};
