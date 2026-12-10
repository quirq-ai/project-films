// 11 · Detectors (night). The detectors plate: the clock's hand turns on "ten minutes"; the
// last 7 days (accent) draw on "last week" and the 28 days before on "four weeks"; each
// detector's lane on its word (tool errors, spending, cache hits). Under it, two alert rows
// from the README's own Alerts screenshot (assets/screenshots/alerts.png at 24328e6; the
// maker's redacted project names) rise on "detectors"; the critical cost_spike alert is
// marked on "spending".

import { PL, mount } from "./_mount.mjs";

const CROP = { x: 325, y: 151, w: 862, h: 160 };
const M = { x: 420, y: 612, w: 1100 };

export default {
  id: "11",
  css: `
#s11 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s11 .plate-svg .K { color: var(--ink); }
#s11 .plate-svg .K text { fill: var(--ink); }
#s11 .plate-svg .K-win, #s11 .plate-svg .K .w { color: var(--link); }
#s11 .plate-svg .K-win text { fill: var(--link); }
#s11 .plate-svg .K-hand { color: var(--link); }
#s11 .callout-label.l { right: ${1920 - M.x + 34}px; text-align: right; }
`,
  html(ctx) {
    const m = mount(ctx, "readme-alerts@2x.png", CROP, M, { id: "s11-m" });
    const { Y } = m;
    const top = Y(152), bot = Y(231);
    return `${ctx.fig(9, "THREE DETECTORS · ALERTS FROM THE README'S SCREENSHOT")}
<div class="pw" id="s11-pw">${ctx.plate("detectors")}</div>
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s11-mk" d="M${M.x - 22} ${top}L${M.x - 22} ${bot}" style="stroke-width:5"/>
</svg>
<div class="callout-label l" id="s11-t1" style="top:${Math.round((top + bot) / 2) - 36}px">a real one,<br>cost 5.6x</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.3, mainSpread: 0.06, detSpread: 0.08, lblSpan: 0.6 });
    tl.fromTo($("#s11-pw"), { scale: 1.02, transformOrigin: "50% 30%" }, { scale: 1, duration: T, ease: "none" }, S);
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const g = (key) => svg.querySelector(".K-" + key);
    const show = (key, at, spread = 0.2) => {
      const grp = g(key);
      if (!grp) return;
      k.draw(Array.from(grp.querySelectorAll(SH)), at, 0.55, spread, "power2.out");
      const tx = Array.from(grp.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.05 }, at + 0.15);
    };
    // the clock: its hand draws, then turns once
    const ten = k.word(seg, "ten") - 0.1;
    show("hand", ten, 0);
    const hand = g("hand");
    if (hand) tl.fromTo(hand, { rotation: 0, svgOrigin: "156 136" }, { rotation: 360, svgOrigin: "156 136", duration: 1.6, ease: "power2.inOut" }, ten + 0.3);
    show("win", k.word(seg, "last") - 0.1, 0.1);
    show("base", k.word(seg, "four") - 0.1, 0.1);
    show("1", k.word(seg, "tool") - 0.15, 0.3);
    show("2", k.word(seg, "spending") - 0.15, 0.3);
    show("3", k.word(seg, "cache") - 0.15, 0.3);
    // the README's alerts
    tl.fromTo($("#s11-m"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, k.word(seg, "detectors") - 0.2);
    const sp = k.word(seg, "spending") + 0.25;
    k.draw([$("#s11-mk")], sp, 0.45, 0, "power2.out");
    k.rise($("#s11-t1"), sp + 0.3, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("ten") - 0.05, vol: 0.16 },
      { name: "page", at: ctx.word("detectors") - 0.2, vol: 0.14 },
      { name: "tick", at: ctx.word("tool") - 0.1, vol: 0.14 },
      { name: "tick", at: ctx.word("spending") - 0.1, vol: 0.14 },
      { name: "tick", at: ctx.word("cache") - 0.1, vol: 0.14 },
    ];
  },
};
