// 07 · Release. The live Release card for xo-space (10 Dec 2026): lkgr, canary, dev and stable,
// then the last fourteen canary days as squares, 27 Nov to 10 Dec (README:27). The three
// green ones are the shipped days, 30 Nov, 5 Dec and 8 Dec (release-state
// canary/xo-space/runs/*.json, read the same day); the rest were noop, nothing to ship.
// Callouts land on "channels", "square" and "canary".

import { mount } from "./_mount.mjs";

// The xo-space card, 1x capture pixels (raw-release).
const CROP = { x: 284, y: 344, w: 1032, h: 280 };
const M = { x: 250, y: 236, w: 1420 };
const SQ = (i) => 318 + 22 * i; // square centres, 1x x

export default {
  id: "07",
  css: `
#s07 .callout-label { font-size: 30px; }
`,
  html(ctx) {
    const m = mount(ctx, "raw-release@2x.png", CROP, M, { id: "s07-m" });
    const { X, Y } = m;
    const ch = [X(300), Y(406), X(1300), Y(500)];
    const sq = [X(305), Y(562), X(618), Y(588)];
    const r = Math.round(13 * m.s);
    const shipped = [3, 8, 11].map((i) => `<circle pathLength="100" class="s07-g" cx="${X(SQ(i))}" cy="${Y(575)}" r="${r}"/>`).join("");
    const sqMid = Math.round((sq[1] + sq[3]) / 2);
    const ly1 = 790, ly2 = 700;
    return `${ctx.fig(4, "RELEASE · LIVE, 10 DEC 2026")}
<div class="rig" id="s07-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s07-c1" x="${ch[0]}" y="${ch[1]}" width="${ch[2] - ch[0]}" height="${ch[3] - ch[1]}" rx="12"/>
  <path pathLength="100" id="s07-l1" d="M${ch[2] - 50} ${ch[3] + 4}L${ch[2] - 50} ${ly1}L${ch[2] - 70} ${ly1}"/>
  <rect pathLength="100" id="s07-c2" x="${sq[0]}" y="${sq[1]}" width="${sq[2] - sq[0]}" height="${sq[3] - sq[1]}" rx="8"/>
  <path pathLength="100" id="s07-l2" d="M${sq[0] - 4} ${sqMid}L226 ${sqMid}L226 ${ly2}L246 ${ly2}"/>
  ${shipped}
</svg>
<div class="callout-label" id="s07-t1" style="right:${1920 - (ch[2] - 80)}px;top:${ly1 - 22}px;text-align:right">lkgr, then each channel: canary, dev, stable</div>
<div class="callout-label" id="s07-t2" style="left:256px;top:${ly2 - 22}px">fourteen days, one square each</div>
<div class="callout-label" id="s07-t3" style="left:${sq[2] + 22}px;top:${sqMid - 21}px">shipped: 30 Nov, 5 Dec, 8 Dec</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s07-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s07-rig"), { scale: 1, transformOrigin: "30% 50%" }, { scale: 1.02, duration: T, ease: "none" }, S);
    const t1 = k.word(seg, "channels") - 0.2;
    k.draw([$("#s07-c1")], t1, 0.6, 0, "power2.inOut");
    k.draw([$("#s07-l1")], t1 + 0.35, 0.4, 0, "power2.out");
    k.rise($("#s07-t1"), t1 + 0.6, { y: 10, dur: 0.5 });
    const t2 = k.word(seg, "square") - 0.15;
    k.draw([$("#s07-c2")], t2, 0.6, 0, "power2.inOut");
    k.draw([$("#s07-l2")], t2 + 0.35, 0.4, 0, "power2.out");
    k.rise($("#s07-t2"), t2 + 0.6, { y: 10, dur: 0.5 });
    const t3 = k.word(seg, "canary") - 0.15;
    k.draw(Array.from(el.querySelectorAll(".s07-g")), t3, 0.5, 0.3, "power2.inOut");
    k.rise($("#s07-t3"), t3 + 0.6, { y: 10, dur: 0.5 });
  },
};
