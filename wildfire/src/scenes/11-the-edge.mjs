// 11 · The edge (night). Left, the edge plate: the arrival minutes around the ignition with
// the edge at 15:00, 16:00 and 18:00 drawn as the boundary of the cells reached by then, on
// "edge", "minute" and "contour" (src/contour.js:1-5: the perimeter at minute t is the level
// set arrival = t). Right, the live app at 22:00 (10 Dec 2026, isochrones on): the probe
// ahead of the fire reads "arrives in 2 h", Arrival Day 2 · 00:00, then "arrives in 4 h",
// Day 2 · 02:00; each Arrival is boxed on its word. On "exact" the note: no re-run.

import { clip, overlay, CALLOUT_CSS, LIST_CSS } from "./_kit.mjs";

const P = { x: 110, y: 200, w: 960, h: 600 }; // the plate at 0.6
const M = { x: 1110, y: 200, w: 700 }, H = 538; // edge.mp4: page (560, 82) 520 x 400 at 1.34615
const X = (x) => Math.round(M.x + (x - 560) * 1.34615), Y = (y) => Math.round(M.y + (y - 82) * 1.34615);

export default {
  id: "11",
  css: CALLOUT_CSS("s11") + LIST_CSS("s11") + `
#s11 .pw { position: absolute; left: ${P.x}px; top: ${P.y}px; width: ${P.w}px; height: ${P.h}px; }
#s11 .plate-svg .K-n { color: var(--ink); }
#s11 .plate-svg .K-c1, #s11 .plate-svg .K-c2, #s11 .plate-svg .K-c3 { color: var(--link); }
#s11 .note { position: absolute; left: ${P.x + 24}px; top: ${P.y + P.h + 18}px; font: italic var(--serif-w) 29px/1.2 var(--serif); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const m = clip(ctx, "edge.mp4", M, H, { id: "s11-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${ctx.fig(ctx.seg.fig, "THE EDGE · A CONTOUR OF THE MINUTES; RIGHT, LIVE AT 22:00")}
<div class="pw" id="s11-pw">${ctx.plate("edge")}</div>
<div class="note" id="s11-note">no re-run: the same numbers, read at another minute</div>
${m.frame}`;
  },
  extra(ctx) {
    const m = clip(ctx, "edge.mp4", M, H, { id: "s11-m", start: ctx.seg.start, dur: ctx.seg.dur });
    // the readout's Arrival value: at 2 h page x 924 to 1001, y 190 to 202.5; at 4 h page x
    // 962 to 1038, y 176 to 188.5
    const b1 = { x: X(919), y: Y(186), w: X(1006) - X(919), h: Y(206.5) - Y(186) };
    const b2 = { x: X(957), y: Y(172), w: X(1043) - X(957), h: Y(192.5) - Y(172) };
    const items = ["the 00:00 edge passes here: arrives in 2 h", "the 02:00 edge: arrives in 4 h"];
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cl" id="s11-c1" x="${b1.x}" y="${b1.y}" width="${b1.w}" height="${b1.h}" rx="7"/>
  <rect pathLength="100" class="cl" id="s11-c2" x="${b2.x}" y="${b2.y}" width="${b2.w}" height="${b2.h}" rx="7"/>
</svg>
${items.map((t, i) => `<div class="li" id="s11-i${i + 1}" style="left:${M.x}px;top:${M.y + H + 30 + i * 56}px"><b>${i + 1}</b><span>${t}</span></div>`).join("\n")}`;
    return `${m.video}\n${overlay("s11-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const svg = el.querySelector(".plate-svg");
    const W = (w, n) => k.word(seg, w, n);
    tl.fromTo([$("s11-m"), $("s11-m-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.1);
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.2, mainSpread: 0.05, detSpread: 0.08 });
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      const st = Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse"));
      if (st.length) k.draw(st, t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: Math.min(0.02, 0.4 / tx.length) }, t + 0.1);
    };
    key("n", S + 0.05, 0.4);
    key("c1", W("edge") - 0.12, 0.55, 0.1);
    key("c2", W("minute") - 0.1, 0.55, 0.1);
    key("c3", W("contour") - 0.12, 0.55, 0.1);
    // the live probe: 2 h ahead until frame 107, then 4 h ahead from frame 122
    const b1 = W("those") - 0.1;
    k.draw([$("s11-c1")], b1, 0.4, 0, "power2.out");
    k.rise($("s11-i1"), b1 + 0.1, { y: 8, dur: 0.45 });
    tl.fromTo($("s11-c1"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, S + 107 / 30 - 0.05);
    const b2 = Math.max(W("scrubbing") - 0.05, S + 122 / 30);
    k.draw([$("s11-c2")], b2, 0.4, 0, "power2.out");
    k.rise($("s11-i2"), b2 + 0.1, { y: 8, dur: 0.45 });
    k.rise($("s11-note"), W("exact") - 0.1, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("scrubbing") - 0.05, vol: 0.14 }];
  },
};
