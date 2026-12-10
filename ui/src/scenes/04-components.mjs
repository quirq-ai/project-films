// 04 · Components. The live components index (ui.quirq.dev/docs/components, 11 Dec 2026),
// cropped past the sidebar. COMPONENTS counts up on "hundred"; the heading "All components
// (166)" is ringed on "sixty-six"; the Category column on "categories". On "Each" a code card
// rises: the real generated wrapper registry/astryx/date-input/date-input.tsx, lines 4 to 10
// (line 1 is a generator comment that carries a dash; lines 2 and 3 are "use client" and a
// blank). Its export line lights on "wrapper"; "Wrap it here to change project-wide
// defaults" is underlined on "change".

import { mount } from "./_mount.mjs";

const CROP = { x: 440, y: 80, w: 850, h: 656 };
const M = { x: 120, y: 214, w: 850 };
const CODE = [
  [4, "/**", "c"],
  [5, " * Date Input, re-exported from Astryx. Wrap it here to change project-wide defaults", "c"],
  [6, " * (see components/ui/button.tsx for an example).", "c"],
  [7, " * Docs: https://astryx.atmeta.com/components/DateInput", "c"],
  [8, " */", "c"],
  [9, 'export { DateInput, DateInput as default } from "@astryxdesign/core/DateInput";', "x"],
  [10, 'export type { DateInputProps } from "@astryxdesign/core/DateInput";', ""],
];

export default {
  id: "04",
  css: `
#s04 .callout-label.r { left: 1012px; }
#s04 .code { position: absolute; left: 930px; top: 214px; width: 880px; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.4); overflow: hidden; }
#s04 .bar { height: 46px; display: flex; align-items: center; justify-content: space-between; padding: 0 20px; border-bottom: 1.5px solid var(--line); font: 500 14px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--muted); }
#s04 .bar b { font-weight: 500; color: var(--ink); }
#s04 .bar em { font-style: normal; color: var(--link); }
#s04 .body { padding: 16px 0 18px; font: 400 15px/25px "JetBrains Mono", monospace; color: var(--ink); }
#s04 .ln { position: relative; display: flex; white-space: pre; padding: 0 16px 0 0; }
#s04 .ln .no { width: 44px; text-align: right; padding-right: 14px; color: var(--muted); flex: none; }
#s04 .ln.c .tx { color: var(--ink2); }
#s04 .ln .hl { position: absolute; left: 44px; right: 8px; top: 1px; bottom: 1px; border-radius: 4px; background: color-mix(in oklab, var(--link) 16%, transparent); transform-origin: 0 50%; }
#s04 .ln .tx { position: relative; font: inherit; color: inherit; }
#s04 .ln.c .tx { color: var(--ink2); }
#s04 .ln .tx u { position: absolute; height: 2.5px; bottom: -1px; background: var(--link); transform-origin: 0 50%; }
`,
  html(ctx) {
    const m = mount(ctx, "live-components@2x.png", CROP, M, { id: "s04-m" });
    const { X, Y } = m;
    // capture pixels (1x) of the parts the narrator names
    const h1 = [X(478), Y(447), X(684), Y(477)];
    const cat = [X(694), Y(543), X(800), Y(736)];
    const yl1 = Math.round((h1[1] + h1[3]) / 2);
    const yl2 = cat[1] - 4;
    const e = ctx.esc;
    const W5 = "Wrap it here to change project-wide defaults";
    const lines = CODE.map(([n, t, c]) => {
      const tx = e(t);
      const at = t.indexOf(W5);
      const body =
        n === 9
          ? `<i class="hl" id="s04-hl"></i><code class="tx">${tx}</code>`
          : n === 5
            ? `<code class="tx">${tx}<u id="s04-u" style="left:${(at * 9).toFixed(1)}px;width:${(W5.length * 9).toFixed(1)}px"></u></code>`
            : `<code class="tx">${tx}</code>`;
      return `<div class="ln ${c}"><span class="no">${n}</span>${body}</div>`;
    }).join("");
    return `${ctx.fig(1, "COMPONENTS · LIVE, 11 DEC 2026")}
<div class="rig" id="s04-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s04-c1" x="${h1[0]}" y="${h1[1]}" width="${h1[2] - h1[0]}" height="${h1[3] - h1[1]}" rx="9"/>
  <path pathLength="100" id="s04-l1" d="M${h1[2] + 4} ${yl1}L1000 ${yl1}"/>
  <rect pathLength="100" id="s04-c2" x="${cat[0]}" y="${cat[1]}" width="${cat[2] - cat[0]}" height="${cat[3] - cat[1]}" rx="10"/>
  <path pathLength="100" id="s04-l2" d="M${cat[2]} ${yl2}L1000 ${yl2}"/>
</svg>
<div class="callout-label r" id="s04-t1" style="top:${yl1 - 20}px">all 166, searchable</div>
<div class="callout-label r" id="s04-t2" style="top:${yl2 - 20}px">in 11 categories</div>
</div>
<div class="code" id="s04-code">
  <div class="bar"><b>registry/astryx/date-input/date-input.tsx</b><span>INSTALLS TO <em>components/ui/</em></span></div>
  <div class="body">${lines}</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s04-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s04-rig"), { scale: 1, transformOrigin: "30% 50%" }, { scale: 1.015, duration: T, ease: "none" }, S);
    k.counter(S, "COMPONENTS", 0, 0.01);
    k.counter(k.word(seg, "hundred") - 0.1, "COMPONENTS", 166, 1.3);
    const beats = [["sixty-six", 1], ["categories", 2]];
    for (const [w, i] of beats) {
      const t = k.word(seg, w) - 0.15;
      k.draw([$(`#s04-c${i}`)], t, 0.6, 0, "power2.inOut");
      k.draw([$(`#s04-l${i}`)], t + 0.35, 0.35, 0, "power2.out");
      k.rise($(`#s04-t${i}`), t + 0.5, { y: 10, dur: 0.5 });
    }
    tl.fromTo($("#s04-code"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, k.word(seg, "Each") - 0.2);
    k.strike($("#s04-hl"), k.word(seg, "wrapper") - 0.1, 0.55, 0);
    k.strike($("#s04-u"), k.word(seg, "change") - 0.1, 0.55, 0);
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    return [
      { name: "tick", at: ctx.word("hundred") + 0.2, vol: 0.16 },
      { name: "tick", at: ctx.word("hundred") + 1.0, vol: 0.18 },
      { name: "page", at: ctx.word("Each") - 0.2, vol: 0.18 },
    ];
  },
};
