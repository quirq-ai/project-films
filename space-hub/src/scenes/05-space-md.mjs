// 05 · SPACE.md. The same project's SPACE.md in the live Code tab (10 Dec 2026): the file the
// goal card is read from. Callouts on the words: the file's name on "SPACE.md" (its label sits
// in the empty breadcrumb row, so its leader does not strike through History), the ticked
// box of the interactive explainer's outcome on "Tick", the commit that ticked it (euler,
// "build the interactive explainer and tick its outcome") on "push", the header's 5/5
// outcomes on "counts".

import { mount } from "./_mount.mjs";

const CROP = { x: 284, y: 128, w: 972, h: 582 };
const M = { x: 430, y: 214, w: 1060 };

export default {
  id: "05",
  css: `
#s05 .callout-label.r { left: 1530px; }
#s05 .callout-label.l { right: 1526px; text-align: right; }
`,
  html(ctx) {
    const m = mount(ctx, "live-space-md@2x.png", CROP, M, { id: "s05-m" });
    const { X, Y, s } = m;
    const file = [X(396), Y(224), X(532), Y(255)];
    const box = { cx: X(345.5), cy: Y(667.5), r: Math.round(17 * s) };
    const push = [X(304), Y(275), X(792), Y(303)];
    const count = [X(289), Y(131), X(452), Y(158)];
    const cy = (r) => Math.round((r[1] + r[3]) / 2);
    const rect = (id, r) => `<rect pathLength="100" id="${id}" x="${r[0]}" y="${r[1]}" width="${r[2] - r[0]}" height="${r[3] - r[1]}" rx="9"/>`;
    return `${ctx.fig(2, "SPACE.MD · THE CODE TAB, LIVE")}
<div class="rig" id="s05-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${rect("s05-c1", file)}
  <path pathLength="100" id="s05-l1" d="M${file[2] + 4} ${cy(file)}L${file[2] + 36} ${cy(file)}"/>
  <circle pathLength="100" id="s05-c2" cx="${box.cx}" cy="${box.cy}" r="${box.r}"/>
  <path pathLength="100" id="s05-l2" d="M${box.cx - box.r - 4} ${box.cy}L412 ${box.cy}"/>
  ${rect("s05-c3", push)}
  <path pathLength="100" id="s05-l3" d="M${push[0] - 4} ${cy(push)}L412 ${cy(push)}"/>
  ${rect("s05-c4", count)}
  <path pathLength="100" id="s05-l4" d="M${count[0] - 4} ${cy(count)}L412 ${cy(count)}"/>
</svg>
<div class="callout-label" id="s05-t1" style="left:${file[2] + 48}px;top:${cy(file) - 20}px">one file in the repo</div>
<div class="callout-label l" id="s05-t2" style="top:${box.cy - 20}px">ticked</div>
<div class="callout-label l" id="s05-t3" style="top:${cy(push) - 20}px">pushed by euler</div>
<div class="callout-label l" id="s05-t4" style="top:${cy(count) - 20}px">counted done</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s05-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s05-rig"), { scale: 1, transformOrigin: "50% 40%" }, { scale: 1.016, duration: T, ease: "none" }, S);
    const beats = [["SPACE.md", 1], ["Tick", 2], ["push", 3], ["counts", 4]];
    for (const [w, i] of beats) {
      const t = k.word(seg, w) - 0.15;
      k.draw([$(`#s05-c${i}`)], t, 0.55, 0, "power2.inOut");
      k.draw([$(`#s05-l${i}`)], t + 0.3, 0.35, 0, "power2.out");
      k.rise($(`#s05-t${i}`), t + 0.45, { y: 10, dur: 0.5 });
    }
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("SPACE.md") - 0.1, vol: 0.16 },
      { name: "tick", at: ctx.word("Tick") - 0.05, vol: 0.22 },
      { name: "pencil", at: ctx.word("push") - 0.1, vol: 0.16 },
      { name: "seal", at: ctx.word("counts") - 0.05, vol: 0.2 },
    ];
  },
};
