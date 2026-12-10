// 05 · One article. The live article for galileo's src folder (wiki.quirq.dev/wiki/galileo/src/,
// 10 Dec 2026). The folder is boxed in the breadcrumbs on "folder" and the title is underlined
// on "article"; "4 documented files" is boxed on "four"; then the camera reads down to the
// Files at a glance table, where the four rows are bracketed and each one's short description
// underlined on "a few lines each".

import { mount } from "./_mount.mjs";

const C = { x: 272, y: 104, w: 1050, h: 512 };
const M = { x: 278, y: 206, w: 1365 };
const s = M.w / C.w;
const lx = (x) => +((x - C.x) * s).toFixed(1);
const ly = (y) => +((y - C.y) * s).toFixed(1);
const PAN = +((440 - C.y) * s).toFixed(1); // read down to the table: crop y 440 to 952

export default {
  id: "05",
  css: `
#s05 .co { position: absolute; left: 0; top: 0; overflow: visible; }
#s05 .co path, #s05 .co rect, #s05 .co ellipse { fill: none; stroke: var(--link); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 100 110; }
#s05 .co .thin { stroke-width: 2.2; }
`,
  html(ctx) {
    const h = Math.round(C.h * s);
    const r = (x0, y0, x1, y1, id) => `<rect pathLength="100" id="${id}" x="${lx(x0)}" y="${ly(y0)}" width="${lx(x1) - lx(x0)}" height="${ly(y1) - ly(y0)}" rx="7"/>`;
    const u = (x0, x1, y, id, cls = "") => `<path pathLength="100" class="${cls}" id="${id}" d="M${lx(x0)} ${ly(y)}L${lx(x1)} ${ly(y)}"/>`;
    // the four rows of Files at a glance (y 745 to 950), bracketed on the left
    const br = `M${lx(296)} ${ly(746)}L${lx(282)} ${ly(746)}L${lx(282)} ${ly(950)}L${lx(296)} ${ly(950)}`;
    const co = `<svg class="co" width="${M.w}" height="${Math.round(1000 * s)}" viewBox="0 0 ${M.w} ${Math.round(1000 * s)}">
  ${r(282, 257, 452, 282, "s05-crumb")}
  ${u(286, 394, 162, "s05-title")}
  ${r(726, 343, 892, 372, "s05-four")}
  <path pathLength="100" id="s05-rows" d="${br}"/>
  ${u(597, 908, 777, "s05-l1", "thin")}
  ${u(597, 808, 846, "s05-l2", "thin")}
  ${u(597, 794, 893, "s05-l3", "thin")}
  ${u(597, 864, 940, "s05-l4", "thin")}
</svg>`;
    const m = mount(ctx, "art-galileo@2x.png", C, M, { id: "s05-m", extra: co });
    return `${ctx.fig(2, "ONE ARTICLE · GALILEO / SRC, LIVE")}<i id="s05-cfg" hidden data-pan="${PAN}" data-h="${h}"></i>
${m.html}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (q) => el.querySelector(q);
    const w = (x) => k.word(seg, x);
    const pan = +$("#s05-cfg").dataset.pan;
    tl.fromTo($("#s05-m"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S);
    const cam = $("#s05-m-cam");
    // a slow drift on the article head, then read down to the table on "files"
    const go = w("files") - 0.05;
    tl.fromTo(cam, { y: 0, scale: 1, transformOrigin: "50% 0%" }, { y: -8, scale: 1, duration: go - S, ease: "none" }, S);
    tl.fromTo(cam, { y: -8 }, { y: -pan, duration: 0.85, ease: "power2.inOut", immediateRender: false }, go);
    tl.fromTo(cam, { y: -pan }, { y: -pan - 10, duration: Math.max(0.2, S + T - go - 0.85), ease: "none", immediateRender: false }, go + 0.85);
    // the folder, its article, its four files
    k.draw([$("#s05-crumb")], w("folder") - 0.1, 0.6, 0, "power2.inOut");
    k.draw([$("#s05-title")], w("article") - 0.1, 0.5, 0, "power2.out");
    k.draw([$("#s05-four")], w("four") - 0.15, 0.6, 0, "power2.inOut");
    // the table: four rows, a few lines each
    k.draw([$("#s05-rows")], w("few") - 0.25, 0.5, 0, "power2.inOut");
    k.draw(["#s05-l1", "#s05-l2", "#s05-l3", "#s05-l4"].map((q) => $(q)), w("lines") - 0.15, 0.4, 0.14, "power2.out");
  },
  sfx(ctx) {
    return [{ name: "page", at: ctx.word("files") - 0.05, vol: 0.14 }];
  },
};
