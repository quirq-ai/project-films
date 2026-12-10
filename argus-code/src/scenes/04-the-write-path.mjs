// 04 · The write path. The pipeline plate: the transcripts engrave first; the watcher draws
// on "watcher" and its hand sweeps while the narrator says the files grow; the adapters on
// "adapter"; the rows on "rows", with three rows of the LOCAL RUN's turns table magnified
// (turn 5 marked); SQLite, the accent, on "SQLite".

import { PL } from "./_mount.mjs";

export default {
  id: "04",
  css: `
#s04 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s04 .plate-svg .K { color: var(--ink); }
#s04 .plate-svg .K text { fill: var(--ink2); }
#s04 .plate-svg .K-4 { color: var(--link); }
#s04 .plate-svg .K-4 text { fill: var(--link); }
#s04 .plate-svg .K-3 .hl rect { stroke: var(--link); fill: color-mix(in oklab, var(--link) 12%, transparent); }
#s04 .plate-svg .K-3 .hl text { fill: var(--link); }
#s04 .plate-svg .K-1 .hand path { stroke: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(3, "THE WRITE PATH · FILE TO ROW")}
<div class="pw" id="s04-pw">${ctx.plate("pipeline")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.5, mainSpread: 0.08, detSpread: 0.1, lblSpan: 0.6 });
    tl.fromTo(el.querySelector("#s04-pw"), { scale: 1.025, transformOrigin: "50% 35%" }, { scale: 1, duration: T, ease: "none" }, S);
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const at = {
      1: k.word(seg, "watcher") - 0.1,
      2: k.word(seg, "adapter") - 0.1,
      3: k.word(seg, "rows") - 0.15,
      4: k.word(seg, "SQLite") - 0.05,
    };
    for (const n of [1, 2, 3, 4]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll(SH)), at[n], 0.6, n === 3 ? 0.35 : 0.18, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.03 }, at[n] + 0.2);
    }
    // the highlighted row's fill waits for its table
    const hl = svg.querySelector(".K-3 .hl");
    if (hl) tl.fromTo(hl, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, at[3] + 0.45);
    // the watcher's hand sweeps while the files grow
    const hand = svg.querySelector(".K-1 .hand");
    if (hand) tl.fromTo(hand, { rotation: 0, svgOrigin: "470 310" }, { rotation: 300, svgOrigin: "470 310", duration: at[2] - at[1], ease: "none" }, at[1] + 0.4);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("watcher") - 0.05, vol: 0.16 },
      { name: "tick", at: ctx.word("adapter") - 0.05, vol: 0.16 },
      { name: "page", at: ctx.word("rows") - 0.1, vol: 0.16 },
      { name: "seal", at: ctx.word("SQLite"), vol: 0.18 },
    ];
  },
};
