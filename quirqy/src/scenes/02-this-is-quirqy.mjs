// 02 · This is Quirqy. The name draws on at "Quirqy" beside the live Data Lab at commit 18 of the
// bundled example (top-down, playing, 10 Dec 2026: the services shell lit by gold currents, the
// author at the root, the Data Lab chip reading 179e317 · 18/50 EXAMPLE). Three numbered lines
// land on "repository", "history" and "people"; the last one rings the root's portrait.

import { still, CALLOUT_CSS, IMG } from "./_kit.mjs";

const CROP = { x: 340, y: 60, w: 1250, h: 700 };
const M = { x: 720, y: 236, w: 1060 };

export default {
  id: "02",
  css: CALLOUT_CSS("s02") + `
#s02 .rig { position: absolute; inset: 0; }
#s02 .nm { position: absolute; left: 112px; top: 186px; width: 600px; height: 150px; }
#s02 .nm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .nm text { font-family: var(--display); font-weight: var(--display-w); font-size: 124px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 1400; paint-order: stroke; }
#s02 .rule { position: absolute; left: 122px; top: 344px; width: 440px; height: 2px; background: var(--ink); transform-origin: 0 50%; }
#s02 .ix { position: absolute; left: 122px; width: 560px; }
#s02 .ix-k { display: flex; align-items: center; gap: 14px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--ink); white-space: nowrap; }
#s02 .ix-k b { font-weight: 500; color: var(--muted); min-width: 30px; }
#s02 .ix-l { margin: 10px 0 0 44px; font: italic var(--serif-w) 28px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const m = still(ctx, "live-top-c18@2x.png", IMG, CROP, M, { id: "s02-m" });
    // the root's portrait, page (820, 428), with its name under it
    const r = { cx: m.X(820), cy: m.Y(446), rx: 46, ry: 50 };
    const ly = 612;
    const row = (id, top, n, key, line) =>
      `<div class="ix" id="${id}" style="top:${top}px"><div class="ix-k"><b>${n}</b>${key}</div><div class="ix-l">${line}</div></div>`;
    return `<div class="nm" id="s02-nm"><svg viewBox="0 0 600 150"><text x="4" y="122">Quirqy</text></svg></div>
<div class="rule" id="s02-rule"></div>
${row("s02-r1", 384, "1", "THE REPOSITORY", "every folder and file, one molecule")}
${row("s02-r2", 474, "2", "ITS HISTORY", "its commits, replayed in order")}
${row("s02-r3", 564, "3", "ITS PEOPLE", "each commit's author, at the root")}
<div class="rig" id="s02-rig">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" class="cl" id="s02-c1" cx="${r.cx}" cy="${r.cy}" rx="${r.rx}" ry="${r.ry}"/>
  <path pathLength="100" class="cl" id="s02-l1a" d="M${r.cx - r.rx - 6} ${r.cy + 8}L${M.x} ${ly}"/>
  <path pathLength="100" class="cp" id="s02-l1b" d="M${M.x - 6} ${ly}H${M.x - 84}"/>
</svg>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s02-m"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.04);
    tl.fromTo($("#s02-rig"), { scale: 1, transformOrigin: "70% 50%" }, { scale: 1.016, duration: T, ease: "none" }, S);
    const q = k.word(seg, "Quirqy");
    const text = $("#s02-nm text");
    tl.fromTo(text, { strokeDashoffset: 1400, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, q - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, q + 0.45);
    tl.fromTo($("#s02-nm"), { y: 10 }, { y: 0, duration: 1.6, ease: "expo.out" }, q - 0.35);
    k.strike($("#s02-rule"), q + 0.3, 0.7);
    k.rise($("#s02-r1"), k.word(seg, "repository") - 0.15, { y: 12, dur: 0.6 });
    k.rise($("#s02-r2"), k.word(seg, "history") - 0.15, { y: 12, dur: 0.6 });
    const p = k.word(seg, "people") - 0.2;
    k.rise($("#s02-r3"), p, { y: 12, dur: 0.6 });
    k.draw([$("#s02-c1")], p, 0.55, 0, "power2.inOut");
    k.draw([$("#s02-l1a")], p + 0.35, 0.4, 0, "power2.out");
    k.draw([$("#s02-l1b")], p + 0.7, 0.25, 0, "power2.out");
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("Quirqy") - 0.3, vol: 0.14 }];
  },
};
