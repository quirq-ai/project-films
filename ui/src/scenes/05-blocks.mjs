// 05 · Blocks. The live page of one block, block-calendar-two-months
// (ui.quirq.dev/docs/blocks/block-calendar-two-months, 11 Dec 2026), its preview running in
// the page. BLOCKS counts up on "Six"; "Blocks (659)" in the sidebar is ringed on
// "fifty-nine"; the calendar on "two-month"; the Preview and Code tabs on "preview", with the
// Code tab underlined on "code". (The calendar's own header, "January 2026 to February 2026"
// on screen, is product text inside the capture; STORYBOARD.md lists it.)

import { mount } from "./_mount.mjs";

const CROP = { x: 0, y: 50, w: 1300, h: 720 };
const M = { x: 130, y: 214, w: 1180 };

export default {
  id: "05",
  css: `
#s05 .callout-label.r { left: 1352px; }
#s05 .callout-label.in { left: 378px; }
#s05 .code-u { position: absolute; height: 3px; background: var(--link); transform-origin: 0 50%; }
`,
  html(ctx) {
    const m = mount(ctx, "live-block-calendar-two-months@2x.png", CROP, M, { id: "s05-m" });
    const { X, Y } = m;
    const side = [X(6), Y(223), X(256), Y(259)];
    const cal = [X(640), Y(420), X(1126), Y(752)];
    const tabs = [X(484), Y(316), X(620), Y(352)];
    const ycal = Math.round((cal[1] + cal[3]) / 2);
    const ytab = tabs[1] - 14;
    return `${ctx.fig(2, "ONE BLOCK · LIVE, 11 DEC 2026")}
<div class="rig" id="s05-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s05-c1" x="${side[0]}" y="${side[1]}" width="${side[2] - side[0]}" height="${side[3] - side[1]}" rx="10"/>
  <rect pathLength="100" id="s05-c2" x="${cal[0]}" y="${cal[1]}" width="${cal[2] - cal[0]}" height="${cal[3] - cal[1]}" rx="14"/>
  <path pathLength="100" id="s05-l2" d="M${cal[2] + 4} ${ycal}L1340 ${ycal}"/>
  <rect pathLength="100" id="s05-c3" x="${tabs[0]}" y="${tabs[1]}" width="${tabs[2] - tabs[0]}" height="${tabs[3] - tabs[1]}" rx="9"/>
  <path pathLength="100" id="s05-l3" d="M${tabs[2] - 6} ${tabs[1]}L${tabs[2] + 22} ${ytab}L1340 ${ytab}"/>
</svg>
<div class="callout-label in" id="s05-t1" style="top:${Math.round((side[1] + side[3]) / 2) - 19}px">659 of them</div>
<div class="callout-label r" id="s05-t2" style="top:${ycal - 20}px">running live</div>
<div class="callout-label r" id="s05-t3" style="top:${ytab - 20}px">preview and code</div>
<div class="code-u" id="s05-u" style="left:${X(574)}px;width:${X(610) - X(574)}px;top:${Y(346)}px"></div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s05-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s05-rig"), { scale: 1, transformOrigin: "55% 55%" }, { scale: 1.018, duration: T, ease: "none" }, S);
    k.counter(S, "BLOCKS", 0, 0.01);
    k.counter(k.word(seg, "Six") - 0.05, "BLOCKS", 659, 1.4);
    const t1 = k.word(seg, "fifty-nine") - 0.1;
    k.draw([$("#s05-c1")], t1, 0.6, 0, "power2.inOut");
    k.rise($("#s05-t1"), t1 + 0.45, { y: 10, dur: 0.5 });
    const t2 = k.word(seg, "two-month") - 0.15;
    k.draw([$("#s05-c2")], t2, 0.7, 0, "power2.inOut");
    k.draw([$("#s05-l2")], t2 + 0.45, 0.35, 0, "power2.out");
    k.rise($("#s05-t2"), t2 + 0.6, { y: 10, dur: 0.5 });
    const t3 = k.word(seg, "preview") - 0.15;
    k.draw([$("#s05-c3")], t3, 0.55, 0, "power2.inOut");
    k.draw([$("#s05-l3")], t3 + 0.35, 0.35, 0, "power2.out");
    k.rise($("#s05-t3"), t3 + 0.5, { y: 10, dur: 0.5 });
    k.strike($("#s05-u"), k.word(seg, "code") - 0.08, 0.4, 0);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("Six") + 0.3, vol: 0.16 },
      { name: "tick", at: ctx.word("Six") + 1.2, vol: 0.18 },
    ];
  },
};
