// 12 · Close. The callback: the opening's live graph returns in a small mount, and the four
// nodes are ringed again as the narrator names them (fire, writing, the telegraph, the Web),
// each name rising under the title line. The name draws its outline through "one reading of
// how they connect" and fills on "Technology";
// the live address arrives on "Atlas"; the maker's credit settles under it (Made by QuirqAI,
// with the quirq mark) as the voice ends. Then stillness while the music resolves.

import { mount } from "./_kit.mjs";

const CROP = { x: 0, y: 119, w: 1600, h: 843 };
const M = { x: 720, y: 160, w: 480 };
// node centres in the capture (home.boxes.json): fire, writing, telegraph, web
const NODES = [
  { x: 938.8, y: 756.5, word: "Fire,", name: "fire" },
  { x: 366.9, y: 661.8, word: "writing,", name: "writing" },
  { x: 703.2, y: 507.2, word: "telegraph,", name: "the telegraph" },
  { x: 931.0, y: 484.2, word: "Web:", name: "the Web" },
];

export default {
  id: "12",
  css: `
#s12 .cr { stroke: color-mix(in oklab, var(--link) 40%, white); stroke-width: 1.8; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; }
#s12 .mcap { position: absolute; left: 0; right: 0; top: ${M.y + 253 + 18}px; text-align: center; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s12 .wm { position: absolute; left: 0; right: 0; top: 484px; height: 170px; }
#s12 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s12 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 150px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.3; stroke-dasharray: 2600; paint-order: stroke; }
#s12 .tag { position: absolute; left: 0; right: 0; top: 662px; display: flex; justify-content: center; gap: 22px; font: italic var(--serif-w) 44px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
#s12 .tag .dot { color: var(--muted); font-style: normal; }
#s12 .row { position: absolute; left: 0; right: 0; display: flex; justify-content: center; }
#s12 .url { display: inline-flex; align-items: center; gap: 14px; padding: 12px 26px 12px 22px; border: 2px solid var(--link); border-radius: 999px; font: 500 22px/1 "JetBrains Mono", monospace; letter-spacing: 0.5px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s12 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s12 .credit { display: inline-flex; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; white-space: nowrap; }
#s12 .credit svg { width: 30px; height: 30px; }
#s12 .credit .tile { fill: var(--ink); }
#s12 .credit .q { fill: var(--bg); }
#s12 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s12 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const s = M.w / CROP.w, h = Math.round(CROP.h * s);
    const mx = (x) => +((x - CROP.x) * s).toFixed(1), my = (y) => +((y - CROP.y) * s).toFixed(1);
    const rings = `<svg class="callouts" viewBox="0 0 ${M.w} ${h}" width="${M.w}" height="${h}" style="position:absolute;left:0;top:0;overflow:visible">${NODES.map((n, i) => `<circle pathLength="100" class="cr" id="s12-r${i}" cx="${mx(n.x)}" cy="${my(n.y)}" r="9"/>`).join("")}</svg>`;
    const m = mount(ctx, "home@2x.png", CROP, M, { id: "s12-m", extra: rings });
    // a node-and-link glyph for the address
    const glyph = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="17" r="2.5"/><circle cx="12" cy="6" r="2.5"/><circle cx="19" cy="16" r="2.5"/><path d="M6.4 14.9L10.6 8.1M13.4 8.1L17.6 13.9M7.5 17.2L16.5 16.2"/></svg>`;
    const tag = NODES.map((n, i) => `${i ? `<span class="dot" id="s12-d${i}">·</span>` : ""}<span id="s12-w${i}">${n.name}</span>`).join("");
    return `${m.html}
<div class="mcap" id="s12-mcap">LIVE · 150 BREAKTHROUGHS · 402 LINKS</div>
<div class="wm" id="s12-wm"><svg viewBox="0 0 1920 170"><text x="960" y="130" text-anchor="middle">Technology Atlas</text></svg></div>
<div class="tag">${tag}</div>
<div class="row" style="top:750px"><div class="url" id="s12-url">${glyph}exp-os-taxonomy-xo-rwz50dg.dev.apps.hello-xo.nl</div></div>
<div class="row" style="top:822px"><div class="credit" id="s12-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const W = (w) => k.word(seg, w);
    tl.fromTo($("#s12-m"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" }, S + 0.05);
    k.rise($("#s12-mcap"), S + 0.4, { y: 6, dur: 0.5 });
    // the four again, ringed and named on their words
    ["Fire,", "writing,", "telegraph,", "Web:"].forEach((w, i) => {
      const t = W(w);
      k.draw([$(`#s12-r${i}`)], t - 0.06, 0.4, 0, "power2.out");
      k.rise(i ? [$(`#s12-d${i}`), $(`#s12-w${i}`)] : $(`#s12-w${i}`), t - 0.1, { y: 14, dur: 0.6, stagger: 0.06 });
    });
    // the name, then the address, then the credit as the voice ends
    // the outline draws through "one reading of how they connect"; it fills on "Technology"
    const g = W("Technology"), o = W("one") - 0.1;
    const text = $("#s12-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: g - o, ease: "power1.inOut" }, o);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, g - 0.1);
    tl.fromTo($("#s12-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 3.0, ease: "expo.out" }, o);
    k.rise($("#s12-url"), W("Atlas.") + 0.1, { y: 16, dur: 0.7 });
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s12-credit"), end + 0.4, { y: 12, dur: 0.9, ease: "power2.out" });
  },
  sfx(ctx) {
    const end = ctx.seg.voStart + ctx.seg.vo.duration;
    return [{ name: "pencil", at: ctx.word("one") - 0.1, vol: 0.14 }, { name: "seal", at: end + 0.45, vol: 0.22 }];
  },
};
