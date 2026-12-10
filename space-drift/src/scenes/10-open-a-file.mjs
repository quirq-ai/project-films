// 10 · Open a file (night). Live, 10 Dec 2026: on the surface the app offers "E · README.md ·
// OPEN" beside the atom the ship faces (ringed on "E"); on "opens" the reader it opened rises
// beside it ("SPACE DRIFT / LOCAL READER", README.md, MD / 26 KB); its footer, "Read-only ·
// Your file stays on this computer.", is boxed on "read-only". In browser modes the reader
// takes the file from the chosen folder (public/viewer.js:113 to :117, FACTS.md).
// Product text inside the reader capture keeps its own punctuation (see STORYBOARD.md).

import { mount } from "./_mount.mjs";

const CA = { x: 520, y: 380, w: 600, h: 400 };
const MA = { x: 150, y: 300, w: 600 };
const CB = { x: 240, y: 66, w: 1120, h: 869 };
const MB = { x: 990, y: 214, w: 800 };

export default {
  id: "10",
  css: `
#s10 .cl { stroke: #a9c2ff; stroke-width: 2.6; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#s10 .cp { stroke: var(--link); stroke-width: 2.2; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#s10 .callout-label.l { text-align: right; }
#s10 .callout-label.two { white-space: normal; width: 190px; line-height: 1.15; }
`,
  html(ctx) {
    const a = mount(ctx, "surface@2x.png", CA, MA, { id: "s10-a" });
    const b = mount(ctx, "reader@2x.png", CB, MB, { id: "s10-b" });
    const e = { x0: a.X(735), x1: a.X(865), y: Math.round((a.Y(543) + a.Y(556)) / 2) };
    const ec = { cx: Math.round((e.x0 + e.x1) / 2), cy: e.y, rx: Math.round((e.x1 - e.x0) / 2) + 18, ry: 20 };
    const ly = a.Y(514);
    const AR = MA.x + MA.w;
    const f = { x: b.X(269) - 6, y: b.Y(903) - 7, w: b.X(464) - b.X(269) + 12, h: b.Y(917) - b.Y(903) + 14 };
    const fy = Math.round(f.y + f.h / 2);
    return `${ctx.fig(6, "OPEN A FILE · LIVE, 10 DEC 2026")}
${a.html}
${b.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" class="cl" id="s10-c1" cx="${ec.cx}" cy="${ec.cy}" rx="${ec.rx}" ry="${ec.ry}"/>
  <path pathLength="100" class="cl" id="s10-l1a" d="M${ec.cx + ec.rx + 3} ${ec.cy}L${ec.cx + ec.rx + 30} ${ly}H${AR}"/>
  <path pathLength="100" class="cp" id="s10-l1b" d="M${AR + 6} ${ly}H${AR + 30}"/>
  <rect pathLength="100" class="cl" id="s10-c2" x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}" rx="8"/>
  <path pathLength="100" class="cl" id="s10-l2a" d="M${f.x - 4} ${fy}H${MB.x}"/>
  <path pathLength="100" class="cp" id="s10-l2b" d="M${MB.x - 6} ${fy}H900"/>
</svg>
<div class="callout-label two" id="s10-t1" style="left:${AR + 40}px;top:${ly - 20}px">press E beside an atom</div>
<div class="callout-label l" id="s10-t2" style="right:${1920 - 890}px;top:${fy - 20}px">read-only, from the chosen folder</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s10-a"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s10-a-cam"), { scale: 1.05, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    // "E": the app's own prompt beside the atom
    const e = k.word(seg, "E") - 0.15;
    k.draw([$("#s10-c1")], e, 0.5, 0, "power2.inOut");
    k.draw([$("#s10-l1a")], e + 0.3, 0.3, 0, "power2.out");
    k.draw([$("#s10-l1b")], e + 0.55, 0.15, 0, "power2.out");
    k.rise($("#s10-t1"), e + 0.6, { y: 10, dur: 0.5 });
    // "opens": the reader rises beside the surface
    const o = k.word(seg, "opens") - 0.2;
    tl.fromTo($("#s10-b"), { opacity: 0, y: 30, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power3.out" }, o);
    tl.fromTo($("#s10-a"), { opacity: 1 }, { opacity: 0.55, duration: 0.6, ease: "none", immediateRender: false }, o + 0.1);
    // "read-only": its footer
    const r = k.word(seg, "read-only") - 0.1;
    k.draw([$("#s10-c2")], r, 0.5, 0, "power2.inOut");
    k.draw([$("#s10-l2a")], r + 0.3, 0.1, 0, "power2.out");
    k.draw([$("#s10-l2b")], r + 0.38, 0.25, 0, "power2.out");
    k.rise($("#s10-t2"), r + 0.55, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "keys", at: ctx.word("E") - 0.05, vol: 0.16 }, { name: "page", at: ctx.word("opens") - 0.15, vol: 0.2 }];
  },
};
