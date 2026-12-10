// 04 · The index. The live index (captured 10 Dec 2026 after the redeploy, one tall
// 1600x1800 view): the masthead, the search box, the topic chips and the page's own count
// line in one mount. On "eighty-three" a ring round "83 WRITINGS"; on "searchable" a ring
// round the search box's left end (its icon and "Search titles, topics and full text"). On
// "newest" a second print of the same page slides in, cropped to the first two rows under the
// featured lead, and a ring draws round the first row's date (10 December 2026). The lead's
// own dek (it has a dash) is left out of both.

import { mount } from "./_mount.mjs";

const CROP_A = { x: 290, y: 150, w: 1020, h: 575 };
const M_A = { x: 330, y: 204, w: 940 };
const CROP_B = { x: 290, y: 1045, w: 1010, h: 650 };
const M_B = { x: 1080, y: 330, w: 700 };

export default {
  id: "04",
  css: `
#s04 .callout-label.l { right: ${1920 - 306}px; text-align: right; }
`,
  html(ctx) {
    const a = mount(ctx, "live-index-tall@2x.png", CROP_A, M_A, { id: "s04-a" });
    const b = mount(ctx, "live-index-tall@2x.png", CROP_B, M_B, { id: "s04-b" });
    const count = [a.X(293), a.Y(671), a.X(389), a.Y(701)];
    const search = [a.X(304), a.Y(490), a.X(606), a.Y(538)];
    const dates = [b.X(295), b.Y(1071), b.X(417), b.Y(1123)];
    const cy = Math.round((count[1] + count[3]) / 2);
    const sy = Math.round((search[1] + search[3]) / 2);
    const dx = Math.round((dates[0] + dates[2]) / 2);
    return `${ctx.fig(1, "THE INDEX · LIVE, 10 DEC 2026")}
${a.html}
${b.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s04-c1" x="${count[0]}" y="${count[1]}" width="${count[2] - count[0]}" height="${count[3] - count[1]}" rx="10"/>
  <path pathLength="100" id="s04-l1" d="M${count[0] - 4} ${cy}L318 ${cy}"/>
  <rect pathLength="100" id="s04-c3" x="${search[0]}" y="${search[1]}" width="${search[2] - search[0]}" height="${search[3] - search[1]}" rx="12"/>
  <path pathLength="100" id="s04-l3" d="M${search[0] - 4} ${sy}L318 ${sy}"/>
  <rect pathLength="100" id="s04-c2" x="${dates[0]}" y="${dates[1]}" width="${dates[2] - dates[0]}" height="${dates[3] - dates[1]}" rx="10"/>
  <path pathLength="100" id="s04-l2" d="M${dx} ${dates[1] - 4}L${dx} 300"/>
</svg>
<div class="callout-label l" id="s04-t1" style="top:${cy - 20}px">the page's count</div>
<div class="callout-label l" id="s04-t3" style="top:${sy - 20}px">full-text search</div>
<div class="callout-label" id="s04-t2" style="left:${dx + 14}px;top:258px">newest first</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s04-a"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s04-a-cam"), { scale: 1.04, transformOrigin: "30% 40%" }, { scale: 1, duration: 2.4, ease: "power2.out" }, S);
    const n = k.word(seg, "eighty-three");
    k.draw([$("#s04-c1")], n - 0.15, 0.6, 0, "power2.inOut");
    k.draw([$("#s04-l1")], n + 0.3, 0.3, 0, "power2.out");
    k.rise($("#s04-t1"), n + 0.4, { y: 10, dur: 0.5 });
    const q = k.word(seg, "searchable");
    k.draw([$("#s04-c3")], q - 0.15, 0.6, 0, "power2.inOut");
    k.draw([$("#s04-l3")], q + 0.3, 0.3, 0, "power2.out");
    k.rise($("#s04-t3"), q + 0.4, { y: 10, dur: 0.5 });
    const nw = k.word(seg, "newest");
    tl.fromTo($("#s04-b"), { opacity: 0, x: 70 }, { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }, nw - 0.55);
    tl.fromTo($("#s04-b-cam"), { scale: 1.03, transformOrigin: "0% 0%" }, { scale: 1, duration: 1.8, ease: "power2.out" }, nw - 0.55);
    k.draw([$("#s04-c2")], nw + 0.05, 0.6, 0, "power2.inOut");
    k.draw([$("#s04-l2")], nw + 0.45, 0.3, 0, "power2.out");
    k.rise($("#s04-t2"), nw + 0.55, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "page", at: ctx.word("newest") - 0.5, vol: 0.2 }];
  },
};
