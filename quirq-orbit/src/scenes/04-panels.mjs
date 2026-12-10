// 04 · A panel each. Three live captures (10 Dec 2026, opened by their links #process,
// #research, #notes, no sign-in), stacked in one mount and dissolved on their names: each
// globe opens a panel beside it, with its own count. Process is five tiles written in
// js/content.js:86-121; Research and Notes are generated from quirq.ai (js/research.js,
// js/writing.js headers). The count in each panel's corner is boxed on "five"; on "each" a ring
// finds the globe and an arrow points from it to its panel. The HUD counts ITEMS 5, 17, 38.

import { still, LIVE, CALLOUT_CSS, SIDE_CSS } from "./_kit.mjs";

const CROP = { x: 200, y: 0, w: 1400, h: 875 };
const M = { x: 110, y: 224, w: 1024 };

export default {
  id: "04",
  css: CALLOUT_CSS("s04") + SIDE_CSS("s04") + `
#s04 .row { position: absolute; left: 1190px; width: 620px; height: 150px; }
#s04 .row .n { position: absolute; left: 0; top: 0; font: var(--display-w) 132px/0.86 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
#s04 .row .u { position: absolute; left: 196px; top: 26px; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--link); }
#s04 .row .g { position: absolute; left: 196px; top: 60px; font: italic var(--serif-w) 30px/1.25 var(--serif); color: var(--ink2); white-space: nowrap; }
#s04 #s04-r1 { top: 262px; }
#s04 #s04-r2 { top: 432px; }
#s04 #s04-r3 { top: 602px; }
`,
  html(ctx) {
    const m = still(ctx, ["panel-process@2x.png", "panel-research@2x.png", "panel-notes@2x.png"], CROP, M, { id: "s04-m" });
    // the count in the panel's corner ("05 ITEMS", page 1506 to 1572, y 115 to 128)
    const b = { x: m.X(1496), y: m.Y(104), w: m.X(1582) - m.X(1496), h: m.Y(138) - m.Y(104) };
    // the globe beside the panel (page centre 448, 520; radius about 205)
    const g = { x: m.X(448), y: m.Y(520), r: Math.round(222 * m.s) };
    const a1 = g.x + g.r + 14, a2 = m.X(888), ay = g.y;
    const arrow = `M${a1} ${ay}L${a2} ${ay}M${a2 - 13} ${ay - 9}L${a2} ${ay}L${a2 - 13} ${ay + 9}`;
    const row = (i, n, u, gl) => `<div class="row" id="s04-r${i}"><div class="n">${n}</div><div class="u">${u}</div><div class="g">${gl}</div></div>`;
    return `${LIVE("QUIRQ ORBIT · THREE PANELS")}
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <g id="s04-cb"><rect pathLength="100" class="halo" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="6"/><rect pathLength="100" class="thick" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="6"/></g>
  <g id="s04-gr"><circle pathLength="100" class="halo" cx="${g.x}" cy="${g.y}" r="${g.r}"/><circle pathLength="100" class="thick" cx="${g.x}" cy="${g.y}" r="${g.r}"/></g>
  <g id="s04-ar"><path pathLength="100" class="halo" d="${arrow}"/><path pathLength="100" class="thick" d="${arrow}"/></g>
</svg>
${row(1, "05", "PROCESS", "tiles, written in content.js")}
${row(2, "17", "RESEARCH", "generated from quirq.ai")}
${row(3, "38", "NOTES", "generated from quirq.ai")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const W = (w) => k.word(seg, w);
    tl.fromTo($("s04-m"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    k.camera($("s04-m-cam"), S, T, { from: { scale: 1.03, x: 0, y: 0 }, mid: { scale: 1, x: 0, y: 0 }, to: { scale: 1.015, x: -6, y: 0 }, settle: 0.9 });
    // Research and Notes dissolve in over Process on their names
    const im = (n) => el.querySelector("#s04-m .im" + n);
    tl.fromTo(im(1), { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power1.inOut" }, W("Research") - 0.25);
    tl.fromTo(im(2), { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power1.inOut" }, W("Notes") - 0.25);
    // the rows, one per panel, and the count's box
    k.rise($("s04-r1"), W("Process") - 0.05, { y: 14, dur: 0.5 });
    k.draw(Array.from($("s04-cb").querySelectorAll("rect")), W("five") - 0.15, 0.45, 0, "power2.out");
    k.rise($("s04-r2"), W("Research") - 0.05, { y: 14, dur: 0.5 });
    k.rise($("s04-r3"), W("Notes") - 0.05, { y: 14, dur: 0.5 });
    // each beside its globe
    k.draw(Array.from($("s04-gr").querySelectorAll("circle")), W("each") - 0.1, 0.6, 0, "power2.out");
    k.draw(Array.from($("s04-ar").querySelectorAll("path")), W("beside") - 0.1, 0.5, 0, "power2.out");
    // the HUD: the panel's own count
    k.counter(S + 0.05, "ITEMS", 5, 0.5);
    k.counter(W("seventeen") - 0.1, "ITEMS", 17, 0.7);
    k.counter(W("thirty-eight") - 0.1, "ITEMS", 38, 0.7);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("seventeen") + 0.5, vol: 0.16 },
      { name: "tick", at: ctx.word("thirty-eight") + 0.5, vol: 0.16 },
    ];
  },
};
