// 01 · Two meters. The site's own problem beat (/what-is-quirq, LOCAL RUN of 13c26af, 11 Dec
// 2026): "One meter is missing." On "consumes" the lede's first sentence is underlined (the
// token as an input meter); on "bill" the third failure is bracketed: value-blind, a $4 ticket
// and a $25,000 contract look the same on the bill.

import { still, CALLOUT_CSS } from "./_kit.mjs";

const CROP = { x: 220, y: 170, w: 1380, h: 760 };
const M = { x: 330, y: 212, w: 1180 };

export default {
  id: "01",
  css: CALLOUT_CSS("s01") + `
#s01 .callout-label.l { right: ${1920 - 300}px; }
`,
  html(ctx) {
    const m = still(ctx, "what-problem@2x.png", CROP, M, { id: "s01-m" });
    const { X, Y } = m;
    // capture pixels (1x): the lede's first sentence x 255 to 514 (text y 456 to 473); row 03
    // y 749 to 789, its last line x 296 to 718
    const u1 = { x0: X(255), x1: X(514), y: Y(479) };
    const b = { x: X(242), y0: Y(741), y1: Y(797) };
    const u2 = { x0: X(548), x1: X(718), y: Y(793) };
    return `${ctx.fig(1, "/what-is-quirq · LOCAL RUN, 11 DEC 2026")}
<div class="rig" id="s01-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" class="cl" id="s01-u1" d="M${u1.x0} ${u1.y}L${u1.x1} ${u1.y}"/>
  <path pathLength="100" class="cp" id="s01-l1" d="M${u1.x0 - 8} ${u1.y}L312 ${u1.y}"/>
  <path pathLength="100" class="cl" id="s01-b" d="M${b.x + 12} ${b.y0}L${b.x} ${b.y0}L${b.x} ${b.y1}L${b.x + 12} ${b.y1}"/>
  <path pathLength="100" class="cl" id="s01-u2" d="M${u2.x0} ${u2.y}L${u2.x1} ${u2.y}"/>
  <path pathLength="100" class="cp" id="s01-l2" d="M${b.x - 4} ${Math.round((b.y0 + b.y1) / 2)}L312 ${Math.round((b.y0 + b.y1) / 2)}"/>
</svg>
<div class="callout-label l" id="s01-t1" style="top:${u1.y - 19}px">an input meter</div>
<div class="callout-label l" id="s01-t2" style="top:${Math.round((b.y0 + b.y1) / 2) - 19}px">value-blind</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s01-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s01-rig"), { scale: 1, transformOrigin: "40% 18%" }, { scale: 1.025, duration: T, ease: "none" }, S);
    const c = k.word(seg, "consumes") - 0.2;
    k.draw([$("#s01-u1")], c, 0.55, 0, "power2.inOut");
    k.draw([$("#s01-l1")], c + 0.4, 0.35, 0, "power2.out");
    k.rise($("#s01-t1"), c + 0.55, { y: 10, dur: 0.5 });
    const b = k.word(seg, "bill") - 0.25;
    k.draw([$("#s01-b")], b, 0.55, 0, "power2.inOut");
    k.draw([$("#s01-u2")], b + 0.3, 0.5, 0, "power2.inOut");
    k.draw([$("#s01-l2")], b + 0.45, 0.35, 0, "power2.out");
    k.rise($("#s01-t2"), b + 0.6, { y: 10, dur: 0.5 });
  },
};
