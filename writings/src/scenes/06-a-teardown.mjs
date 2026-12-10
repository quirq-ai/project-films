// 06 · A teardown. The live Codex teardown (captured 10 Dec 2026): its masthead with the
// status pill TEARDOWN + PROPOSAL, ringed on "Teardowns"; then its Figure 10, a hand-made
// operation explorer, used on the real page: Resume as it loads, Fork chosen on "pick",
// Rollback history on "changes" (three captures of the same figure). Rings land on the
// select, then on the two cards: what changes (history) and what stays (files).

import { mount } from "./_mount.mjs";

const CROP_T = { x: 290, y: 160, w: 810, h: 180 };
const M_T = { x: 150, y: 204, w: 700 };
const CROP_F = { x: 416, y: 148, w: 952, h: 288 };
const M_F = { x: 540, y: 404, w: 1160 };

export default {
  id: "06",
  css: `
#s06 .callout-label.l { right: ${1920 - 512}px; text-align: right; }
#s06 .callout-label.c { transform: translateX(-50%); }
#s06 .mount .im1, #s06 .mount .im2 { opacity: 0; }
`,
  html(ctx) {
    const t = mount(ctx, "cx-top@2x.png", CROP_T, M_T, { id: "s06-t" });
    const f = mount(ctx, ["cx-fig10-resume@2x.png", "cx-fig10-fork@2x.png", "cx-fig10-rollback@2x.png"], CROP_F, M_F, { id: "s06-f" });
    const pill = { cx: t.X(378), cy: t.Y(320), rx: Math.round(82 * t.s), ry: Math.round(17 * t.s) };
    const sel = [f.X(432), f.Y(259), f.X(626), f.Y(315)];
    const left = [f.X(434), f.Y(322), f.X(890), f.Y(432)];
    const right = [f.X(893), f.Y(322), f.X(1350), f.Y(432)];
    const sy = Math.round((sel[1] + sel[3]) / 2);
    const lx = Math.round((left[0] + left[2]) / 2), rx = Math.round((right[0] + right[2]) / 2);
    return `${ctx.fig(3, "A TEARDOWN · LIVE, 10 DEC 2026")}
${t.html}
${f.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" id="s06-c0" cx="${pill.cx}" cy="${pill.cy}" rx="${pill.rx}" ry="${pill.ry}"/>
  <rect pathLength="100" id="s06-c1" x="${sel[0]}" y="${sel[1]}" width="${sel[2] - sel[0]}" height="${sel[3] - sel[1]}" rx="10"/>
  <path pathLength="100" id="s06-l1" d="M${sel[0] - 4} ${sy}L524 ${sy}"/>
  <rect pathLength="100" id="s06-c2" x="${left[0]}" y="${left[1]}" width="${left[2] - left[0]}" height="${left[3] - left[1]}" rx="10"/>
  <path pathLength="100" id="s06-l2" d="M${lx} ${left[3] + 4}L${lx} ${left[3] + 34}"/>
  <rect pathLength="100" id="s06-c3" x="${right[0]}" y="${right[1]}" width="${right[2] - right[0]}" height="${right[3] - right[1]}" rx="10"/>
  <path pathLength="100" id="s06-l3" d="M${rx} ${right[3] + 4}L${rx} ${right[3] + 34}"/>
</svg>
<div class="callout-label l" id="s06-t1" style="top:${sy - 20}px">pick an operation</div>
<div class="callout-label c" id="s06-t2" style="left:${lx}px;top:${left[3] + 40}px">what changes</div>
<div class="callout-label c" id="s06-t3" style="left:${rx}px;top:${right[3] + 40}px">what stays</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s06-t"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    k.draw([$("#s06-c0")], S + 0.5, 0.6, 0, "power2.inOut");
    tl.fromTo($("#s06-f"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, S + 0.9);
    tl.fromTo($("#s06-f-cam"), { scale: 1.03, transformOrigin: "30% 50%" }, { scale: 1, duration: Math.max(0.5, T - 0.9), ease: "none" }, S + 0.9);
    const pick = k.word(seg, "pick");
    // the real figure in use: Fork chosen, then Rollback history
    tl.fromTo($("#s06-f .im1"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power1.inOut", immediateRender: false }, pick + 0.25);
    const ch = k.word(seg, "changes");
    tl.fromTo($("#s06-f .im2"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power1.inOut", immediateRender: false }, ch - 0.35);
    k.draw([$("#s06-c1")], pick - 0.2, 0.5, 0, "power2.inOut");
    k.draw([$("#s06-l1")], pick + 0.2, 0.3, 0, "power2.out");
    k.rise($("#s06-t1"), pick + 0.3, { y: 10, dur: 0.5 });
    k.draw([$("#s06-c2")], ch - 0.1, 0.5, 0, "power2.inOut");
    k.draw([$("#s06-l2")], ch + 0.3, 0.25, 0, "power2.out");
    k.rise($("#s06-t2"), ch + 0.35, { y: 10, dur: 0.45 });
    const st = k.word(seg, "stays");
    k.draw([$("#s06-c3")], st - 0.15, 0.5, 0, "power2.inOut");
    k.draw([$("#s06-l3")], st + 0.25, 0.25, 0, "power2.out");
    k.rise($("#s06-t3"), st + 0.3, { y: 10, dur: 0.45 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("pick") + 0.25, vol: 0.2 }, { name: "tick", at: ctx.word("changes") - 0.35, vol: 0.2 }];
  },
};
