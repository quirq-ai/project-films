// 05 · The whitepaper. The live whitepaper (captured 10 Dec 2026): its hero, "quirq, a unit
// of work for intelligence", and on "quirq" its worked example, the mint rule Q = V · B, as
// the page first shows it (two of three checks pass: V 0.80, 3.20 minted). Rings land on
// "budget" (the owner's budget, $4.00) and "checks" (the three weighted checks); on "pass"
// the third check is ticked on the real page (the second capture) and 4.00 quirqs mint.

import { mount } from "./_mount.mjs";

const CROP_H = { x: 270, y: 225, w: 630, h: 305 };
const M_H = { x: 150, y: 204, w: 540 };
const CROP_M = { x: 270, y: 240, w: 1060, h: 530 };
const M_M = { x: 730, y: 330, w: 1000 };

export default {
  id: "05",
  css: `
#s05 .callout-label.l { right: ${1920 - 668}px; text-align: right; }
#s05 .callouts rect { stroke-width: 3; }
#s05 .mount .im1 { opacity: 0; }
`,
  html(ctx) {
    const h = mount(ctx, "wp-hero@2x.png", CROP_H, M_H, { id: "s05-h" });
    const m = mount(ctx, ["wp-mint-a@2x.png", "wp-mint-b@2x.png"], CROP_M, M_M, { id: "s05-m" });
    const { X, Y } = m;
    const checks = [X(276), Y(242), X(800), Y(466)];
    const budget = [X(274), Y(478), X(800), Y(546)];
    const result = [X(886), Y(326), X(1092), Y(446)];
    const cy = Math.round(Y(427)), by = Math.round(Y(512));
    return `${ctx.fig(2, "THE WHITEPAPER · LIVE, 10 DEC 2026")}
${h.html}
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s05-c1" x="${checks[0]}" y="${checks[1]}" width="${checks[2] - checks[0]}" height="${checks[3] - checks[1]}" rx="14"/>
  <path pathLength="100" id="s05-l1" d="M${checks[0] - 4} ${cy}L680 ${cy}"/>
  <rect pathLength="100" id="s05-c2" x="${budget[0]}" y="${budget[1]}" width="${budget[2] - budget[0]}" height="${budget[3] - budget[1]}" rx="12"/>
  <path pathLength="100" id="s05-l2" d="M${budget[0] - 4} ${by}L680 ${by}"/>
  <rect pathLength="100" id="s05-c3" x="${result[0]}" y="${result[1]}" width="${result[2] - result[0]}" height="${result[3] - result[1]}" rx="14"/>
</svg>
<div class="callout-label l" id="s05-t1" style="top:${cy - 20}px">three weighted checks</div>
<div class="callout-label l" id="s05-t2" style="top:${by - 20}px">the owner's budget</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s05-h"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s05-h-cam"), { scale: 1.06, transformOrigin: "30% 50%" }, { scale: 1, duration: 2.6, ease: "power2.out" }, S);
    const q = k.word(seg, "quirq");
    tl.fromTo($("#s05-m"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, q - 0.2);
    tl.fromTo($("#s05-m-cam"), { scale: 1.03, transformOrigin: "50% 50%" }, { scale: 1, duration: Math.max(0.5, S + T - q), ease: "none" }, q - 0.2);
    // the second capture: the third check ticked, 4.00 minted
    tl.fromTo($("#s05-m .im1"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.inOut", immediateRender: false }, k.word(seg, "pass") - 0.05);
    const b = k.word(seg, "budget");
    k.draw([$("#s05-c2")], b - 0.15, 0.6, 0, "power2.inOut");
    k.draw([$("#s05-l2")], b + 0.3, 0.3, 0, "power2.out");
    k.rise($("#s05-t2"), b + 0.4, { y: 10, dur: 0.5 });
    const c = k.word(seg, "checks");
    k.draw([$("#s05-c1")], c - 0.25, 0.6, 0, "power2.inOut");
    k.draw([$("#s05-l1")], c + 0.2, 0.3, 0, "power2.out");
    k.rise($("#s05-t1"), c + 0.3, { y: 10, dur: 0.5 });
    k.draw([$("#s05-c3")], k.word(seg, "pass") + 0.2, 0.6, 0, "power2.inOut");
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("pass") - 0.05, vol: 0.24 }, { name: "seal", at: ctx.word("pass") + 0.25, vol: 0.18 }];
  },
};
