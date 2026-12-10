// 01 · Three apps. The hook: the repo's own screenshot of Euler Home (docs/images/euler-home.png,
// last changed 3 Oct 2026, FACTS.md): three cards running on one page. The names arrive at left
// with the apps' own icons (app/home/public/euler-icons) as the voice says them; each card is
// outlined in the screenshot on its name; "running" rings Home's Running count while the HUD
// counts to the same 3; "own machine" and "one page" close the line.

import { mount, source, SOURCE_CSS } from "./_mount.mjs";

// 1x pixels in repo-home.png (1440 x 1000): the page below its header, scrollbar left out.
const CROP = { x: 110, y: 96, w: 1206, h: 904 };
const M = { x: 826, y: 200, w: 892 };
const CARDS = [
  { id: "innernet", name: "Innernet", x: 133 },
  { id: "quitter", name: "Quitter", x: 525 },
  { id: "instants", name: "Instants", x: 917 },
];
const CARD = { y: 447, w: 375, h: 271 };
const METRIC = { x: 994, y: 152, w: 80, h: 74 };

export default {
  id: "01",
  css: `
${SOURCE_CSS("#s01")}
#s01 .apps { position: absolute; left: 120px; top: 292px; }
#s01 .app { display: flex; align-items: center; gap: 30px; height: 118px; }
#s01 .app img { width: 84px; height: 84px; border-radius: 22px; box-shadow: 0 16px 30px -18px rgba(28,27,24,.55); }
#s01 .app span { font: var(--display-w) 84px/1 var(--display); color: var(--ink); }
#s01 .where { position: absolute; left: 120px; top: 682px; font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s01 .where div { height: 40px; display: flex; align-items: center; gap: 14px; }
#s01 .where i { display: block; width: 28px; height: 1.5px; background: var(--link); }
#s01 .ov { position: absolute; left: 0; top: 0; overflow: visible; }
#s01 .ov rect { fill: none; stroke: var(--link); stroke-width: 3; stroke-dasharray: 100 110; }
`,
  html(ctx) {
    const s = M.w / CROP.w;
    const lx = (x) => +((x - CROP.x) * s).toFixed(1), ly = (y) => +((y - CROP.y) * s).toFixed(1);
    const outlines = CARDS.map((c) => `<rect id="s01-o-${c.id}" pathLength="100" x="${lx(c.x) - 4}" y="${ly(CARD.y) - 4}" width="${(CARD.w * s + 8).toFixed(1)}" height="${(CARD.h * s + 8).toFixed(1)}" rx="18"/>`).join("");
    const ring = `<rect id="s01-ring" pathLength="100" x="${lx(METRIC.x)}" y="${ly(METRIC.y)}" width="${(METRIC.w * s).toFixed(1)}" height="${(METRIC.h * s).toFixed(1)}" rx="12"/>`;
    const ov = `<svg class="ov" width="${M.w}" height="${Math.round(CROP.h * s)}" viewBox="0 0 ${M.w} ${Math.round(CROP.h * s)}">${outlines}${ring}</svg>`;
    const m = mount(ctx, "repo-home.png", CROP, M, { id: "s01-m", extra: ov });
    const apps = CARDS.map((c) => `<div class="app" id="s01-a-${c.id}"><img src="assets/icons/${c.id}.svg" alt=""><span>${c.name}</span></div>`).join("");
    return `${source("s01-src", "REPO SCREENSHOT", "3 OCT 2026")}
<div class="apps">${apps}</div>
<div class="where"><div id="s01-w1"><i></i>ON YOUR OWN MACHINE</div><div id="s01-w2"><i></i>FROM ONE PAGE: EULER HOME</div></div>
${m.html}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s01-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s01-m-cam"), { scale: 1.035, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    tl.fromTo($("#s01-src"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.15);
    k.counter(S + 0.7, "RUNNING", 3, 1.8);
    for (const c of ["innernet", "quitter", "instants"]) {
      const w = k.word(seg, c);
      k.rise($(`#s01-a-${c}`), w - 0.2, { y: 16, dur: 0.6 });
      k.draw([$(`#s01-o-${c}`)], w - 0.1, 0.6, 0, "power2.inOut");
    }
    k.draw([$("#s01-ring")], k.word(seg, "running") - 0.12, 0.5, 0, "power2.inOut");
    k.rise($("#s01-w1"), k.word(seg, "own") - 0.15, { y: 10, dur: 0.5 });
    k.rise($("#s01-w2"), k.word(seg, "page") - 0.3, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("innernet") - 0.12, vol: 0.12 },
      { name: "tick", at: ctx.word("running") - 0.05, vol: 0.14 },
    ];
  },
};
