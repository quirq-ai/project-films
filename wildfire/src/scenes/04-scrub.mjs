// 04 · Scrub. A real drag of the live app's timeline (10 Dec 2026), recorded frame by frame:
// from Day 2 00:00 back to 14:00 (0 ac) and on to Day 2 14:00 (6,170 ac), with the app's
// clock beside it. A ring rides the timeline thumb (its x from the capture's own minute,
// frame by frame); the clock's time is boxed on "first spark"; on "faint line" the hourly
// perimeters and their own legend entry are marked. The HUD follows "Area burned".

import { clip, overlay, CALLOUT_CSS, LIST_CSS, CLIPS } from "./_kit.mjs";

const M = { x: 110, y: 206, w: 900 }, H = 662; // scrub.mp4: page x 0 to 1248, y 82 to 1000 at 0.72115
const C = { x: 1070, y: 206, w: 440 }, HC = 120; // scrub-clock.mp4: page x 1420 to 1596, y 8 to 56 at 2.5x
const s = 900 / 1248;
const thumbX = (t) => M.x + (69.5 + (t / 1440) * 971) * s; // the thumb's centre, page y 973
const TY = Math.round(M.y + (973 - 82) * s);

export default {
  id: "04",
  css: CALLOUT_CSS("s04") + LIST_CSS("s04"),
  html(ctx) {
    const m = clip(ctx, "scrub.mp4", M, H, { id: "s04-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const c = clip(ctx, "scrub-clock.mp4", C, HC, { id: "s04-c", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${ctx.fig(1, "SCRUB THE TIMELINE · LIVE, 10 DEC 2026")}
${m.frame}
${c.frame}`;
  },
  extra(ctx) {
    const m = clip(ctx, "scrub.mp4", M, H, { id: "s04-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const c = clip(ctx, "scrub-clock.mp4", C, HC, { id: "s04-c", start: ctx.seg.start, dur: ctx.seg.dur });
    const xs = CLIPS.scrub.t.map((t) => (thumbX(+t) - thumbX(600)).toFixed(1)).join(",");
    const x0 = Math.round(thumbX(600));
    // the dense hourly perimeters on the south-west flank (clip 255,345 to 375,465) and the
    // legend's "hourly perimeters" entry (clip x 238 to 332, y 586)
    const hp = { x: M.x + 315, y: M.y + 405 };
    const items = ["back to 14:00, the first spark", "on to 14:00 the next day", "one faint line for every past hour"];
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <g id="s04-ring" data-xs="${xs}"><circle pathLength="100" class="cl" id="s04-c1" cx="${x0}" cy="${TY}" r="20"/></g>
  <rect pathLength="100" class="cp" id="s04-c2" x="${C.x + 102}" y="${C.y + 16}" width="${314}" height="${52}" rx="8"/>
  <ellipse pathLength="100" class="cl" id="s04-c3" cx="${hp.x}" cy="${hp.y}" rx="98" ry="34" transform="rotate(45 ${hp.x} ${hp.y})"/>
  <path pathLength="100" class="cl" id="s04-c4" d="M${M.x + 236} ${M.y + 599}H${M.x + 334}"/>
</svg>
${items.map((t, i) => `<div class="li" id="s04-i${i + 1}" style="left:${C.x}px;top:${C.y + HC + 46 + i * 58}px"><b>${i + 1}</b><span>${t}</span></div>`).join("\n")}`;
    return `${m.video}\n${c.video}\n${overlay("s04-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s04-m"), $("s04-m-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    tl.fromTo([$("s04-c"), $("s04-c-vw")], { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.2);
    // "Drag": a ring on the thumb that then rides it, frame by frame
    const ring = $("s04-ring");
    const xs = ring.dataset.xs.split(",").map(Number);
    k.draw([$("s04-c1")], k.word(seg, "Drag") - 0.15, 0.4, 0, "power2.out");
    const o = { v: 0 };
    tl.fromTo(o, { v: 0 }, { v: xs.length - 1, duration: (xs.length - 1) / 30, ease: "none", onUpdate: () => ring.setAttribute("transform", `translate(${xs[Math.min(xs.length - 1, Math.floor(o.v))]} 0)`) }, S);
    // "first spark": the clock reads 14:00; "next afternoon": Day 2 14:00
    const f = k.word(seg, "first") - 0.1;
    k.draw([$("s04-c2")], f, 0.45, 0, "power2.out");
    k.rise($("s04-i1"), f + 0.1, { y: 8, dur: 0.45 });
    k.rise($("s04-i2"), k.word(seg, "next") - 0.05, { y: 8, dur: 0.45 });
    tl.fromTo($("s04-c1"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, k.word(seg, "with"));
    // "traced as a faint line": the hourly perimeters and the legend's own entry
    k.draw([$("s04-c3")], k.word(seg, "traced") - 0.1, 0.5, 0, "power2.out");
    k.draw([$("s04-c4")], k.word(seg, "faint") - 0.1, 0.35, 0, "power2.out");
    k.rise($("s04-i3"), k.word(seg, "faint"), { y: 8, dur: 0.45 });
    for (const [t, v, d] of seg.cnt) k.counter(S + t, "ACRES BURNED", v, d);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.seg.start + 72 / 30, vol: 0.18 }, { name: "tick", at: ctx.seg.start + 153 / 30, vol: 0.16 }];
  },
};
