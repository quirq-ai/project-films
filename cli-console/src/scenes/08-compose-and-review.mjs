// 08 · Compose and review. The same console with --short and --branch switched on and the
// working directory set to the made-up garden-log repository (local run, 11 Dec 2026;
// FACTS.md); then the real Review before running dialog. The switches are ringed on
// "short" and "branch", the preview on "command"; the dialog crossfades in on "Nothing",
// and Confirm and run is ringed on "confirm".

import { mount } from "./_mount.mjs";

const CROP = { x: 324, y: 262, w: 1200, h: 440 };
const M = { x: 310, y: 215, w: 1300 };

export default {
  id: "08",
  css: `
#s08 .im1 { opacity: 0; }
`,
  html(ctx) {
    const m = mount(ctx, ["c-status-set@2x.png", "c-review@2x.png"], CROP, M, { id: "s08-m" });
    const { X, Y } = m;
    const t1 = { cx: X(960), cy: Y(572) }, t2 = { cx: X(960), cy: Y(633) };
    const cmd = [X(1040) - 6, Y(338) - 6, X(1262) + 8, Y(360) + 6];
    const ok = [X(929) - 7, Y(625) - 7, X(1054) + 7, Y(663) + 7];
    // the leader drops at the right end of the command, clear of the "Command preview" title
    const cx = cmd[2] - 40, ox = Math.round((ok[0] + ok[2]) / 2);
    return `${ctx.fig(4, "COMPOSE, THEN REVIEW · LOCAL RUN, MADE-UP REPO")}
<div class="rig" id="s08-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" id="s08-c1" cx="${t1.cx}" cy="${t1.cy}" rx="34" ry="22"/>
  <ellipse pathLength="100" id="s08-c2" cx="${t2.cx}" cy="${t2.cy}" rx="34" ry="22"/>
  <rect pathLength="100" id="s08-c3" x="${cmd[0]}" y="${cmd[1]}" width="${cmd[2] - cmd[0]}" height="${cmd[3] - cmd[1]}" rx="10"/>
  <path pathLength="100" id="s08-l3" d="M${cx} ${cmd[1] - 4}L${cx} 200"/>
  <rect pathLength="100" id="s08-c4" x="${ok[0]}" y="${ok[1]}" width="${ok[2] - ok[0]}" height="${ok[3] - ok[1]}" rx="10"/>
  <path pathLength="100" id="s08-l4" d="M${ox} ${ok[3] + 4}L${ox} 712"/>
</svg>
<div class="callout-label" id="s08-t3" style="left:${cx + 14}px;top:158px">the exact command</div>
<div class="callout-label" id="s08-t4" style="left:${ox + 14}px;top:700px">nothing runs before this</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s08-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s08-rig"), { scale: 1, transformOrigin: "55% 40%" }, { scale: 1.015, duration: T, ease: "none" }, S);
    k.draw([$("#s08-c1")], k.word(seg, "short") - 0.15, 0.55, 0, "power2.inOut");
    k.draw([$("#s08-c2")], k.word(seg, "branch") - 0.15, 0.55, 0, "power2.inOut");
    const c = k.word(seg, "command") - 0.15;
    k.draw([$("#s08-c3")], c, 0.6, 0, "power2.inOut");
    k.draw([$("#s08-l3")], c + 0.35, 0.3, 0, "power2.out");
    k.rise($("#s08-t3"), c + 0.5, { y: 10, dur: 0.5 });
    // the review dialog: the real capture of the same page with the dialog open
    const n = k.word(seg, "Nothing") - 0.2;
    tl.fromTo($("#s08-m .im1"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.inOut" }, n);
    tl.fromTo([$("#s08-c1"), $("#s08-c2"), $("#s08-c3"), $("#s08-l3"), $("#s08-t3")], { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, n);
    const o = k.word(seg, "confirm") - 0.15;
    k.draw([$("#s08-c4")], o, 0.55, 0, "power2.inOut");
    k.draw([$("#s08-l4")], o + 0.3, 0.3, 0, "power2.out");
    k.rise($("#s08-t4"), o + 0.45, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("short") - 0.1, vol: 0.16 },
      { name: "tick", at: ctx.word("branch") - 0.1, vol: 0.16 },
      { name: "page", at: ctx.word("Nothing") - 0.2, vol: 0.2 },
    ];
  },
};
