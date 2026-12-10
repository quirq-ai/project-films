// 06 · XO. A real click on the live home page (10 Dec 2026, open-xo.mp4): 0.8 s in, the XO
// globe's label is clicked (page 1288, 511). XO has a `site` (js/content.js:81), so route()
// opens no panel (js/main.js:97-102): openSite() shows "Loading XO..." and loads
// products/xo/ into a frame that fills the page, under quirq's own bar ("quirq / XO" and its
// tag), and calls scene.pause() (js/main.js:119-134), which stops the ring's frames
// (js/scene.js:494-500). The clip starts 0.3 s in, so the click lands on "XO". The HUD's
// GLOBES 5 gives way to XO GLOBES 3 when the XO site, with its own three globes, appears.

import { clip, overlay, LIVE, CALLOUT_CSS, SIDE_CSS } from "./_kit.mjs";

const M = { x: 110, y: 224, w: 1024 };
const FROM = 0.3;

export default {
  id: "06",
  css: CALLOUT_CSS("s06") + SIDE_CSS("s06") + `
#s06 #s06-n1 { top: 300px; }
#s06 #s06-n2 { top: 392px; }
#s06 #s06-n3 { top: 484px; }
#s06 .nt b { width: 128px; }
`,
  html(ctx) {
    const m = clip(ctx, "open-xo.mp4", M, { id: "s06-m", start: ctx.seg.start, dur: 7.67, from: FROM });
    return `${LIVE("QUIRQ ORBIT · OPENING XO")}
${m.frame}
<div class="nt" id="s06-n1"><b>CLICK XO</b><span>no panel opens</span></div>
<div class="nt" id="s06-n2"><b>#xo</b><span>products/xo/ fills the page, in a frame</span></div>
<div class="nt" id="s06-n3"><b>BEHIND</b><span>scene.pause(): the ring stops drawing</span></div>`;
  },
  extra(ctx) {
    const m = clip(ctx, "open-xo.mp4", M, { id: "s06-m", start: ctx.seg.start, dur: 7.67, from: FROM });
    const tap = { x: m.X(1288), y: m.Y(511) };
    // quirq's own bar over the frame: the back button and "quirq / XO" (page 8 to 140, y 6 to 38)
    const cb = { x: m.X(8), y: m.Y(6), w: m.X(140) - m.X(8), h: m.Y(38) - m.Y(6) };
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <g id="s06-tp"><circle pathLength="100" class="halo" cx="${tap.x}" cy="${tap.y}" r="20"/><circle pathLength="100" class="thick" cx="${tap.x}" cy="${tap.y}" r="20"/></g>
  <g id="s06-cb"><rect pathLength="100" class="halo" x="${cb.x}" y="${cb.y}" width="${cb.w}" height="${cb.h}" rx="7"/><rect pathLength="100" class="thick" x="${cb.x}" y="${cb.y}" width="${cb.w}" height="${cb.h}" rx="7"/></g>
</svg>
<div class="pill" id="s06-pl" style="left:${cb.x + 4}px;top:${cb.y + cb.h + 12}px"><b>#xo</b> &nbsp;products/xo/</div>`;
    return `${m.video}\n${overlay("s06-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const W = (w) => k.word(seg, w);
    const at = (media) => S + media - 0.3;
    tl.fromTo([$("s06-m"), $("s06-m-vw")], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.02);
    // the click
    const tp = $("s06-tp");
    k.draw(Array.from(tp.querySelectorAll("circle")), at(0.8) - 0.1, 0.35, 0, "power2.out");
    tl.fromTo(tp, { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, at(1.15));
    k.rise($("s06-n1"), W("panel") - 0.15, { y: 10, dur: 0.45 });
    // its own site, under quirq's bar
    k.draw(Array.from($("s06-cb").querySelectorAll("rect")), W("site") - 0.12, 0.45, 0, "power2.out");
    tl.fromTo($("s06-pl"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, W("site") + 0.1);
    k.rise($("s06-n2"), W("site") - 0.05, { y: 10, dur: 0.45 });
    // and the orbit behind it pauses
    k.rise($("s06-n3"), W("pauses") - 0.12, { y: 10, dur: 0.45 });
    // the HUD: five globes, then the XO site's three
    k.counter(S + 0.05, "GLOBES", 5, 0.4);
    k.counter(at(3.0), "XO GLOBES", 3, 0.6);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.seg.start + 0.5 - 0.02, vol: 0.16 }];
  },
};
