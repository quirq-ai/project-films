// 07 · History. Left: the article's "View history" page on GitHub, read signed out on 10 Dec
// 2026 (github.com/quirq-ai/wiki/commits/main/galileo/src.md, the header cropped away): one
// "[wiki-bot] regenerate org wiki snapshot" by github-actions[bot] per day. Right: the growth
// plate, the repository count of all 66 bot snapshots, 3 Oct to 9 Dec 2026. The chart's frame
// engraves first; on "twelve" the HUD rewinds to the first snapshot's 12, then the line is
// revealed left to right through its clip while the HUD replays every step back up to 57.

import { mount, PL } from "./_mount.mjs";

const C = { x: 152, y: 238, w: 566, h: 450 };
const M = { x: 110, y: 208, w: 820 };
const s = M.w / C.w;
const lx = (x) => +((x - C.x) * s).toFixed(1);
const ly = (y) => +((y - C.y) * s).toFixed(1);

export default {
  id: "07",
  css: `
#s07 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s07 .plate-svg .K { color: var(--link); }
#s07 .plate-svg .K text { fill: var(--link); }
#s07 .plate-svg .K-1 .g-comb { stroke: var(--ink2); opacity: .32; }
#s07 .plate-svg .K-1 .g-step { stroke: var(--link); }
#s07 .co { position: absolute; left: 0; top: 0; overflow: visible; }
#s07 .co path { fill: none; stroke: var(--link); stroke-width: 2.6; stroke-linecap: round; stroke-dasharray: 100 110; }
`,
  html(ctx) {
    const u = (x0, x1, y, id) => `<path pathLength="100" id="${id}" d="M${lx(x0)} ${ly(y)}L${lx(x1)} ${ly(y)}"/>`;
    // the date of each day's commits (Dec 9 to Dec 5)
    const days = [315, 426, 537, 648, 759].map((y, i) => u(283, 362, y + 12, `s07-d${i}`)).join("");
    const co = `<svg class="co" width="${M.w}" height="${Math.round(760 * s)}" viewBox="0 0 ${M.w} ${Math.round(760 * s)}">
  ${u(160, 450, 284, "s07-hist")}
  ${u(219, 512, 372, "s07-snap")}
  ${u(243, 354, 396, "s07-bot")}
  ${days}
</svg>`;
    const m = mount(ctx, "gh-history@2x.png", C, M, { id: "s07-m", extra: co });
    return `${ctx.fig(4, "ITS HISTORY · GITHUB, SIGNED OUT")}
${m.html}
<div class="pw" id="s07-pw">${ctx.plate("growth")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (q) => el.querySelector(q);
    const w = (x) => k.word(seg, x);
    // the history page, scrolling slowly back through the days
    tl.fromTo($("#s07-m"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S);
    const sc = w("almost");
    tl.fromTo($("#s07-m-cam"), { y: 0 }, { y: -76, duration: S + T - sc, ease: "power1.inOut" }, sc);
    k.draw([$("#s07-hist")], w("history") - 0.1, 0.55, 0, "power2.out");
    k.draw([$("#s07-bot")], w("bot") - 0.12, 0.45, 0, "power2.out");
    k.draw([$("#s07-snap")], w("snapshot") - 0.1, 0.55, 0, "power2.out");
    k.draw(["#s07-d0", "#s07-d1", "#s07-d2", "#s07-d3", "#s07-d4"].map((q) => $(q)), w("almost") - 0.1, 0.3, 0.6, "power1.out");
    k.pulseMeter(w("snapshot") - 0.1, 2.0);
    // the chart's frame engraves while the page is read
    const svg = $(".plate-svg");
    k.drawPlate(svg, S + 0.6, 4.0, { acc: false, lbl: 1.2, mainSpread: 0.1, detSpread: 0.15 });
    // 12 on 3 Oct: the HUD rewinds to the first snapshot
    const tw = w("twelve");
    k.counter(tw - 0.4, "REPOSITORIES", 12, 0.32);
    const g2 = svg.querySelector(".K-2"), g3 = svg.querySelector(".K-3");
    k.draw(Array.from(g2.querySelectorAll("path,circle")), tw - 0.15, 0.4, 0, "power2.out");
    tl.fromTo(g2.querySelectorAll("text"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, tw);
    // the line, revealed left to right: the clip's right edge runs from x 886 to 1546
    // (plate units) while the dates run from 900 (3 Oct) to 1520 (9 Dec)
    const tA = tw - 0.05, t57 = w("fifty-seven") + 0.2;
    const f = (d) => (14 + (620 * d) / 67) / 660;
    const D = (t57 - tA) / f(67);
    tl.fromTo(svg.querySelector("#growth-cliprect"), { x: -660 }, { x: 0, duration: D, ease: "none" }, tA);
    // the HUD replays every step (day index from 3 Oct, repositories in that snapshot)
    const steps = [[1, 13], [2, 28], [3, 29], [4, 32], [6, 33], [11, 34], [12, 35], [13, 36], [15, 37], [16, 38], [19, 39], [20, 40], [21, 42], [25, 43], [26, 44], [28, 45], [35, 46], [41, 48], [42, 50], [49, 51], [55, 53], [61, 54], [63, 55], [66, 56], [67, 57]];
    for (const [d, v] of steps) k.counter(tA + f(d) * D, "REPOSITORIES", v, 0.1);
    // 57 on 9 Dec
    k.draw(Array.from(g3.querySelectorAll("path,circle")), t57 - 0.05, 0.45, 0.2, "power2.out");
    tl.fromTo(g3.querySelectorAll("text"), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, t57 + 0.2);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("twelve") - 0.3, vol: 0.18 },
      { name: "tick", at: ctx.word("fifty-seven") + 0.2, vol: 0.22 },
    ];
  },
};
