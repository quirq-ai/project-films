// 14 · Play and search. Three pieces of the LOCAL RUN: Theo's line about the rakes (its time,
// 0:14, clicked), the player it started (playing, at 0:16 of 0:28), and the list searched for
// "rakes", a word that is in no title and no note, only in what was said.

import { mount } from "./_mount.mjs";

const CROP_1 = { x: 382, y: 855, w: 640, h: 56 };
const M_1 = { x: 150, y: 246, w: 1000 };
const CROP_2 = { x: 386, y: 298, w: 336, h: 48 };
const M_2 = { x: 1250, y: 252, w: 510 };
const CROP_3 = { x: 380, y: 16, w: 940, h: 212 };
const M_3 = { x: 150, y: 420, w: 1610 };

export default {
  id: "14",
  css: `
#s14 .callout-label.s { font-size: 27px; }
`,
  html(ctx) {
    const a = mount(ctx, "line-play@2x.png", CROP_1, M_1, { id: "s14-a" });
    const b = mount(ctx, "line-play@2x.png", CROP_2, M_2, { id: "s14-b" });
    const c = mount(ctx, "search@2x.png", CROP_3, M_3, { id: "s14-c" });
    const ring = (id, m, x0, y0, x1, y1, r = 8) => `<rect pathLength="100" id="${id}" x="${m.X(x0) - 8}" y="${m.Y(y0) - 7}" width="${m.X(x1) - m.X(x0) + 16}" height="${m.Y(y1) - m.Y(y0) + 14}" rx="${r}"/>`;
    const ay = Math.round((M_1.y + a.h / 2 + M_2.y + b.h / 2) / 2);
    return `${ctx.fig(10, "PLAY AND SEARCH · LOCAL RUN")}
${a.html}
${b.html}
${c.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${ring("s14-r1", a, 392, 866, 420, 879)}
  <path pathLength="100" id="s14-ar" d="M${M_1.x + M_1.w + 22} ${ay}L${M_2.x - 26} ${ay}M${M_2.x - 40} ${ay - 10}L${M_2.x - 26} ${ay}L${M_2.x - 40} ${ay + 10}"/>
  ${ring("s14-r2", b, 636, 313, 714, 331)}
  ${ring("s14-r3", c, 1010, 25, 1315, 72, 14)}
  <path pathLength="100" id="s14-u" d="M${c.X(780)} ${c.Y(201)}L${c.X(811)} ${c.Y(201)}"/>
  <path pathLength="100" id="s14-l" d="M${c.X(795)} ${c.Y(205)}L${c.X(795)} ${M_3.y + c.h + 34}"/>
</svg>
<div class="callout-label s" id="s14-t2" style="left:${b.X(560)}px;top:${M_2.y + b.h + 22}px">playing from 0:14</div>
<div class="callout-label s" id="s14-t3" style="left:${c.X(795) + 16}px;top:${M_3.y + c.h + 20}px">found in what was said, not in the title or notes</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s14-a"), { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s14-b"), { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }, S + 0.15);
    tl.fromTo($("#s14-c"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.25);
    k.draw([$("#s14-r1")], k.word(seg, "Click") - 0.1, 0.45, 0, "power2.out");
    const hear = k.word(seg, "hear") - 0.3;
    k.draw([$("#s14-ar")], hear, 0.5, 0, "power2.out");
    k.draw([$("#s14-r2")], hear + 0.3, 0.45, 0, "power2.out");
    k.rise($("#s14-t2"), hear + 0.4, { y: 8, dur: 0.45 });
    k.draw([$("#s14-r3")], k.word(seg, "search") - 0.2, 0.55, 0, "power2.inOut");
    const wd = k.word(seg, "word") - 0.2;
    k.draw([$("#s14-u")], wd, 0.35, 0, "power2.out");
    k.draw([$("#s14-l")], wd + 0.25, 0.35, 0, "power2.out");
    k.rise($("#s14-t3"), wd + 0.45, { y: 8, dur: 0.45 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("Click") - 0.05, vol: 0.22 },
      { name: "pencil", at: ctx.word("search") - 0.2, vol: 0.12 },
      { name: "pencil", at: ctx.word("word") - 0.2, vol: 0.12 },
    ];
  },
};
