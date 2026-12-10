// 10 · Currents. A clip of the live Data Lab playing the bundled example at 1x (one commit every
// 2 s), recorded from the deployed app on 10 Dec 2026: commits 20 to 24. Each author takes the
// root and gold currents run from them down through the folders to the files that commit
// changed (one route per changed file, molecule-activity.js). The root is ringed on "author";
// a ledger in the margin lists each commit as it lands, with its changed-file count, and the
// HUD counts the file atoms on screen (429 to 445).

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 110, y: 214, w: 1160 }, s = M.w / 1600, H = Math.round(882 * s);
const X = (x) => Math.round(M.x + x * s), Y = (y) => Math.round(M.y + y * s);
// clip seconds each commit lands, from the dock's own index in the recording
const LEDGER = [
  [0.3, "20", "dd9fb96", "Ankit Dwivedi", 51],
  [2.3, "21", "f1935f1", "KrishBhimani", 9],
  [4.3, "22", "95fa136", "KrishBhimani", 2],
  [6.3, "23", "509208e", "quirqy", 24],
  [8.3, "24", "c3cea98", "Suraj Sharma", 1],
];

export default {
  id: "10",
  css: CALLOUT_CSS("s10") + `
#s10-ov .lg-h { position: absolute; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s10-ov .lg { position: absolute; width: 470px; }
#s10-ov .lg-k { display: flex; gap: 18px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink); white-space: nowrap; }
#s10-ov .lg-k .n { color: var(--muted); }
#s10-ov .lg-k .f { margin-left: auto; color: var(--link); }
#s10-ov .lg-a { margin-top: 8px; font: italic var(--serif-w) 25px/1.15 var(--serif); color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const m = clip(ctx, "history.mp4", M, H, { id: "s10-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${ctx.fig(ctx.seg.fig, "CURRENTS · LIVE AT 1×, COMMITS 20 TO 24")}
${m.frame}`;
  },
  extra(ctx) {
    const S = ctx.seg.start, T = ctx.seg.dur;
    const m = clip(ctx, "history.mp4", M, H, { id: "s10-m", start: S, dur: T });
    // the root's portrait, clip px (896, 107), with its name under it
    const c1 = { x: X(896), y: Y(128), rx: 44, ry: 46 };
    const R = M.x + M.w, LX = R + 42;
    const rows = LEDGER.map(([t, n, sha, who, f], i) =>
      `<div class="lg" id="s10-g${i + 1}" data-t="${t}" style="left:${LX}px;top:${432 + i * 74}px"><div class="lg-k"><span class="n">${n}</span><span>${sha}</span><span class="f">${f} FILE${f === 1 ? "" : "S"}</span></div><div class="lg-a">${who}</div></div>`).join("\n");
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" class="cl" id="s10-c1" cx="${c1.x}" cy="${c1.y}" rx="${c1.rx}" ry="${c1.ry}"/>
  <path pathLength="100" class="cl" id="s10-l1a" d="M${c1.x + c1.rx + 8} ${c1.y}H${R}"/>
  <path pathLength="100" class="cp" id="s10-l1b" d="M${R + 6} ${c1.y}H${R + 32}"/>
</svg>
<div class="callout-label" id="s10-t1" style="left:${LX}px;top:${c1.y - 19}px">the author takes the root</div>
<div class="lg-h" id="s10-gh" style="left:${LX + 2}px;top:396px">COMMIT · SHA · FILES CHANGED</div>
${rows}`;
    return `${m.video}\n${overlay("s10-ov", S, T, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s10-m"), $("s10-m-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.02);
    k.rise(el.querySelector(".fig"), S + 0.1, { y: 8, dur: 0.5 });
    k.rise($("s10-gh"), S + 0.15, { y: 8, dur: 0.5 });
    // each commit's row lands with it; the one before steps back
    const atoms = [429, 430, 430, 444, 445];
    for (let i = 1; i <= 5; i++) {
      const g = $("s10-g" + i), t = S + +g.dataset.t;
      k.rise(g, t - 0.05, { y: 10, dur: 0.45 });
      if (i < 5) tl.fromTo(g, { opacity: 1 }, { opacity: 0.42, duration: 0.4, ease: "none", immediateRender: false }, S + +$("s10-g" + (i + 1)).dataset.t - 0.05);
      k.counter(t, "FILE ATOMS", atoms[i - 1], 0.6);
    }
    const t1 = k.word(seg, "author") - 0.15;
    k.draw([$("s10-c1")], t1, 0.5, 0, "power2.inOut");
    k.draw([$("s10-l1a")], t1 + 0.32, 0.35, 0, "power2.out");
    k.draw([$("s10-l1b")], t1 + 0.62, 0.15, 0, "power2.out");
    k.rise($("s10-t1"), t1 + 0.66, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    return [0.3, 2.3, 4.3, 6.3, 8.3].map((t) => ({ name: "tick", at: S + t, vol: 0.12 }));
  },
};
