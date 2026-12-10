// 11 · The pages. Two crops of the live site's sidebars (10 Dec 2026, 2x stills): the qq section
// (content/docs/meta.json: 14 pages under /docs) and the xo section (content/docs/xo/meta.json:
// 8 pages under /docs/xo). The HUD counts PAGES up to 22 on "twenty-two"; the two section names
// set on "two sections"; each sidebar gets its bracket and its count on its own word, qq then xo.

import { still, CALLOUT_CSS, bracket, label } from "./_kit.mjs";

const QQ = { crop: { x: 104, y: 130, w: 256, h: 718 }, m: { x: 630, y: 208, w: 238 } };
const XO = { crop: { x: 104, y: 130, w: 256, h: 444 }, m: { x: 1090, y: 208, w: 238 } };

export default {
  id: "11",
  css: `${CALLOUT_CSS("s11")}
#s11 .sec { position: absolute; white-space: nowrap; }
#s11 .sec .nm { font: 500 64px/1 "JetBrains Mono", monospace; color: var(--ink); letter-spacing: -1px; }
#s11 .sec .path { margin-top: 14px; font: 400 20px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--muted); }
#s11 .sec.r { text-align: right; }
`,
  html(ctx) {
    const qq = still(ctx, "journey@2x.png", QQ.crop, QQ.m, { id: "s11-qq" });
    const xo = still(ctx, "xodocs@2x.png", XO.crop, XO.m, { id: "s11-xo" });
    const qh = qq.h, xh = xo.h;
    return `${ctx.fig(7, "THE PAGES · LIVE, 10 DEC 2026")}
${qq.html}
${xo.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${bracket("s11-b1", QQ.m.x - 34, QQ.m.y + 6, QQ.m.y + qh - 6, 1, 14)}
  ${bracket("s11-b2", XO.m.x + XO.m.w + 34, XO.m.y + 6, XO.m.y + xh - 6, -1, 14)}
</svg>
<div class="sec r" id="s11-n1" style="right:${1920 - (QQ.m.x - 60)}px;top:${QQ.m.y + 10}px"><div class="nm">qq</div><div class="path">/docs</div></div>
<div class="sec" id="s11-n2" style="left:${XO.m.x + XO.m.w + 60}px;top:${XO.m.y + 10}px"><div class="nm">xo</div><div class="path">/docs/xo</div></div>
${label("s11-t1", QQ.m.x - 60, QQ.m.y + 132, "14 pages", { anchor: "end" })}
${label("s11-t2", XO.m.x + XO.m.w + 60, XO.m.y + 132, "8 pages")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    k.rise($("s11-qq"), S + 0.05, { y: 16, dur: 0.6 });
    k.rise($("s11-xo"), S + 0.2, { y: 16, dur: 0.6 });
    k.counter(S, "PAGES", 0, 0.01);
    k.counter(k.word(seg, "twenty-two") - 0.05, "PAGES", 22, 0.9);
    const two = k.word(seg, "two") - 0.1;
    k.rise($("s11-n1"), two, { y: 10, dur: 0.5 });
    k.rise($("s11-n2"), two + 0.15, { y: 10, dur: 0.5 });
    const qq = k.word(seg, "qq") - 0.1, xo = k.word(seg, "xo") - 0.1;
    k.draw([$("s11-b1")], qq, 0.45, 0, "power2.inOut");
    tl.fromTo($("s11-t1"), { opacity: 0, y: 8, xPercent: -100 }, { opacity: 1, y: 0, xPercent: -100, duration: 0.4, ease: "power3.out" }, qq + 0.15);
    k.draw([$("s11-b2")], xo, 0.45, 0, "power2.inOut");
    k.rise($("s11-t2"), xo + 0.15, { y: 8, dur: 0.4 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("twenty-two"), vol: 0.2 }];
  },
};
