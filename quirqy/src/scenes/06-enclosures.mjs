// 06 · Enclosures. The live Data Lab playing, held calm at commit 19 of the bundled example
// (10 Dec 2026): every folder but the root is now a glass enclosure round its atoms and the
// folders nested inside. Callouts on the words: the root (the author's portrait, no shell) on
// "root", the brand folder's shell on "enclosure", the plugins shell with plugins/quirq
// nested inside it on "nested".

import { still, CALLOUT_CSS, IMG } from "./_kit.mjs";

const CROP = { x: 280, y: 130, w: 1180, h: 570 };
const M = { x: 110, y: 230, w: 1180 };

export default {
  id: "06",
  css: CALLOUT_CSS("s06") + `
#s06 .rig { position: absolute; inset: 0; }
`,
  html(ctx) {
    const m = still(ctx, "live-enclosures-c19@2x.png", IMG, CROP, M, { id: "s06-m" });
    const R = M.x + M.w, LX = R + 42;
    // page px: the root's portrait (863, 194) and name; the brand shell (1290 to 1430, 240 to
    // 360); the plugins shell (815 to 1022, 475 to 672)
    const c1 = { x: m.X(863), y: m.Y(215), rx: 60, ry: 62 };
    const c2 = { x: m.X(1360), y: m.Y(300), rx: 80, ry: 70 };
    const c3 = { x: m.X(918), y: m.Y(573), rx: 114, ry: 108 };
    return `${ctx.fig(ctx.seg.fig, "PLAYING · LIVE, COMMIT 19 OF 50")}
<div class="rig" id="s06-rig">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" class="cl" id="s06-c1" cx="${c1.x}" cy="${c1.y}" rx="${c1.rx}" ry="${c1.ry}"/>
  <path pathLength="100" class="cl" id="s06-l1a" d="M${c1.x + c1.rx + 8} ${c1.y}H${R}"/>
  <path pathLength="100" class="cp" id="s06-l1b" d="M${R + 6} ${c1.y}H${R + 32}"/>
  <ellipse pathLength="100" class="cl" id="s06-c2" cx="${c2.x}" cy="${c2.y}" rx="${c2.rx}" ry="${c2.ry}"/>
  <path pathLength="100" class="cl" id="s06-l2a" d="M${c2.x + c2.rx + 6} ${c2.y}H${R}"/>
  <path pathLength="100" class="cp" id="s06-l2b" d="M${R + 6} ${c2.y}H${R + 32}"/>
  <ellipse pathLength="100" class="cl" id="s06-c3" cx="${c3.x}" cy="${c3.y}" rx="${c3.rx}" ry="${c3.ry}"/>
  <path pathLength="100" class="cl" id="s06-l3a" d="M${c3.x + c3.rx + 8} ${c3.y}H${R}"/>
  <path pathLength="100" class="cp" id="s06-l3b" d="M${R + 6} ${c3.y}H${R + 32}"/>
</svg>
</div>
<div class="callout-label" id="s06-t1" style="left:${LX}px;top:${c1.y - 19}px">the root: no enclosure</div>
<div class="mcap" id="s06-t1b" style="left:${LX + 2}px;top:${c1.y + 26}px">THE COMMIT'S AUTHOR</div>
<div class="callout-label" id="s06-t2" style="left:${LX}px;top:${c2.y - 19}px">a folder's enclosure</div>
<div class="mcap" id="s06-t2b" style="left:${LX + 2}px;top:${c2.y + 26}px">THE BRAND/ FOLDER</div>
<div class="callout-label" id="s06-t3" style="left:${LX}px;top:${c3.y - 19}px">nested folders, nested shells</div>
<div class="mcap" id="s06-t3b" style="left:${LX + 2}px;top:${c3.y + 26}px">PLUGINS/ HOLDS PLUGINS/QUIRQ/</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s06-m"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.04);
    tl.fromTo($("#s06-rig"), { scale: 1, transformOrigin: "45% 45%" }, { scale: 1.014, duration: T, ease: "none" }, S);
    k.rise($(".fig"), S + 0.12, { y: 8, dur: 0.5 });
    const beat = (i, w) => {
      const t = k.word(seg, w) - 0.15;
      k.draw([$(`#s06-c${i}`)], t, 0.55, 0, "power2.inOut");
      k.draw([$(`#s06-l${i}a`)], t + 0.32, 0.35, 0, "power2.out");
      k.draw([$(`#s06-l${i}b`)], t + 0.62, 0.15, 0, "power2.out");
      k.rise([$(`#s06-t${i}`), $(`#s06-t${i}b`)], t + 0.66, { y: 10, dur: 0.5, stagger: 0.12 });
    };
    beat(1, "root");
    beat(2, "enclosure");
    beat(3, "nested");
  },
};
