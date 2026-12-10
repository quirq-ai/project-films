// 11 · The pressure solve (night). The pressure plate (fluid.ts:80 to :95): a patch of cells
// and the order one sweep visits them (row by row, in place); one cell enlarged with its net
// outflow d, the push c = −1.75 d / s on each open face, p += (h / dt) c; the app's own live
// RMS divergence before and after (1.4e-1, 1.6e-2). Under them, the app's real "Pressure
// iterations 45" control (the notes panel, live 10 Dec 2026). The control rises on
// "forty-five", the sweep on "sweeps", the cell on "nudging", the accent on "equal", the bars
// on "inflow".

import { PL, KEYED_CSS, still, NOTES } from "./_kit.mjs";

const CROP = { x: 812, y: 1370, w: 716, h: 72 };
const M = { x: 800, y: 788, w: 860 };

export default {
  id: "11",
  css: KEYED_CSS("s11") + `
#s11 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s11 .cap { width: 560px; }
#s11 .mcap { position: absolute; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const m = still(ctx, "notes-full@2x.png", NOTES, CROP, M, { id: "s11-m" });
    return `${ctx.fig(ctx.seg.fig, "THE PRESSURE SOLVE")}
<div class="pw" id="s11-pw">${ctx.plate("pressure")}</div>
${m.html}
<div class="mcap" id="s11-mc" style="left:${M.x + M.w + 30}px;top:${M.y + 34}px">THE APP</div>
${ctx.cap("s11c", { big: "45", unit: "SWEEPS A STEP", title: "The pressure solve", line: "every cell, nudged toward in = out" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s11-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: W("equal") - 0.1, accSpread: 0.25, lbl: 0.9, mainSpread: 0.1, detSpread: 0.12 });
    k.capBlock("s11c", S);
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, t + 0.25);
    };
    k.rise([el.querySelector("#s11-m"), el.querySelector("#s11-mc")], W("forty-five") - 0.2, { y: 14, dur: 0.6, stagger: 0.1 });
    key("sweep", W("sweeps") - 0.2, 0.45, 0.9);
    key("ret", W("sweeps") + 0.1, 0.3, 0.6);
    key("pick", W("nudging") - 0.3, 0.45, 0.2);
    key("cell", W("nudging") - 0.05, 0.55, 0.3);
    key("bars", W("inflow") - 0.15, 0.6, 0.3);
  },
};
