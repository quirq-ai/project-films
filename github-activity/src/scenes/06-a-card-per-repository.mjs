// 06 · A card per repository. The list under the chart (local run, public data of
// 10 Dec 2026), its first two rows only: further down, CI and releases were not fetched for
// the local stand-in, so those cards are not shown (FACTS.md, "The local runs"). On "card" a
// ring finds xo-space; on "language" the list sinks back and that card comes up close, and
// its parts are ringed as they are named (src/components/repo-list.tsx): language, CI
// status, open pull requests and issues, latest release, and the twelve-week sparkline.

import { mount } from "./_mount.mjs";

const CROP_A = { x: 248, y: 636, w: 1104, h: 434 };
const M_A = { x: 330, y: 230, w: 1260 };
const CROP_B = { x: 992, y: 725, w: 360, h: 166 };
const M_B = { x: 560, y: 292, w: 800 };

export default {
  id: "06",
  css: `
#s06 .callout-label.l { right: ${1920 - 532}px; text-align: right; }
#s06 .callout-label.r { left: 1392px; }
#s06 .callout-label.b { text-align: center; }
#s06 #s06-t2 { width: 180px; margin-left: -90px; }
#s06 #s06-t3 { width: 290px; margin-left: -145px; }
`,
  html(ctx) {
    const a = mount(ctx, "local-home-tall@2x.png", CROP_A, M_A, { id: "s06-a" });
    const b = mount(ctx, "local-home-tall@2x.png", CROP_B, M_B, { id: "s06-b" });
    const { X, Y, s } = b;
    // xo-space in the list (992..1352 x 725..891)
    const ra = [a.X(992) - 8, a.Y(725) - 8, a.X(1352) + 8, a.Y(891) + 8];
    // rounded boxes; the language line and the release line sit 4 px apart at 1x, so the pads between them are thin
    const box = (x0, x1, y0, y1, [l, t, r, b]) => { const o = { x0: Math.round(X(x0) - l), y0: Math.round(Y(y0) - t), x1: Math.round(X(x1) + r), y1: Math.round(Y(y1) + b) }; o.cx = Math.round((o.x0 + o.x1) / 2); o.cy = Math.round((o.y0 + o.y1) / 2); return o; };
    const rect = (id, o) => `<rect pathLength="100" id="${id}" x="${o.x0}" y="${o.y0}" width="${o.x1 - o.x0}" height="${o.y1 - o.y0}" rx="11"/>`;
    const lang = box(1009, 1060, 838, 854, [8, 6, 8, 3]);
    const ci = box(1072, 1128, 838, 854, [8, 6, 8, 3]);
    const prs = box(1140, 1244, 838, 854, [8, 6, 8, 3]);
    const rel = box(1009, 1052, 858, 874, [8, 3, 8, 6]);
    const sp = [X(1241) - 10, Y(742) - 10, X(1335) + 10, Y(770) + 10];
    const spY = Math.round((sp[1] + sp[3]) / 2);
    const below = 716;
    return `${ctx.fig(3, "A CARD PER REPOSITORY · LOCAL RUN, PUBLIC DATA OF 10 DEC 2026")}
<div class="rig" id="s06-ra" style="position:absolute;inset:0">
${a.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s06-c0" x="${ra[0]}" y="${ra[1]}" width="${ra[2] - ra[0]}" height="${ra[3] - ra[1]}" rx="14"/>
</svg>
</div>
<div class="rig" id="s06-rb" style="position:absolute;inset:0">
${b.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${rect("s06-c1", lang)}
  <path pathLength="100" id="s06-l1" d="M${lang.x0 - 4} ${lang.cy}L542 ${lang.cy}"/>
  ${rect("s06-c2", ci)}
  <path pathLength="100" id="s06-l2" d="M${ci.cx} ${ci.y1 + 2}L${ci.cx} ${below - 6}"/>
  ${rect("s06-c3", prs)}
  <path pathLength="100" id="s06-l3" d="M${prs.cx + 40} ${prs.y1 + 2}L${prs.cx + 90} ${below - 6}"/>
  ${rect("s06-c4", rel)}
  <path pathLength="100" id="s06-l4" d="M${rel.x0 - 4} ${rel.cy}L542 ${rel.cy}"/>
  <rect pathLength="100" id="s06-c5" x="${sp[0]}" y="${sp[1]}" width="${sp[2] - sp[0]}" height="${sp[3] - sp[1]}" rx="10"/>
  <path pathLength="100" id="s06-l5" d="M${sp[2] + 4} ${spY}L1382 ${spY}"/>
</svg>
<div class="callout-label l" id="s06-t1" style="top:${lang.cy - 20}px">language</div>
<div class="callout-label b" id="s06-t2" style="left:${ci.cx}px;top:${below}px">CI status</div>
<div class="callout-label b" id="s06-t3" style="left:${prs.cx + 90}px;top:${below}px">open PRs and issues</div>
<div class="callout-label l" id="s06-t4" style="top:${rel.cy - 20}px">latest release</div>
<div class="callout-label r" id="s06-t5" style="top:${spY - 20}px">12 weeks of commits</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the list slides up from under the chart and feed
    tl.fromTo($("#s06-a"), { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, S + 0.05);
    k.draw([$("#s06-c0")], k.word(seg, "card") - 0.1, 0.6, 0, "power2.inOut");
    // the list sinks back and xo-space comes up close
    const tb = k.word(seg, "language") - 0.6;
    tl.fromTo($("#s06-ra"), { opacity: 1, scale: 1, transformOrigin: "60% 40%" }, { opacity: 0.06, scale: 0.97, duration: 0.6, ease: "power2.inOut", immediateRender: false }, tb);
    tl.fromTo($("#s06-b"), { opacity: 0, y: 30, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power3.out" }, tb + 0.15);
    tl.fromTo($("#s06-rb"), { scale: 1, transformOrigin: "50% 45%" }, { scale: 1.015, duration: Math.max(0.2, S + T - tb), ease: "none" }, tb);
    const beats = [["language", 1], ["CI", 2], ["pull", 3], ["release", 4], ["twelve-week", 5]];
    for (const [w, i] of beats) {
      const t = k.word(seg, w) - 0.15;
      k.draw([$(`#s06-c${i}`)], t, 0.55, 0, "power2.inOut");
      k.draw([$(`#s06-l${i}`)], t + 0.3, 0.3, 0, "power2.out");
      k.rise($(`#s06-t${i}`), t + 0.4, { y: 10, dur: 0.45 });
    }
  },
  sfx(ctx) {
    return [{ name: "whoosh", at: ctx.word("language") - 0.55, vol: 0.12 }];
  },
};
