// 07 · Three of ten. Both lists, in the places they already had. What is on only one of them goes
// quiet; the guitar, the trumpet and the saxophone are joined, each on its word. Below, all 1,024
// things in one bar, laid out by how many of their ten they share (lab/out.txt, part 2).

import { ROW, cx, draw, readsRow, rowsCss, seesRow } from "./_parts.mjs";

const JOIN = [[1, 7, "guitar"], [3, 2, "trumpet"], [4, 1, "saxophone"]];
const BAR = { x: 318, w: 1479, y: 806, h: 40 };
const PARTS = [["NONE", 372], ["ONE", 264], ["TWO", 157], ["THREE", 82], ["FOUR OR MORE", 149]]; // 48+31+35+20+14+1
const px = BAR.w / 1024;
let run = 0;
const seg = PARTS.map(([t, n]) => { const s = { t, n, x: BAR.x + run * px, w: n * px }; run += n; return s; });
const few = 372 + 264 + 157;

export default {
  id: "07",
  css: `${rowsCss("#s07")}
#s07 .over { position: absolute; inset: 0; overflow: visible; fill: none; }
#s07 .join { stroke: var(--link); stroke-width: 4; stroke-dasharray: 100 110; }
#s07 .hit { position: absolute; width: ${ROW.w}px; height: ${ROW.h}px; border: 4px solid var(--link); border-radius: 8px; }
#s07 .three { position: absolute; left: 1404px; top: 455px; display: flex; align-items: baseline; gap: 22px; white-space: nowrap; }
#s07 .three b { font: var(--display-w) 104px/0.8 var(--display); color: var(--link); }
#s07 .three i { font: italic var(--serif-w) 44px/0.8 var(--serif); color: var(--ink2); }
#s07 .bar { position: absolute; top: ${BAR.y}px; height: ${BAR.h}px; border: 2px solid var(--ink); border-left-width: 0; background: var(--surface); }
#s07 .bar.f { background: color-mix(in oklab, var(--ink) 16%, var(--bg)); }
#s07 .bar.v { background: var(--link); }
#s07 #s07-p0 { border-left-width: 2px; }
#s07 .bt { position: absolute; top: ${BAR.y + BAR.h + 7}px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
#s07 .bh { position: absolute; left: ${BAR.x}px; top: ${BAR.y - 52}px; font: italic var(--serif-w) 31px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s07 .bh b { font-weight: 500; color: var(--ink); }`,
  html(ctx) {
    const b0 = ROW.top + ROW.h, b1 = ROW.bot;
    return `${ctx.fig(4, "THE SAME RUN · BOTH LISTS OF TEN")}
${seesRow("s07")}${readsRow("s07")}
<svg class="over" viewBox="0 0 1920 1080">${JOIN.map(([a, b, n]) => `<path class="join" id="s07-j-${n}" pathLength="100" d="M${cx(a - 1)} ${b0 + 4}C${cx(a - 1)} ${b0 + 70} ${cx(b - 1)} ${b1 - 70} ${cx(b - 1)} ${b1 - 4}"/>`).join("")}</svg>
${JOIN.map(([a, b, n]) => `<div class="hit" id="s07-a-${n}" style="left:${ROW.x + (a - 1) * ROW.pitch}px;top:${ROW.top}px"></div><div class="hit" id="s07-b-${n}" style="left:${ROW.x + (b - 1) * ROW.pitch}px;top:${ROW.bot}px"></div>`).join("")}
<div class="three" id="s07-three"><b>3</b><i>of</i><b>10</b></div>
<div class="bh" id="s07-bh">All 1,024 things, by how many of their ten they share: <b id="s07-few">${few} share fewer than three</b></div>
${seg.map((s, i) => `<div class="bar${i < 3 ? " f" : i === 3 ? " v" : ""}" id="s07-p${i}" style="left:${s.x.toFixed(1)}px;width:${s.w.toFixed(1)}px"></div><div class="bt" id="s07-t${i}" style="left:${(s.x + (i ? 2 : 0)).toFixed(1)}px">${s.t}</div>`).join("")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    const both = [1, 3, 4].flatMap((n) => ["#s07-s" + n, "#s07-n" + n]).concat(["#s07-r7", "#s07-r2", "#s07-r1"]);
    const rest = $$(".cell.s, .cell.r, .nm").filter((e) => !both.includes("#" + e.id));
    tl.fromTo($$(both.join(",")), { opacity: 0.55 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.02);
    tl.fromTo(rest, { opacity: 0.55 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.02);
    tl.fromTo(rest, { opacity: 1 }, { opacity: 0.2, duration: 0.5, ease: "none", immediateRender: false }, w("lists") + 0.05);
    for (const n of ["guitar", "trumpet", "saxophone"]) {
      const at = w(n) - 0.12;
      tl.fromTo($("#s07-a-" + n), { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out" }, at);
      k.draw([$("#s07-j-" + n)], at + 0.08, 0.5, 0);
      tl.fromTo($("#s07-b-" + n), { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out" }, at + 0.5);
    }
    // the bar waits empty, then says how the others do
    k.fade($$("#s07-bh"), S + 0.5, 0.5);
    tl.fromTo($$(".bar"), { opacity: 0 }, { opacity: 0.35, duration: 0.5, ease: "none" }, S + 0.5);
    k.fade($$(".bt"), S + 0.6, 0.5, 0, 0.75);
    k.rise($("#s07-three"), w("Three", 1) - 0.1, { y: 20, dur: 0.5 });
    tl.fromTo($("#s07-p3"), { opacity: 0.35 }, { opacity: 1, duration: 0.35, ease: "none", immediateRender: false }, w("ten") - 0.1);
    tl.fromTo($("#s07-t3"), { opacity: 0.75 }, { opacity: 1, duration: 0.35, ease: "none", immediateRender: false }, w("ten") - 0.1);
    tl.fromTo($$("#s07-p0, #s07-p1, #s07-p2"), { opacity: 0.35 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.14, immediateRender: false }, w("most") - 0.1);
    tl.fromTo($("#s07-few"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, w("most") - 0.1);
  },
  sfx(ctx) {
    return ["guitar", "trumpet", "saxophone"].map((x) => ({ name: "tick", at: ctx.word(x) + 0.4, vol: 0.2 })).concat({ name: "seal", at: ctx.word("ten"), vol: 0.22 });
  },
};
