// 01 · Fifty-seven. The hook: the live Main Page of wiki.quirq.dev (captured 10 Dec 2026,
// snapshot of 9 Dec), the camera tight on the welcome box, which fills the mount. REPOSITORIES
// counts to the live 57 as the narrator says it; the three numbers are underlined on their
// words; on "every file traced back to its source" the camera pulls back to the whole page.

import { mount } from "./_mount.mjs";
import { HOME_CROP as C, HOME_M as M, homeTight } from "./_wiki.mjs";

// the welcome box, centred and filling the mount (as the close frames it again)
const { h, lx, ly, Z, tx, ty, o } = homeTight();

export default {
  id: "01",
  css: `
#s01 .live { position: absolute; left: 120px; top: 168px; display: flex; align-items: center; gap: 14px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s01 .live b { font-weight: 500; color: var(--link); }
#s01 .live i { display: block; width: 40px; height: 1.5px; background: var(--line); }
#s01 .dot { width: 9px; height: 9px; border-radius: 50%; background: var(--link); }
#s01 .co { position: absolute; left: 0; top: 0; overflow: visible; }
#s01 .co path { fill: none; stroke: var(--link); stroke-width: 2.6; stroke-linecap: round; stroke-dasharray: 100 110; }
`,
  html(ctx) {
    const u = (x0, x1) => `M${lx(x0)} ${ly(366)}L${lx(x1)} ${ly(366)}`;
    const co = `<svg class="co" width="${M.w}" height="${h}" viewBox="0 0 ${M.w} ${h}">
  <path pathLength="100" id="s01-u1" d="${u(1043, 1101)}"/>
  <path pathLength="100" id="s01-u2" d="${u(1120, 1180)}"/>
  <path pathLength="100" id="s01-u3" d="${u(1198, 1285)}"/>
</svg>`;
    const m = mount(ctx, "home@2x.png", C, M, { id: "s01-m", extra: co });
    const cfg = `<i id="s01-cfg" hidden data-z="${Z}" data-tx="${tx}" data-ty="${ty}" data-o="${o}"></i>`;
    return `${cfg}<div class="live" id="s01-live"><span class="dot"></span><b>LIVE</b><i></i><span>WIKI.QUIRQ.DEV · 10 DEC 2026</span></div>
${m.html}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (q) => el.querySelector(q);
    const w = (x) => k.word(seg, x);
    tl.fromTo($("#s01-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S);
    tl.fromTo($("#s01-live"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.15);
    // tight on the welcome box, a slow push, then back to the page on "every"
    const cam = $("#s01-m-cam"), cfg = $("#s01-cfg").dataset;
    const Z = +cfg.z, tx = +cfg.tx, ty = +cfg.ty;
    const back = w("every") - 0.1, home = w("source") + 0.45;
    tl.fromTo(cam, { scale: Z, x: tx, y: ty, transformOrigin: cfg.o }, { scale: Z * 1.035, x: tx, y: ty, duration: back - S, ease: "none" }, S);
    tl.fromTo(cam, { scale: Z * 1.035, x: tx, y: ty }, { scale: 1, x: 0, y: 0, duration: home - back, ease: "power3.inOut", immediateRender: false }, back);
    tl.fromTo(cam, { scale: 1 }, { scale: 1.012, duration: Math.max(0.2, S + T - home), ease: "none", immediateRender: false }, home);
    // the count, and the three numbers on their words
    k.counter(w("fifty-seven") + 0.05, "REPOSITORIES", 57, 1.1);
    k.draw([$("#s01-u1")], w("fifty-seven") + 0.1, 0.55, 0, "power2.out");
    k.draw([$("#s01-u2")], w("seventeen") + 0.1, 0.55, 0, "power2.out");
    k.draw([$("#s01-u3")], w("every") - 0.2, 0.5, 0, "power2.out");
  },
  sfx(ctx) {
    const t = ctx.word("fifty-seven");
    return [
      { name: "tick", at: t + 0.15, vol: 0.18 },
      { name: "tick", at: t + 0.55, vol: 0.18 },
      { name: "tick", at: t + 1.05, vol: 0.2 },
      { name: "page", at: ctx.word("every") - 0.1, vol: 0.16 },
    ];
  },
};
