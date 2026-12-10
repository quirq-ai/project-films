// 07 · A page per repository. A card links to /owner/name (src/components/repo-list.tsx:68);
// the local run's page for quirq-ai/space-hub (public data of 10 Dec 2026), in two crops: its
// head and numbers above, its latest commits and open pull requests below
// (src/app/[owner]/[repo]/page.tsx; 20 of each at most, src/lib/github.ts:430,434). Rings
// on "own" (the title), "commits" and "pull".

import { mount } from "./_mount.mjs";

const CROP_A = { x: 240, y: 76, w: 1120, h: 236 };
const M_A = { x: 380, y: 214, w: 1160 };
const CROP_B = { x: 240, y: 762, w: 1120, h: 262 };
const M_B = { x: 380, y: 498, w: 1160 };

export default {
  id: "07",
  css: `
#s07 .callout-label.l { right: ${1920 - 352}px; text-align: right; }
#s07 .callout-label.r { left: 1574px; }
`,
  html(ctx) {
    const a = mount(ctx, "local-repo-space-hub@2x.png", CROP_A, M_A, { id: "s07-a" });
    const b = mount(ctx, "local-repo-space-hub@2x.png", CROP_B, M_B, { id: "s07-b" });
    // the title, 248..467 x 117..148
    const t = [a.X(248) - 10, a.Y(117) - 8, a.X(467) + 10, a.Y(148) + 8];
    const tY = Math.round((t[1] + t[3]) / 2);
    // the two panel heads, 265..369 and 829..956 x 783..801
    const c = [b.X(265) - 10, b.Y(783) - 8, b.X(369) + 10, b.Y(801) + 8];
    const p = [b.X(829) - 10, b.Y(783) - 8, b.X(956) + 10, b.Y(801) + 8];
    const hY = Math.round((c[1] + c[3]) / 2);
    return `${ctx.fig(4, "QUIRQ-AI/SPACE-HUB · LOCAL RUN, PUBLIC DATA OF 10 DEC 2026")}
<div class="rig" id="s07-rig" style="position:absolute;inset:0">
${a.html}
${b.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s07-c1" x="${t[0]}" y="${t[1]}" width="${t[2] - t[0]}" height="${t[3] - t[1]}" rx="10"/>
  <path pathLength="100" id="s07-l1" d="M${t[0] - 4} ${tY}L362 ${tY}"/>
  <rect pathLength="100" id="s07-c2" x="${c[0]}" y="${c[1]}" width="${c[2] - c[0]}" height="${c[3] - c[1]}" rx="10"/>
  <path pathLength="100" id="s07-l2" d="M${c[0] - 4} ${hY}L362 ${hY}"/>
  <rect pathLength="100" id="s07-c3" x="${p[0]}" y="${p[1]}" width="${p[2] - p[0]}" height="${p[3] - p[1]}" rx="10"/>
  <path pathLength="100" id="s07-l3" d="M${p[2] + 4} ${hY}L1564 ${hY}"/>
</svg>
<div class="callout-label l" id="s07-t1" style="top:${tY - 20}px">its own page</div>
<div class="callout-label l" id="s07-t2" style="top:${hY - 20}px">the latest 20</div>
<div class="callout-label r" id="s07-t3" style="top:${hY - 20}px">open, up to 20</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s07-a"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s07-b"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.3);
    tl.fromTo($("#s07-rig"), { scale: 1, transformOrigin: "50% 45%" }, { scale: 1.016, duration: T, ease: "none" }, S);
    const beats = [["own", 1], ["commits", 2], ["pull", 3]];
    for (const [w, i] of beats) {
      const t = k.word(seg, w) - 0.15;
      k.draw([$(`#s07-c${i}`)], t, 0.55, 0, "power2.inOut");
      k.draw([$(`#s07-l${i}`)], t + 0.3, 0.3, 0, "power2.out");
      k.rise($(`#s07-t${i}`), t + 0.4, { y: 10, dur: 0.45 });
    }
  },
  sfx(ctx) {
    return [{ name: "page", at: ctx.seg.start + 0.25, vol: 0.14 }];
  },
};
