// 02 · This is xo-swim. The whole Home screen, dark by default (index.html:7), from the
// LOCAL RUN (FACTS.md: HEAD b9181e0 against a stand-in with made-up data). The codename
// lands on "xo-swim" with its expansion from README.md:3, "Smart Work & Ideas Management";
// a ring finds the product's own brand on "XO Space's"; on "attention" a line underlines the
// screen's own headline, "Four things are worth your time." (js/app.js:344).

import { mount, MCAP_CSS, withHalo, HALO_CSS } from "./_kit.mjs";

const CROP = { x: 0, y: 0, w: 1600, h: 1000 };
const M = { x: 776, y: 236, w: 1010 };

export default {
  id: "02",
  css: MCAP_CSS("s02") + HALO_CSS("s02") + `
#s02 .name { position: absolute; left: 116px; top: 318px; width: 600px; }
#s02 .kick { font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 6px; color: var(--muted); }
#s02 .nm { margin-top: 22px; font: var(--display-w) 150px/1 var(--display); color: var(--ink); letter-spacing: -0.01em; white-space: nowrap; }
#s02 .exp { margin-top: 30px; font: italic var(--serif-w) 38px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
#s02 .exp b { font-weight: inherit; color: var(--link); }
#s02 .dek { margin-top: 40px; font: 400 20px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--ink2); }
`,
  html(ctx) {
    const s = M.w / CROP.w;
    const c = (v) => Math.round(v * s); // page px to cam px (the cam is the mount)
    const h = Math.round(CROP.h * s);
    // callouts ride inside the cam, so the slow push-in carries them with the screen; the push
    // is anchored on the left edge so the brand and its ring are never cut
    const svg = `<svg class="callouts" viewBox="0 0 ${M.w} ${h}" width="${M.w}" height="${h}">
  ${withHalo(`<ellipse pathLength="100" id="s02-c1" cx="${c(63)}" cy="${c(32)}" rx="${c(57)}" ry="${c(16) + 6}"/>`)}
  ${withHalo(`<path pathLength="100" id="s02-c2" d="M${c(628)} ${c(158)}L${c(1026)} ${c(158)}"/>`)}
</svg>`;
    const m = mount(ctx, "home-dark@2x.png", CROP, M, { id: "s02-m", extra: svg });
    return `${ctx.fig(2, "HOME · LOCAL RUN, MADE-UP DATA")}
<div class="mcap" id="s02-cap" style="left:${M.x}px;top:${M.y - 40}px">XO SPACE · DARK BY DEFAULT · 1600 × 1000</div>
${m.html}
<div class="name" id="s02-name">
  <div class="kick" id="s02-kick">CODENAME</div>
  <div class="nm" id="s02-nm">xo-swim</div>
  <div class="exp" id="s02-exp"><b>S</b>mart <b>W</b>ork &amp; <b>I</b>deas <b>M</b>anagement</div>
  <div class="dek" id="s02-dek">XO SPACE'S WEB UI</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s02-m"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, S + 0.02);
    tl.fromTo($("#s02-cap"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S + 0.35);
    tl.fromTo($("#s02-m-cam"), { scale: 1, transformOrigin: "0% 25%" }, { scale: 1.035, duration: T, ease: "none" }, S);
    // the codename, on "xo-swim"
    tl.fromTo($("#s02-kick"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.15);
    const nm = k.word(seg, "xo-swim") - 0.1;
    tl.fromTo($("#s02-nm"), { opacity: 0, y: 26, clipPath: "inset(0 0 100% 0)" }, { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "power3.out" }, nm);
    k.rise($("#s02-exp"), nm + 0.55, { y: 14, dur: 0.6 });
    // the product's own brand, on "XO Space's"
    k.draw([$("#s02-c1h"), $("#s02-c1")], k.word(seg, "XO") - 0.1, 0.6, 0, "power2.out");
    k.rise($("#s02-dek"), k.word(seg, "web") - 0.1, { y: 10, dur: 0.5 });
    // its headline, on "attention"
    k.draw([$("#s02-c2h"), $("#s02-c2")], k.word(seg, "attention") - 0.2, 0.6, 0, "power2.inOut");
  },
};
