// 04 · Choose a folder. The live welcome screen (10 Dec 2026): "Choose a folder" is ringed on
// "Choose" and "Explore sample folder" on "try". On "Ours" it gives way to the same screen
// after our scratch folder was chosen: "6 bodies discovered" is ringed on "six", and the
// space-drift planet (with the app's own label) on "Space Drift's". FACTS.md has the folder:
// shallow clones of five public quirq-ai repositories and a copy of space-drift.

import { mount } from "./_mount.mjs";

const CROP = { x: 20, y: 150, w: 1560, h: 620 };
const M = { x: 566, y: 262, w: 1224 };

export default {
  id: "04",
  css: `
#s04 .cl { stroke: #a9c2ff; stroke-width: 2.6; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#s04 .cp { stroke: var(--link); stroke-width: 2.2; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#s04 .callout-label.l { right: ${1920 - 536}px; text-align: right; }
`,
  html(ctx) {
    const m = mount(ctx, ["welcome@2x.png", "connected@2x.png"], CROP, M, { id: "s04-m" });
    const { X, Y } = m;
    const box = (x0, y0, x1, y1, pad) => ({ x: X(x0) - pad, y: Y(y0) - pad, w: X(x1) - X(x0) + 2 * pad, h: Y(y1) - Y(y0) + 2 * pad });
    const b1 = box(55, 471, 267, 520, 6), b2 = box(55, 534, 364, 598, 6), b3 = box(55, 533, 271, 549, 6);
    const p = { cx: Math.round((X(350) + X(515)) / 2), cy: Math.round((Y(280) + Y(465)) / 2), rx: 86, ry: 90 };
    const mid = (b) => Math.round(b.y + b.h / 2);
    const left = (b, id) => `<path pathLength="100" class="cl" id="${id}a" d="M${b.x - 4} ${mid(b)}H${M.x}"/><path pathLength="100" class="cp" id="${id}b" d="M${M.x - 6} ${mid(b)}H546"/>`;
    const top = p.cy - p.ry;
    return `${ctx.fig(1, "CHOOSE A FOLDER · LIVE, 10 DEC 2026")}
<div class="rig" id="s04-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cl" id="s04-c1" x="${b1.x}" y="${b1.y}" width="${b1.w}" height="${b1.h}" rx="12"/>${left(b1, "s04-l1")}
  <rect pathLength="100" class="cl" id="s04-c2" x="${b2.x}" y="${b2.y}" width="${b2.w}" height="${b2.h}" rx="12"/>${left(b2, "s04-l2")}
  <rect pathLength="100" class="cl" id="s04-c3" x="${b3.x}" y="${b3.y}" width="${b3.w}" height="${b3.h}" rx="8"/>${left(b3, "s04-l3")}
  <ellipse pathLength="100" class="cl" id="s04-c4" cx="${p.cx}" cy="${p.cy}" rx="${p.rx}" ry="${p.ry}"/>
  <path pathLength="100" class="cl" id="s04-l4a" d="M${p.cx} ${top - 4}V${M.y}"/>
  <path pathLength="100" class="cp" id="s04-l4b" d="M${p.cx} ${M.y - 6}V228H${p.cx + 16}"/>
</svg>
<div class="callout-label l" id="s04-t1" style="top:${mid(b1) - 20}px">your own folder</div>
<div class="callout-label l" id="s04-t2" style="top:${mid(b2) - 20}px">or the built-in sample</div>
<div class="callout-label l" id="s04-t3" style="top:${mid(b3) - 20}px">six repositories, six bodies</div>
<div class="callout-label" id="s04-t4" style="left:${p.cx + 26}px;top:208px">Space Drift's own folder</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s04-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s04-rig"), { scale: 1, transformOrigin: "60% 50%" }, { scale: 1.015, duration: T, ease: "none" }, S);
    const beat = (i, t) => {
      k.draw([$(`#s04-c${i}`)], t, 0.55, 0, "power2.inOut");
      k.draw([$(`#s04-l${i}a`)], t + 0.35, 0.2, 0, "power2.out");
      k.draw([$(`#s04-l${i}b`)], t + 0.5, 0.2, 0, "power2.out");
      k.rise($(`#s04-t${i}`), t + 0.55, { y: 10, dur: 0.5 });
    };
    beat(1, k.word(seg, "Choose") - 0.15);
    // on "try", so the label has settled before it leaves with the screen on "Ours" (a rise
    // still running under the fade would win and leave the label up)
    beat(2, k.word(seg, "try") - 0.1);
    // "Ours": the welcome screen gives way to the same screen with our folder chosen
    const ours = k.word(seg, "Ours");
    tl.fromTo(["#s04-c1", "#s04-l1a", "#s04-l1b", "#s04-t1", "#s04-c2", "#s04-l2a", "#s04-l2b", "#s04-t2"].map((s) => $(s)), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, ours - 0.45);
    tl.fromTo($("#s04-m .im1"), { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power1.inOut" }, ours - 0.2);
    beat(3, k.word(seg, "six") - 0.15);
    // the folder this film is about, among the six
    const sd = k.word(seg, "Space");
    k.draw([$("#s04-c4")], sd - 0.15, 0.6, 0, "power2.inOut");
    k.draw([$("#s04-l4a")], sd + 0.3, 0.25, 0, "power2.out");
    k.draw([$("#s04-l4b")], sd + 0.5, 0.3, 0, "power2.out");
    k.rise($("#s04-t4"), sd + 0.65, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("Ours") - 0.2, vol: 0.16 }];
  },
};
