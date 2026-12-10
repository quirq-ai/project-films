// 04 · Commits per week. The chart card of the local run (public data of 10 Dec 2026). A
// bracket spans the twelve weeks on "twelve" (1,684 commits in all, FACTS.md); a box finds
// the page's own subtitle on "default"; the last bar, full accent where the others are at 70%
// (src/components/weekly-chart.tsx:45-52), is ringed on "seven" with its count, 190.

import { mount } from "./_mount.mjs";

const CROP = { x: 249, y: 200, w: 652, h: 290 };
const M = { x: 330, y: 236, w: 1120 };

export default {
  id: "04",
  css: `
#s04 .callout-label.r { left: 1490px; }
`,
  html(ctx) {
    const m = mount(ctx, "local-home-tall@2x.png", CROP, M, { id: "s04-m" });
    const { X, Y } = m;
    // the twelve columns run 300..876; the plot's top gridline is at y 275
    const bx0 = X(304), bx1 = X(872), by = Y(261), bt = Y(267);
    // the subtitle, 265..537 x 236..252
    const sub = [X(265) - 9, Y(236) - 5, X(537) + 9, Y(252) + 4];
    // the last bar, 838..866 x 374..434
    const bar = [X(838) - 9, Y(374) - 9, X(866) + 9, Y(434) + 6];
    const barY = Math.round((bar[1] + bar[3]) / 2);
    return `${ctx.fig(1, "COMMITS PER WEEK · LOCAL RUN, PUBLIC DATA OF 10 DEC 2026")}
<div class="rig" id="s04-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s04-c1" d="M${bx0} ${bt}L${bx0} ${by}L${bx1} ${by}L${bx1} ${bt}"/>
  <path pathLength="100" id="s04-l1" d="M${bx1 + 6} ${by}L1480 ${by}"/>
  <rect pathLength="100" id="s04-c2" x="${sub[0]}" y="${sub[1]}" width="${sub[2] - sub[0]}" height="${sub[3] - sub[1]}" rx="10"/>
  <rect pathLength="100" id="s04-c3" x="${bar[0]}" y="${bar[1]}" width="${bar[2] - bar[0]}" height="${bar[3] - bar[1]}" rx="10"/>
  <path pathLength="100" id="s04-l3" d="M${bar[2] + 4} ${barY}L1480 ${barY}"/>
</svg>
<div class="callout-label r" id="s04-t1" style="top:${by - 20}px">12 weeks, 1,684 commits</div>
<div class="callout-label r" id="s04-t3" style="top:${barY - 20}px">last 7 days: 190</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s04-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s04-rig"), { scale: 1, transformOrigin: "50% 45%" }, { scale: 1.018, duration: T, ease: "none" }, S);
    const t1 = k.word(seg, "twelve") - 0.1;
    k.draw([$("#s04-c1")], t1, 0.7, 0, "power2.inOut");
    k.draw([$("#s04-l1")], t1 + 0.45, 0.35, 0, "power2.out");
    k.rise($("#s04-t1"), t1 + 0.6, { y: 10, dur: 0.5 });
    k.draw([$("#s04-c2")], k.word(seg, "default") - 0.15, 0.7, 0, "power2.inOut");
    const t3 = k.word(seg, "seven") - 0.15;
    k.draw([$("#s04-c3")], t3, 0.6, 0, "power2.inOut");
    k.draw([$("#s04-l3")], t3 + 0.35, 0.35, 0, "power2.out");
    k.rise($("#s04-t3"), t3 + 0.5, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("seven") - 0.1, vol: 0.16 }];
  },
};
