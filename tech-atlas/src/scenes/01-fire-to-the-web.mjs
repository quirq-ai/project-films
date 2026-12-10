// 01 · Fire to the Web. The live constellation (10 Dec 2026, all 150 nodes, 402 links), the
// camera close on the four nodes the narrator names: Controlled Use of Fire, Writing Systems,
// Electric Telegraph Networks, World Wide Web. Each is ringed on its word and listed on the
// right with the data's own year label (its dash written "to"). On "A hundred" the camera
// pulls back to the whole graph and the two counts land: 150 breakthroughs, 402 links (the
// page's own footer says the same).

import { mount, CALLOUT_CSS } from "./_kit.mjs";

// the stage and footer, below the filter bar (1x capture pixels)
const CROP = { x: 0, y: 119, w: 1600, h: 881 };
const M = { x: 130, y: 178, w: 1200 };
// node centres in the capture (home.boxes.json), name and year label from the data
const NODES = [
  { x: 938.8, y: 756.5, word: "Fire.", title: "Controlled Use of Fire", when: "at least c. 790,000 BCE" },
  { x: 366.9, y: 661.8, word: "Writing.", title: "Writing Systems", when: "c. 3400 to 3200 BCE" },
  { x: 703.2, y: 507.2, word: "telegraph.", title: "Electric Telegraph Networks", when: "1830s to 1840s CE" },
  { x: 931.0, y: 484.2, word: "Web.", title: "World Wide Web", when: "proposal 1989; public release 1991 CE" },
];
const Z0 = 1.5, Z1 = 1.56;

export default {
  id: "01",
  css: CALLOUT_CSS("s01") + `
#s01 .cr { stroke: color-mix(in oklab, var(--link) 40%, white); stroke-width: 2; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; }
#s01 .col { left: 1384px; top: 196px; width: 426px; }
#s01 .item { position: absolute; left: 0; }
#s01 .item .v { font: italic var(--serif-w) 32px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s01 .item .k { margin-top: 10px; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--muted); white-space: nowrap; }
#s01 .rule { position: absolute; left: 0; top: 318px; width: 400px; height: 2px; background: var(--ink); transform-origin: 0 50%; }
#s01 .num { position: absolute; left: 0; display: flex; align-items: baseline; gap: 18px; }
#s01 .num .n { font: var(--display-w) 112px/1 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
#s01 .num .u { font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
`,
  html(ctx) {
    const s = M.w / CROP.w, h = Math.round(CROP.h * s);
    const mx = (x) => +((x - CROP.x) * s).toFixed(1), my = (y) => +((y - CROP.y) * s).toFixed(1);
    // the four nodes' box, centred in the mount at zoom Z (kept inside the shot)
    const cx = (Math.min(...NODES.map((n) => mx(n.x))) + Math.max(...NODES.map((n) => mx(n.x)))) / 2;
    const cy = (Math.min(...NODES.map((n) => my(n.y))) + Math.max(...NODES.map((n) => my(n.y)))) / 2;
    const at = (Z) => ({
      x: +Math.max(M.w - Z * M.w, Math.min(0, M.w / 2 - Z * cx)).toFixed(1),
      y: +Math.max(h - Z * h, Math.min(0, h / 2 - Z * cy)).toFixed(1),
      z: Z,
    });
    // rings ride inside the camera, so they stay on their nodes as it moves
    const rings = `<svg class="callouts" viewBox="0 0 ${M.w} ${h}" width="${M.w}" height="${h}" style="position:absolute;left:0;top:0;overflow:visible">${NODES.map((n, i) => `<circle pathLength="100" class="cr" id="s01-r${i}" cx="${mx(n.x)}" cy="${my(n.y)}" r="14"/>`).join("")}</svg>`;
    const m = mount(ctx, "home@2x.png", CROP, M, { id: "s01-m", extra: rings });
    return `${m.html.replace('class="cam"', `class="cam" data-cam='${JSON.stringify([at(Z0), at(Z1)])}'`)}
<div class="col" id="s01-col">
${NODES.map((n, i) => `<div class="item" id="s01-i${i}" style="top:${i * 74}px"><div class="v">${n.title}</div><div class="k">${n.when}</div></div>`).join("\n")}
<div class="rule" id="s01-rule"></div>
<div class="num" id="s01-n1" style="top:350px"><span class="n" id="s01-c1">150</span><span class="u">BREAKTHROUGHS</span></div>
<div class="num" id="s01-n2" style="top:500px"><span class="n" id="s01-c2">402</span><span class="u">LINKS</span></div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const cam = $("#s01-m-cam");
    const [a, b] = JSON.parse(cam.dataset.cam);
    const W = (w) => k.word(seg, w);
    tl.fromTo($("#s01-m"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    // close on the four while they are named, then back to the whole graph on "A hundred"
    const back = W("hundred") - 0.45;
    tl.fromTo(cam, { x: a.x, y: a.y, scale: a.z }, { x: b.x, y: b.y, scale: b.z, duration: back - S, ease: "none" }, S);
    tl.fromTo(cam, { x: b.x, y: b.y, scale: b.z }, { x: 0, y: 0, scale: 1, duration: 1.4, ease: "power3.inOut", immediateRender: false }, back);
    ["Fire.", "Writing.", "telegraph.", "Web."].forEach((w, i) => {
      const t = W(w);
      k.draw([$(`#s01-r${i}`)], t - 0.06, 0.45, 0, "power2.out");
      k.rise($(`#s01-i${i}`), t - 0.1, { y: 12, dur: 0.5 });
    });
    k.strike($("#s01-rule"), back + 0.2, 0.6);
    const f = W("fifty") - 0.35, fo = W("four") - 0.3;
    k.rise($("#s01-n1"), f, { y: 12, dur: 0.5 });
    k.countUp($("#s01-c1"), f, 0.9, 0, 150);
    k.rise($("#s01-n2"), fo, { y: 12, dur: 0.5 });
    k.countUp($("#s01-c2"), fo, 1.0, 0, 402);
  },
  sfx(ctx) {
    return ["Fire.", "Writing.", "telegraph.", "Web."].map((w) => ({ name: "tick", at: ctx.word(w) - 0.05, vol: 0.12 }));
  },
};
