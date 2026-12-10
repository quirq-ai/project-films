// 05 · Topics. The live Topics page (10 Dec 2026): "539 posts across 10 topics.", one tile per
// topic with its newest covers, its count and the months it spans. On "Ten" the page's own
// line is underlined; on "count" a ring draws round Developer Tools' 134 posts; on "date" its
// range, Apr 2026 to Nov 2026. The camera eases down a little as it reads.

import { mount } from "./_mount.mjs";

const CROP = { x: 318, y: 30, w: 1194, h: 615 };
const M = { x: 330, y: 206, w: 1260 };

export default {
  id: "05",
  css: ``,
  html(ctx) {
    const s = M.w / CROP.w;
    const lx = (x) => Math.round((x - CROP.x) * s), ly = (y) => Math.round((y - CROP.y) * s);
    const h = Math.round(CROP.h * s);
    const under = (id, x0, x1, y) => `<path pathLength="100" id="${id}" d="M${lx(x0)} ${ly(y)}L${lx(x1)} ${ly(y)}"/>`;
    const ring = (id, x0, y0, x1, y1) => `<rect pathLength="100" id="${id}" x="${lx(x0) - 10}" y="${ly(y0) - 8}" width="${lx(x1) - lx(x0) + 20}" height="${ly(y1) - ly(y0) + 16}" rx="12"/>`;
    const extra = `<svg class="callouts" viewBox="0 0 ${M.w} ${h}" width="${M.w}" height="${h}">${under("s05-u1", 328, 521, 124)}${ring("s05-r1", 622, 350, 692, 366)}${under("s05-u2", 345, 477, 372)}</svg>`;
    const m = mount(ctx, "topics@2x.png", CROP, M, { id: "s05-m", extra });
    return `${ctx.fig(2, "TOPICS · LIVE 10 DEC 2026")}
${m.html}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s05-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s05-m-cam"), { scale: 1.06, transformOrigin: "10% 10%" }, { scale: 1, duration: T, ease: "power1.out" }, S);
    k.draw([$("#s05-u1")], k.word(seg, "ten") + 0.05, 0.6, 0, "power2.inOut");
    k.draw([$("#s05-r1")], k.word(seg, "count") - 0.2, 0.6, 0, "power2.inOut");
    k.draw([$("#s05-u2")], k.word(seg, "date") - 0.15, 0.6, 0, "power2.inOut");
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("count") - 0.2, vol: 0.14 }];
  },
};
