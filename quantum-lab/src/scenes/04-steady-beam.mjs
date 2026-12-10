// 04 · Steady beam. The live double slit with "Steady beam" pressed at the clip's start
// (slit-beam.mp4, 10 Dec 2026, page x 240 to 1224, y 120 to 990): the wave fills the bench and
// the dots pile up into stripes on the screen, the counts chart (orange) following the wave's
// prediction (blue). Callouts on "dots" (the screen strip), "stripes" (the central stripe) and
// "predicts" (the blue curve). The beam's rate, 400 a second, is the live control's value
// (double-slit.js:34).

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 110, y: 228, w: 720 }, H = 637;
const s = 720 / 984;
const X = (x) => Math.round(M.x + (x - 240) * s), Y = (y) => Math.round(M.y + (y - 120) * s);
const CX = M.x + M.w + 42;

export default {
  id: "04",
  css: CALLOUT_CSS("s04") + `#s04 .cap { left: ${CX}px; width: ${1810 - CX}px; }`,
  html(ctx) {
    const m = clip(ctx, "s04-beam.mp4", M, H, { id: "s04-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${ctx.fig(ctx.seg.fig, "DOUBLE SLIT · STEADY BEAM · LIVE")}
${m.frame}
${ctx.cap("s04c", { big: "400", unit: "electrons a second", title: "Steady beam", line: "each one lands as a single dot" })}`;
  },
  extra(ctx) {
    const m = clip(ctx, "s04-beam.mp4", M, H, { id: "s04-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const edge = M.x + M.w;
    // the top of the screen strip, page x 962 to 1025, y 133 to 300; its leader at page y 216
    const st = { x: X(958), y: Y(133), w: X(1029) - X(958), h: Y(300) - Y(133) }, y1 = Y(216);
    // the central stripe across strip and counts, page (1080, 515)
    const c2 = { cx: X(1080), cy: Y(515), rx: 92, ry: 30 };
    // the blue prediction's upper lobe, page (1135, 357)
    const c3 = { cx: X(1135), cy: Y(357), rx: 30, ry: 24 };
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cl" id="s04-c1" x="${st.x}" y="${st.y}" width="${st.w}" height="${st.h}" rx="10"/>
  <path pathLength="100" class="cl" id="s04-l1a" d="M${st.x + st.w + 2} ${y1}H${edge}"/>
  <path pathLength="100" class="cp" id="s04-l1b" d="M${edge + 6} ${y1}H${edge + 32}"/>
  <ellipse pathLength="100" class="cl" id="s04-c2" cx="${c2.cx}" cy="${c2.cy}" rx="${c2.rx}" ry="${c2.ry}"/>
  <path pathLength="100" class="cl" id="s04-l2a" d="M${c2.cx + c2.rx + 2} ${c2.cy}H${edge}"/>
  <path pathLength="100" class="cp" id="s04-l2b" d="M${edge + 6} ${c2.cy}H${edge + 32}"/>
  <ellipse pathLength="100" class="cl" id="s04-c3" cx="${c3.cx}" cy="${c3.cy}" rx="${c3.rx}" ry="${c3.ry}"/>
  <path pathLength="100" class="cl" id="s04-l3a" d="M${c3.cx + c3.rx + 2} ${c3.cy}H${edge}"/>
  <path pathLength="100" class="cp" id="s04-l3b" d="M${edge + 6} ${c3.cy}H${edge + 32}"/>
</svg>
<div class="callout-label" id="s04-t1" style="left:${CX}px;top:${y1 - 19}px">every dot is one electron</div>
<div class="callout-label" id="s04-t2" style="left:${CX}px;top:${c2.cy - 19}px">stripes 6.3 nm apart</div>
<div class="callout-label" id="s04-t3" style="left:${CX}px;top:${c3.cy - 19}px">the wave's own prediction</div>`;
    return `${m.video}\n${overlay("s04-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s04-m"), $("s04-m-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    k.capBlock("s04c", S + 0.15);
    const call = (n, t, ring = 0.45) => {
      k.draw([$(`s04-c${n}`)], t, ring, 0, "power2.inOut");
      k.draw([$(`s04-l${n}a`)], t + ring - 0.1, 0.25, 0, "power2.out");
      k.draw([$(`s04-l${n}b`)], t + ring + 0.12, 0.12, 0, "power2.out");
      k.rise($(`s04-t${n}`), t + ring + 0.15, { y: 10, dur: 0.45 });
    };
    const t1 = k.word(seg, "dots") - 0.15, t2 = k.word(seg, "stripes") - 0.15, t3 = k.word(seg, "predicts") - 0.15;
    call(1, t1, 0.5);
    call(2, t2);
    call(3, t3);
  },
};
