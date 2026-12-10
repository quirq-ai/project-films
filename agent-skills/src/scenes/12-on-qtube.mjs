// 12 · On qtube. The one frame that says how this series was made. qtube's live home page
// (tube.quirq.dev, signed out, 11 Dec 2026): "42 narrated explainers, one for each project, 68
// minutes in all" ringed on "forty-two"; the grid of films bracketed on "working copy" (they
// were made with a working copy of explainer-film, FACTS.md); THIS FILM TOO lands on "one".
// FILMS 42.

import { mount } from "./_mount.mjs";

const CROP = { x: 20, y: 10, w: 1480, h: 870 };
const M = { x: 110, y: 222, w: 1100 };

export default {
  id: "12",
  css: `
#s12 .callout-label.r { left: 1252px; }
#s12 .stamp { position: absolute; left: 1252px; top: 778px; padding: 12px 18px; border: 2px solid var(--link); border-radius: 8px; font: 500 18px/1.35 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--link); background: var(--surface); white-space: nowrap; }
`,
  html(ctx) {
    const m = mount(ctx, "qtube-home@2x.png", CROP, M, { id: "s12-m" });
    const { X, Y } = m;
    const sub = [X(118), Y(150), X(712), Y(181)];
    const subMid = Math.round((sub[1] + sub[3]) / 2);
    const grid = [Y(282), Y(876)];
    const gx = X(1488);
    const gridMid = Math.round((grid[0] + grid[1]) / 2);
    return `${ctx.fig(8, "QTUBE · LIVE, 11 DEC 2026")}
<div class="rig" id="s12-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s12-r1" x="${sub[0]}" y="${sub[1]}" width="${sub[2] - sub[0]}" height="${sub[3] - sub[1]}" rx="6"/>
  <path pathLength="100" id="s12-l1" d="M${sub[2] + 8} ${subMid}L1240 ${subMid}"/>
  <path pathLength="100" id="s12-r2" d="M${gx - 10} ${grid[0]}L${gx} ${grid[0]}L${gx} ${grid[1]}L${gx - 10} ${grid[1]}"/>
  <path pathLength="100" id="s12-l2" d="M${gx} ${gridMid}L1240 ${gridMid}"/>
</svg>
<div class="callout-label r" id="s12-t1" style="top:${subMid - 19}px">42 films, 68 minutes</div>
<div class="callout-label r" id="s12-t2" style="top:${gridMid - 34}px">made with a working<br>copy of explainer-film</div>
</div>
<div class="stamp" id="s12-stamp">THIS FILM TOO<br>11 DEC 2026</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s12-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s12-rig"), { scale: 1, transformOrigin: "30% 40%" }, { scale: 1.015, duration: T, ease: "none" }, S);
    const beats = [[k.word(seg, "forty-two") - 0.1, 1], [k.word(seg, "working") - 0.15, 2]];
    for (const [t, i] of beats) {
      k.draw([$(`#s12-r${i}`)], t, 0.6, 0, "power2.inOut");
      k.draw([$(`#s12-l${i}`)], t + 0.35, 0.35, 0, "power2.out");
      k.rise($(`#s12-t${i}`), t + 0.45, { y: 10, dur: 0.5 });
    }
    k.pop($("#s12-stamp"), k.word(seg, "one") - 0.1, { from: 0.85 });
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("one") - 0.05, vol: 0.22 }];
  },
};
