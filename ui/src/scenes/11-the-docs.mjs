// 11 · The docs (night). The live docs page of the Analytics Dashboard template
// (ui.quirq.dev/docs/templates/template-dashboard, 11 Dec 2026, shot in real time so its
// chart has drawn). The kind, group and package pills, read from the generated catalog, are
// ringed on "catalog"; on "prerendered" the page's real response header stamps on
// (curl -I, 11 Dec 2026: x-nextjs-prerender: 1); the preview, an iframe of
// /preview/template-dashboard, is ringed on "preview". PREVIEWS counts to 714.

import { mount } from "./_mount.mjs";

const CROP = { x: 440, y: 64, w: 1020, h: 696 };
const M = { x: 150, y: 210, w: 960 };

export default {
  id: "11",
  css: `
#s11 .callout-label.r { left: 1152px; }
#s11 .callout-mono { position: absolute; left: 1152px; font: 500 19px/1 "JetBrains Mono", monospace; color: var(--link); white-space: nowrap; }
#s11 .hdr { position: absolute; left: 1152px; top: 214px; display: flex; align-items: center; gap: 12px; padding: 12px 22px 12px 16px; border: 2px solid var(--link); border-radius: 999px; font: 500 22px/1 "JetBrains Mono", monospace; color: var(--ink); background: var(--surface); white-space: nowrap; }
#s11 .hdr svg { width: 20px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linejoin: round; }
#s11 .hdr em { font-style: normal; color: var(--link); }
#s11 .hdr-note { position: absolute; left: 1168px; top: 278px; font: italic var(--serif-w) 27px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const m = mount(ctx, "rt-tpl-dashboard@2x.png", CROP, M, { id: "s11-m" });
    const { X, Y } = m;
    const pills = [X(478), Y(240), X(940), Y(270)];
    const prev = [X(494), Y(392), X(1276), Y(756)];
    const yp = Math.round((pills[1] + pills[3]) / 2);
    const yv = Math.round((prev[1] + prev[3]) / 2);
    const doc = `<svg viewBox="0 0 22 26"><path d="M2 2h12l6 6v16H2z"/><path d="M14 2v6h6M6 14h10M6 18h8"/></svg>`;
    return `${ctx.fig(7, "A TEMPLATE PAGE · LIVE, 11 DEC 2026")}
<div class="rig" id="s11-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s11-c1" x="${pills[0]}" y="${pills[1]}" width="${pills[2] - pills[0]}" height="${pills[3] - pills[1]}" rx="9"/>
  <path pathLength="100" id="s11-l1" d="M${pills[2] + 4} ${yp}L1140 ${yp}"/>
  <rect pathLength="100" id="s11-c2" x="${prev[0]}" y="${prev[1]}" width="${prev[2] - prev[0]}" height="${prev[3] - prev[1]}" rx="12"/>
  <path pathLength="100" id="s11-l2" d="M${prev[2] + 4} ${yv}L1140 ${yv}"/>
</svg>
<div class="callout-label r" id="s11-t1" style="top:${yp - 20}px">from the catalog</div>
<div class="callout-mono" id="s11-t2a" style="top:${yv - 34}px">/preview/template-dashboard</div>
<div class="callout-label r" id="s11-t2b" style="top:${yv - 2}px">in its own frame</div>
</div>
<div class="hdr" id="s11-hdr">${doc}<span>x-nextjs-prerender: <em>1</em></span></div>
<div class="hdr-note" id="s11-hn">every docs page, prerendered</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s11-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s11-rig"), { scale: 1, transformOrigin: "40% 50%" }, { scale: 1.016, duration: T, ease: "none" }, S);
    const t1 = k.word(seg, "catalog") - 0.15;
    k.draw([$("#s11-c1")], t1, 0.55, 0, "power2.inOut");
    k.draw([$("#s11-l1")], t1 + 0.35, 0.35, 0, "power2.out");
    k.rise($("#s11-t1"), t1 + 0.5, { y: 10, dur: 0.5 });
    const pr = k.word(seg, "prerendered");
    tl.fromTo($("#s11-hdr"), { opacity: 0, scale: 1.25, transformOrigin: "20% 50%" }, { opacity: 1, scale: 1, duration: 0.45, ease: "power4.out" }, pr - 0.1);
    k.rise($("#s11-hn"), pr + 0.35, { y: 10, dur: 0.5 });
    const t2 = k.word(seg, "preview") - 0.15;
    k.draw([$("#s11-c2")], t2, 0.7, 0, "power2.inOut");
    k.draw([$("#s11-l2")], t2 + 0.45, 0.35, 0, "power2.out");
    k.rise($("#s11-t2a"), t2 + 0.6, { y: 10, dur: 0.5 });
    k.rise($("#s11-t2b"), k.word(seg, "frame") - 0.2, { y: 10, dur: 0.5 });
    k.counter(S, "PREVIEWS", 0, 0.01);
    k.counter(t2 + 0.1, "PREVIEWS", 714, 1.3);
  },
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("prerendered") - 0.12, vol: 0.22 },
      { name: "tick", at: ctx.word("preview") + 0.3, vol: 0.16 },
      { name: "tick", at: ctx.word("preview") + 1.1, vol: 0.18 },
    ];
  },
};
