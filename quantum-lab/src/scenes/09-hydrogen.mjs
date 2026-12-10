// 09 · Hydrogen. The live hydrogen bench (10 Dec 2026, page x 0 to 1224, y 55 to 989): the 1s
// cloud filling from 64,771 to 90,000 detections (atom-fill.mp4 from 4.5 s, its last frame
// held 0.85 s), then level 3 is clicked (atom-glow.mp4 from 0 s, at scene 4.35 s): the cloud
// becomes 3d, falls to 2p with a red photon the bench labels 656 nm (the ladder's arrow 3 to
// 2, the spectrum's line and "Last photon: 656.1 nm ... 3 to 2 (Balmer series)"), then on to
// 1s with an ultraviolet one. Callouts on "cloud", "detections", "falls" and "red".

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 330, y: 228, w: 838 }, H = 640;
const s = 838 / 1224;
const X = (x) => Math.round(M.x + x * s), Y = (y) => Math.round(M.y + (y - 55) * s);
const CX = M.x + M.w + 42;

export default {
  id: "09",
  css: CALLOUT_CSS("s09") + `#s09 .fig { left: ${M.x + 10}px; }`,
  html(ctx) {
    const m = clip(ctx, "s09-atom.mp4", M, H, { id: "s09-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${ctx.fig(ctx.seg.fig, "HYDROGEN · LIVE")}
${m.frame}`;
  },
  extra(ctx) {
    const m = clip(ctx, "s09-atom.mp4", M, H, { id: "s09-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const edge = M.x + M.w;
    // the 1s cloud, page (683, 395)
    const c1 = { cx: X(683), cy: Y(395), rx: 150, ry: 140 };
    // the detections readout, page (1132 to 1200, 733 to 768)
    const c2 = { cx: X(1166), cy: Y(752), rx: 40, ry: 20 };
    // the ladder's arrow from level 3 to level 2, page (60 to 135, 295 to 400); its leader runs
    // along the top of the stage, above the "2p" title, at page y 90
    const c3 = { x: X(52), y: Y(290), w: X(140) - X(52), h: Y(402) - Y(290) }, y3 = Y(90);
    // the spectrum's red line, page (977, 875)
    const c4 = { cx: X(977), cy: Y(876), rx: 24, ry: 36 };
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" class="cl" id="s09-c1" cx="${c1.cx}" cy="${c1.cy}" rx="${c1.rx}" ry="${c1.ry}"/>
  <path pathLength="100" class="cl" id="s09-l1a" d="M${c1.cx + c1.rx + 2} ${c1.cy}H${edge}"/>
  <path pathLength="100" class="cp" id="s09-l1b" d="M${edge + 6} ${c1.cy}H${edge + 32}"/>
  <ellipse pathLength="100" class="cl" id="s09-c2" cx="${c2.cx}" cy="${c2.cy}" rx="${c2.rx}" ry="${c2.ry}"/>
  <path pathLength="100" class="cl" id="s09-l2a" d="M${c2.cx + c2.rx + 2} ${c2.cy}H${edge}"/>
  <path pathLength="100" class="cp" id="s09-l2b" d="M${edge + 6} ${c2.cy}H${edge + 32}"/>
  <rect pathLength="100" class="cl" id="s09-c3" x="${c3.x}" y="${c3.y}" width="${c3.w}" height="${c3.h}" rx="10"/>
  <path pathLength="100" class="cl" id="s09-l3a" d="M${c3.x + c3.w / 2} ${c3.y - 2}L${c3.x + c3.w / 2 + 40} ${y3}H${edge}"/>
  <path pathLength="100" class="cp" id="s09-l3b" d="M${edge + 6} ${y3}H${edge + 32}"/>
  <ellipse pathLength="100" class="cl" id="s09-c4" cx="${c4.cx}" cy="${c4.cy}" rx="${c4.rx}" ry="${c4.ry}"/>
  <path pathLength="100" class="cl" id="s09-l4a" d="M${c4.cx + c4.rx + 2} ${c4.cy}H${edge}"/>
  <path pathLength="100" class="cp" id="s09-l4b" d="M${edge + 6} ${c4.cy}H${edge + 32}"/>
</svg>
<div class="callout-label" id="s09-t1" style="left:${CX}px;top:${c1.cy - 19}px">each speck is one detection</div>
<div class="callout-label" id="s09-t2" style="left:${CX}px;top:${c2.cy - 19}px">90,000, the most the bench draws</div>
<div class="callout-label" id="s09-t3" style="left:${CX}px;top:${y3 - 19}px">level 3 falls to level 2</div>
<div class="callout-label" id="s09-t4" style="left:${CX}px;top:${c4.cy - 19}px">656 nm, the red line</div>`;
    return `${m.video}\n${overlay("s09-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s09-m"), $("s09-m-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    const call = (n, t, ring = 0.45) => {
      k.draw([$(`s09-c${n}`)], t, ring, 0, "power2.inOut");
      k.draw([$(`s09-l${n}a`)], t + ring - 0.1, 0.3, 0, "power2.out");
      k.draw([$(`s09-l${n}b`)], t + ring + 0.17, 0.12, 0, "power2.out");
      k.rise($(`s09-t${n}`), t + ring + 0.2, { y: 10, dur: 0.45 });
    };
    const off = (n, t) => tl.fromTo([$(`s09-c${n}`), $(`s09-l${n}a`), $(`s09-l${n}b`), $(`s09-t${n}`)], { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, t);
    call(1, k.word(seg, "cloud") - 0.2, 0.5);
    call(2, k.word(seg, "detections") - 0.25);
    // level 3 is clicked at S + 4.35; the cloud and its callouts make way
    const tx = S + 4.2;
    off(1, tx);
    off(2, tx);
    // the fall from 3 to 2 (the ladder's arrow from about S + 5.9), then the red line
    call(3, Math.max(k.word(seg, "falls") - 0.1, S + 5.9));
    call(4, k.word(seg, "red") - 0.25);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.seg.start + 4.35, vol: 0.2 }];
  },
};
