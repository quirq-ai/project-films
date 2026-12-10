// 05 · Which slit. The same bench with the which-slit detector switched on (slit-watch.mp4 from
// 0.3 s, 10 Dec 2026, page x 240 to 1224, y 120 to 990): each slit now sends out its own wave
// (orange from the top slit, blue from the bottom), and the dots spread into one smooth hump.
// The live readout says "0% no stripes". Callouts on "which" (the detector at the slits),
// "vanish" (the hump) and "paths" (the two waves).

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 110, y: 228, w: 720 }, H = 637;
const s = 720 / 984;
const X = (x) => Math.round(M.x + (x - 240) * s), Y = (y) => Math.round(M.y + (y - 120) * s);
const CX = M.x + M.w + 42;

export default {
  id: "05",
  css: CALLOUT_CSS("s05") + `#s05 .cap { left: ${CX}px; width: ${1810 - CX}px; }`,
  html(ctx) {
    const m = clip(ctx, "s05-watch.mp4", M, H, { id: "s05-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${ctx.fig(ctx.seg.fig, "DOUBLE SLIT · WHICH-SLIT DETECTOR · LIVE")}
${m.frame}
${ctx.cap("s05c", { big: "0%", unit: "stripe contrast", title: "Which slit", line: "the bench reads it off the wave" })}`;
  },
  extra(ctx) {
    const m = clip(ctx, "s05-watch.mp4", M, H, { id: "s05-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const edge = M.x + M.w;
    // the detector marks at both slits, page (300, 456) and (300, 573)
    const d = { cx: X(306), cy: Y(515), rx: 34, ry: 62 }, y1 = Y(300);
    // the hump on strip and counts, page (1090, 515)
    const c2 = { cx: X(1090), cy: Y(515), rx: 96, ry: 110 };
    // the two waves: orange above, blue below, page (560, 330) and (560, 700); a bracket joins
    // them and its leader leaves from the top, above the hump's ring
    const wa = { x: X(560), y: Y(330) }, wb = { x: X(560), y: Y(700) }, r = 28, bx = wa.x + r + 26, y3 = wa.y;
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" class="cl" id="s05-c1" cx="${d.cx}" cy="${d.cy}" rx="${d.rx}" ry="${d.ry}"/>
  <path pathLength="100" class="cl" id="s05-l1a" d="M${d.cx + 10} ${d.cy - d.ry - 2}L${d.cx + 70} ${y1}H${edge}"/>
  <path pathLength="100" class="cp" id="s05-l1b" d="M${edge + 6} ${y1}H${edge + 32}"/>
  <ellipse pathLength="100" class="cl" id="s05-c2" cx="${c2.cx}" cy="${c2.cy}" rx="${c2.rx}" ry="${c2.ry}"/>
  <path pathLength="100" class="cl" id="s05-l2a" d="M${c2.cx + c2.rx + 2} ${c2.cy}H${edge}"/>
  <path pathLength="100" class="cp" id="s05-l2b" d="M${edge + 6} ${c2.cy}H${edge + 32}"/>
  <circle pathLength="100" class="cl" id="s05-c3a" cx="${wa.x}" cy="${wa.y}" r="${r}"/>
  <circle pathLength="100" class="cl" id="s05-c3b" cx="${wb.x}" cy="${wb.y}" r="${r}"/>
  <path pathLength="100" class="cl" id="s05-l3a" d="M${wb.x + r + 2} ${wb.y}H${bx}V${wa.y}M${wa.x + r + 2} ${wa.y}H${edge}"/>
  <path pathLength="100" class="cp" id="s05-l3b" d="M${edge + 6} ${y3}H${edge + 32}"/>
</svg>
<div class="callout-label" id="s05-t1" style="left:${CX}px;top:${y1 - 19}px">a detector at the slits</div>
<div class="callout-label" id="s05-t2" style="left:${CX}px;top:${c2.cy - 19}px">one smooth hump</div>
<div class="callout-label" id="s05-t3" style="left:${CX}px;top:${y3 - 19}px">one wave per slit</div>`;
    return `${m.video}\n${overlay("s05-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s05-m"), $("s05-m-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    const call = (n, rings, t, ring = 0.45) => {
      k.draw(rings.map((r) => $(r)), t, ring, 0.1, "power2.inOut");
      k.draw([$(`s05-l${n}a`)], t + ring - 0.1, 0.3, 0, "power2.out");
      k.draw([$(`s05-l${n}b`)], t + ring + 0.17, 0.12, 0, "power2.out");
      k.rise($(`s05-t${n}`), t + ring + 0.2, { y: 10, dur: 0.45 });
    };
    const off = (els, t) => tl.fromTo(els.map((e) => $(e)), { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, t);
    const t1 = k.word(seg, "which") - 0.1, t2 = k.word(seg, "vanish") - 0.2, t3 = k.word(seg, "paths") - 0.2;
    call(1, ["s05-c1"], t1);
    call(2, ["s05-c2"], t2, 0.5);
    k.capBlock("s05c", t2 + 0.1);
    off(["s05-c1", "s05-l1a", "s05-l1b", "s05-t1"], t2 - 0.35);
    call(3, ["s05-c3a", "s05-c3b"], t3);
  },
};
