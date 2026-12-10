// 07 · The same turn. LOCAL RUN (Argus 0.7.0 at 24328e6, HOME a scratch folder of made-up
// sessions, port 47821): the session's Timeline, turn 5 expanded. A marker runs down turn 5
// on "same"; $0.042 is ringed on "four"; its counts are boxed on "Tokens"; the note on
// "estimates" names the price table the cost came from.

import { mount } from "./_mount.mjs";

const CROP = { x: 228, y: 486, w: 1352, h: 495 };
const M = { x: 240, y: 300, w: 1250 };

export default {
  id: "07",
  css: `
#s07 .callout-label.r { left: 1522px; }
#s07 .callout-label .sm { display: block; font-size: 25px; }
`,
  html(ctx) {
    const m = mount(ctx, "lr-timeline@2x.png", CROP, M, { id: "s07-m" });
    const { X, Y } = m;
    const mark = [X(229), Y(685), Y(828)];
    const cost = { cx: X(1541), cy: Y(702), rx: 44, ry: 17 };
    const cnt = [X(290), Y(725), X(538), Y(784)];
    const cy = Math.round((cnt[1] + cnt[3]) / 2);
    return `${ctx.fig(6, "THE SAME TURN · LOCAL RUN, MADE-UP SESSION")}
<div class="rig" id="s07-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s07-mk" d="M${mark[0] - 8} ${mark[1]}L${mark[0] - 8} ${mark[2]}" style="stroke-width:5"/>
  <ellipse pathLength="100" id="s07-c2" cx="${cost.cx}" cy="${cost.cy}" rx="${cost.rx}" ry="${cost.ry}"/>
  <path pathLength="100" id="s07-l2" d="M${cost.cx + cost.rx + 3} ${cost.cy}L1510 ${cost.cy}"/>
  <rect pathLength="100" id="s07-c3" x="${cnt[0]}" y="${cnt[1]}" width="${cnt[2] - cnt[0]}" height="${cnt[3] - cnt[1]}" rx="8"/>
  <path pathLength="100" id="s07-l3" d="M${cnt[2] + 4} ${cy}L1510 ${cy}"/>
</svg>
<div class="callout-label r" id="s07-t2" style="top:${cost.cy - 20}px">$0.042, as in Fig. 5</div>
<div class="callout-label r" id="s07-t3" style="top:${cy - 18}px">its own counts</div>
<div class="callout-label r" id="s07-t4" style="top:${cy + 46}px">an estimate<span class="sm">priced at the rates</span><span class="sm">of 2026-10-04</span></div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s07-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s07-rig"), { scale: 1, transformOrigin: "45% 45%" }, { scale: 1.015, duration: T, ease: "none" }, S);
    k.draw([$("#s07-mk")], k.word(seg, "same") - 0.1, 0.5, 0, "power2.out");
    const t2 = k.word(seg, "four") - 0.15;
    k.draw([$("#s07-c2")], t2, 0.6, 0, "power2.inOut");
    k.draw([$("#s07-l2")], t2 + 0.35, 0.3, 0, "power2.out");
    k.rise($("#s07-t2"), t2 + 0.5, { y: 10, dur: 0.5 });
    const t3 = k.word(seg, "Tokens") - 0.15;
    k.draw([$("#s07-c3")], t3, 0.6, 0, "power2.inOut");
    k.draw([$("#s07-l3")], t3 + 0.35, 0.45, 0, "power2.out");
    k.rise($("#s07-t3"), t3 + 0.6, { y: 10, dur: 0.5 });
    k.rise($("#s07-t4"), k.word(seg, "estimates") - 0.1, { y: 10, dur: 0.6 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("four") - 0.1, vol: 0.18 },
      { name: "pencil", at: ctx.word("Tokens") - 0.1, vol: 0.12 },
    ];
  },
};
