// 14 · Close (paper). The opening's violin returns, still: B held on the A string, its first
// finger badge (hook-b4@2x.png, hook.mp4 at 3.0 s, 10 Dec 2026), and the opening's ring lands
// on it again on "B". The name draws its outline on "Rosin" and fills; the line (the
// portfolio's, in projects.json, after the app's byline "learn the violin") rises on "learn";
// the credits the scan and the parts ask for sit under the violin (worded as
// projects.json gives them; the scan's title has a dash on SuperSplat, written here with a
// colon); the address arrives last and the film ends on it. The site names no maker, so there
// is no maker's mark.

import { still, CALLOUT_CSS } from "./_kit.mjs";

const CROP = { x: 190, y: 100, w: 1340, h: 500 };
const M = { x: 110, y: 280, w: 1000 };
const BADGE = { x: 480.66, y: 339.36 };
const URL = "rosin-xo-2goqhdp.dev.apps.hello-xo.nl";

export default {
  id: "14",
  css: CALLOUT_CSS("s14") + `
#s14 .side { position: absolute; left: 1190px; top: 272px; width: 640px; }
#s14 .wm { width: 620px; height: 160px; }
#s14 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s14 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 150px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.3; stroke-dasharray: 2600; paint-order: stroke; }
#s14 .rule { height: 2px; width: 600px; background: var(--ink); margin: 18px 0 24px; transform-origin: 0 50%; }
#s14 .tag { font: italic var(--serif-w) 36px/1.25 var(--serif); color: var(--ink2); max-width: 620px; }
#s14 .open { margin-top: 44px; }
#s14 .open b { display: block; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); margin-bottom: 14px; }
#s14 .open span { display: inline-block; padding: 12px 22px; border: 2px solid var(--link); border-radius: 999px; font: 500 22px/1 "JetBrains Mono", monospace; color: var(--link); background: var(--surface); white-space: nowrap; }
#s14 .lic { position: absolute; left: 110px; top: 716px; width: 1000px; font: var(--serif-w) 27px/1.4 var(--serif); color: var(--ink2); }
#s14 .lic b { display: block; margin-bottom: 10px; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
`,
  html(ctx) {
    const m = still(ctx, "hook-b4@2x.png", CROP, M, { id: "s14-m" });
    const b = { x: m.X(BADGE.x), y: m.Y(BADGE.y) };
    return `${m.html}
<svg class="callouts" style="position:absolute;left:0;top:0" viewBox="0 0 1920 1080" width="1920" height="1080"><circle pathLength="100" class="cl" id="s14-ring" cx="${b.x}" cy="${b.y}" r="24"/></svg>
<div class="side">
  <div class="wm" id="s14-wm"><svg viewBox="0 0 620 160"><text x="0" y="128">Rosin</text></svg></div>
  <div class="rule" id="s14-rule"></div>
  <div class="tag" id="s14-tag">Learn the violin, one note at a time.</div>
  <div class="open" id="s14-open"><b>OPEN IT</b><span>${URL}</span></div>
</div>
<div class="lic" id="s14-lic"><b>CREDITS</b>Violin scan “Gaussian splatting samples: Violin” by Scan Studio Iris, on SuperSplat.<br>Four Seasons parts from the Mutopia Project, CC BY-SA 3.0.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s14-m"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, S + 0.1);
    k.draw([$("#s14-ring")], k.word(seg, "B") - 0.15, 0.5, 0, "power2.out");
    const r = k.word(seg, "Rosin");
    const text = $("#s14-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, r - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, r + 0.6);
    tl.fromTo($("#s14-wm"), { scale: 1.04, y: 10, transformOrigin: "0% 50%" }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, r - 0.35);
    k.strike($("#s14-rule"), r + 0.4, 0.8);
    k.rise($("#s14-tag"), k.word(seg, "learn") - 0.12, { y: 14, dur: 0.8 });
    k.rise($("#s14-lic"), k.word(seg, "one") - 0.1, { y: 12, dur: 0.8 });
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s14-open"), end - 0.1, { y: 14, dur: 0.7 });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("Rosin") - 0.3, vol: 0.14 }, { name: "seal", at: ctx.seg.voStart + 7.232 - 0.05, vol: 0.2 }];
  },
};
