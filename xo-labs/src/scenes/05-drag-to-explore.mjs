// 05 · Drag to explore. A real recording of the live site (10 Dec 2026, 2400x1000, no
// sign-in): a pointer pressed at (1250, 800) and dragged right to (1490, 790) in 60 moves
// over 1.3 s (the screencast draws no cursor, so the callout draws its path in step with
// it). The orbit swings, then eases back into its slow turn. The clip starts 0.38 s in, so
// the press lands on "Drag".

import { clip, overlay, two, CALLOUT_CSS } from "./_kit.mjs";

const VID = { w: 2400, h: 1000 };
const CROP = { x: 880, y: 150, w: 1150, h: 740 };
const M = { x: 444, y: 216, w: 1032 };
const FROM = 0.38;
const DOWN = 1.01, UP = 2.29; // into the recording
const P0 = [1250, 800], P1 = [1490, 790]; // page px

export default {
  id: "05",
  css: CALLOUT_CSS("s05"),
  html(ctx) {
    const m = clip(ctx, "drag-wide.mp4", VID, CROP, M, { id: "s05-m", start: ctx.seg.start, dur: ctx.seg.dur, from: FROM });
    return `${ctx.fig(4, "A DRAG · LIVE, 10 DEC 2026")}
${m.frame}`;
  },
  extra(ctx) {
    const m = clip(ctx, "drag-wide.mp4", VID, CROP, M, { id: "s05-m", start: ctx.seg.start, dur: ctx.seg.dur, from: FROM });
    const [ax, ay] = [m.X(P0[0]), m.Y(P0[1])], [bx, by] = [m.X(P1[0]), m.Y(P1[1])];
    const ang = Math.atan2(by - ay, bx - ax), h = 16, w = 0.5;
    const head = `M${(bx - h * Math.cos(ang - w)).toFixed(1)} ${(by - h * Math.sin(ang - w)).toFixed(1)}L${bx} ${by}L${(bx - h * Math.cos(ang + w)).toFixed(1)} ${(by - h * Math.sin(ang + w)).toFixed(1)}`;
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
${two("circle", `cx="${ax}" cy="${ay}" r="11"`, "s05-down")}
${two("path", `d="M${ax + 14} ${ay}L${bx} ${by}"`, "s05-path")}
${two("path", `d="${head}"`, "s05-head")}
</svg>
<div class="callout-label" id="s05-lbl" style="left:${ax - 6}px;top:${ay + 22}px">drag</div>`;
    return `${m.video}\n${overlay("s05-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const pair = (id) => [$(id + "-h"), $(id)];
    tl.fromTo([$("s05-m"), $("s05-m-vw")], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S);
    // the press, the path and the release, in step with the recording
    const down = S + 1.01 - 0.38, up = S + 2.29 - 0.38;
    k.draw(pair("s05-down"), down - 0.05, 0.3, 0, "power2.out");
    k.fade($("s05-lbl"), down, 0.35);
    k.draw(pair("s05-path"), down, up - down, 0, "none");
    k.draw(pair("s05-head"), up - 0.05, 0.25, 0, "power2.out");
    // let go: the marks step back while the orbit eases into its turn
    tl.fromTo([...pair("s05-down"), ...pair("s05-path"), ...pair("s05-head"), $("s05-lbl")], { opacity: 1 }, { opacity: 0.35, duration: 0.8, ease: "none", immediateRender: false }, k.word(seg, "eases") - 0.2);
  },
  sfx(ctx) {
    return [{ name: "whoosh", at: ctx.seg.start + 1.01 - 0.38 + 0.2, vol: 0.12 }];
  },
};
