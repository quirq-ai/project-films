// 04 · Carbons and atoms. The live Data Lab paused at commit 18 of the bundled example (10 Dec
// 2026), orbited close to the plugins branch: folders are grey carbon marbles bonded to their
// parents, files are coloured atoms hung below them. Callouts land on the words: the plugins
// carbon on "carbon", the bond down to plugins/quirq on "bonded", a cluster of file atoms on
// "atom". Wireframe marbles (files absent at this commit) are left unnamed.

import { still, CALLOUT_CSS, IMG } from "./_kit.mjs";

const CROP = { x: 440, y: 255, w: 740, h: 575 };
const M = { x: 250, y: 214, w: 810 };

export default {
  id: "04",
  css: CALLOUT_CSS("s04") + `
#s04 .rig { position: absolute; inset: 0; }
`,
  html(ctx) {
    const m = still(ctx, "live-anatomy-c18@2x.png", IMG, CROP, M, { id: "s04-m" });
    const R = M.x + M.w, LX = R + 42;
    // page px: the plugins carbon (808, 300); the bond to plugins/quirq (808, 315 to 354); the
    // plugins/quirq carbon (808, 368); four file atoms round (848, 527)
    const c1 = { x: m.X(808), y: m.Y(300), r: 24 };
    const c2 = { x: m.X(808), y: m.Y(368), r: 22 };
    const c3 = { x: m.X(848), y: m.Y(527), rx: 60, ry: 40 };
    return `${ctx.fig(ctx.seg.fig, "PAUSED · LIVE, COMMIT 18 OF 50")}
<div class="rig" id="s04-rig">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <circle pathLength="100" class="cl" id="s04-c1" cx="${c1.x}" cy="${c1.y}" r="${c1.r}"/>
  <path pathLength="100" class="cl" id="s04-l1a" d="M${c1.x + c1.r + 8} ${c1.y}H${R}"/>
  <path pathLength="100" class="cp" id="s04-l1b" d="M${R + 6} ${c1.y}H${R + 32}"/>
  <path pathLength="100" class="cl" id="s04-b2" d="M${m.X(808) + 9} ${m.Y(316)}V${m.Y(352)}"/>
  <circle pathLength="100" class="cl" id="s04-c2" cx="${c2.x}" cy="${c2.y}" r="${c2.r}"/>
  <path pathLength="100" class="cl" id="s04-l2a" d="M${c2.x + c2.r + 8} ${c2.y}H${R}"/>
  <path pathLength="100" class="cp" id="s04-l2b" d="M${R + 6} ${c2.y}H${R + 32}"/>
  <ellipse pathLength="100" class="cl" id="s04-c3" cx="${c3.x}" cy="${c3.y}" rx="${c3.rx}" ry="${c3.ry}"/>
  <path pathLength="100" class="cl" id="s04-l3a" d="M${c3.x + c3.rx + 8} ${c3.y}H${R}"/>
  <path pathLength="100" class="cp" id="s04-l3b" d="M${R + 6} ${c3.y}H${R + 32}"/>
</svg>
</div>
<div class="callout-label" id="s04-t1" style="left:${LX}px;top:${c1.y - 19}px">a folder: a grey carbon</div>
<div class="callout-label" id="s04-t2" style="left:${LX}px;top:${c2.y - 19}px">bonded to its parent</div>
<div class="callout-label" id="s04-t3" style="left:${LX}px;top:${c3.y - 19}px">a file: an atom</div>
<div class="mcap" id="s04-t3b" style="left:${LX + 2}px;top:${c3.y + 26}px">HUNG ONE TIER BELOW ITS FOLDER</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s04-m"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.04);
    tl.fromTo($("#s04-rig"), { scale: 1, transformOrigin: "50% 40%" }, { scale: 1.014, duration: T, ease: "none" }, S);
    k.rise($(".fig"), S + 0.12, { y: 8, dur: 0.5 });
    const beat = (i, w, shapes) => {
      const t = k.word(seg, w) - 0.15;
      k.draw(shapes.map((s) => $(s)), t, 0.5, 0.12, "power2.inOut");
      k.draw([$(`#s04-l${i}a`)], t + 0.32, 0.35, 0, "power2.out");
      k.draw([$(`#s04-l${i}b`)], t + 0.62, 0.15, 0, "power2.out");
      k.rise($(`#s04-t${i}`), t + 0.66, { y: 10, dur: 0.5 });
    };
    beat(1, "carbon", ["#s04-c1"]);
    beat(2, "bonded", ["#s04-b2", "#s04-c2"]);
    beat(3, "atom", ["#s04-c3"]);
    k.rise($("#s04-t3b"), k.word(seg, "below") - 0.1, { y: 8, dur: 0.45 });
  },
};
