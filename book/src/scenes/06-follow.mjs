// 06 · Follow. The private status page from a local run of the same code (quirq-ai/book at
// 3eee1d3, illustrative request), before and after the agent confirms. The link's shape
// stamps on "private" (id and token stay placeholders: a real token never shows); the
// waiting pill is ringed on "wait"; on "confirmed" the second page arrives and its pill
// is ringed in the accent.

import { mount } from "./_mount.mjs";

const A = { x: 505, y: 256, w: 590, h: 488 };
const B = { x: 505, y: 266, w: 590, h: 468 };
const MA = { x: 200, y: 268, w: 620 };
const MB = { x: 1080, y: 288, w: 620 };

export default {
  id: "06",
  css: `
#s06 .link { position: absolute; left: 200px; top: 196px; display: flex; align-items: center; gap: 12px; padding: 10px 20px 10px 16px; border: 2px solid var(--link); border-radius: 999px; font: 500 21px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink); background: color-mix(in oklab, var(--surface) 80%, transparent); }
#s06 .link svg { width: 18px; height: 22px; stroke: var(--link); stroke-width: 2.2; fill: none; }
#s06 .link em { font-style: normal; color: var(--link); }
#s06 .tag { position: absolute; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
`,
  html(ctx) {
    const a = mount(ctx, "local-status-pending@2x.png", A, MA, { id: "s06-a" });
    const b = mount(ctx, "local-status-confirmed@2x.png", B, MB, { id: "s06-b" });
    // the status pills, in capture pixels
    const pa = [a.X(552), a.Y(534), a.X(743), a.Y(573)];
    const pb = [b.X(552), b.Y(545), b.X(652), b.Y(584)];
    const ay = Math.round((a.Y(450) + a.Y(470)) / 2);
    return `${ctx.fig(3, "THE STATUS PAGE · LOCAL RUN")}
<div class="link" id="s06-link"><svg viewBox="0 0 16 18"><rect x="2" y="8" width="12" height="9" rx="1.5"/><path d="M4.5 8V5.5a3.5 3.5 0 0 1 7 0V8"/></svg><span>/r/<em>&lt;id&gt;</em>#<em>&lt;token&gt;</em></span></div>
${a.html}
${b.html}
<div class="tag" id="s06-ta" style="left:${MA.x}px;top:${MA.y + a.h + 30}px">PENDING</div>
<div class="tag" id="s06-tb" style="left:${MB.x}px;top:${MB.y + b.h + 30}px">AFTER YOUR AGENT CONFIRMS</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s06-ra" x="${pa[0]}" y="${pa[1]}" width="${pa[2] - pa[0]}" height="${pa[3] - pa[1]}" rx="9"/>
  <rect pathLength="100" id="s06-rb" x="${pb[0]}" y="${pb[1]}" width="${pb[2] - pb[0]}" height="${pb[3] - pb[1]}" rx="9"/>
  <path pathLength="100" id="s06-ar" d="M${MA.x + MA.w + 40} ${ay}L${MB.x - 40} ${ay}M${MB.x - 54} ${ay - 9}L${MB.x - 40} ${ay}L${MB.x - 54} ${ay + 9}"/>
</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s06-a"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    k.fade($("#s06-ta"), S + 0.5, 0.5);
    const priv = k.word(seg, "private");
    tl.fromTo($("#s06-link"), { opacity: 0, scale: 1.25, transformOrigin: "20% 50%" }, { opacity: 1, scale: 1, duration: 0.45, ease: "power4.out" }, priv - 0.1);
    k.draw([$("#s06-ra")], k.word(seg, "wait") - 0.15, 0.6, 0, "power2.inOut");
    const then = k.word(seg, "then");
    k.draw([$("#s06-ar")], then, 0.7, 0, "power2.inOut");
    const conf = k.word(seg, "confirmed");
    tl.fromTo($("#s06-b"), { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }, then + 0.35);
    k.fade($("#s06-tb"), then + 0.7, 0.5);
    k.draw([$("#s06-rb")], conf - 0.05, 0.6, 0, "power2.inOut");
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("confirmed") + 0.05, vol: 0.3 }];
  },
};
