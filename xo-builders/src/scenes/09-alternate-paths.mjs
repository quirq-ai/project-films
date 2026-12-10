// 09 · Alternate paths. A real recording of the live app (10 Dec 2026): xo-space with three
// branches on the canvas (main, channels/canary and lkgr, added from the branch list), "Play
// all factories" ticked and play pressed 0.4 s in; every factory replays its own chapter from
// its first commit. Callouts: on "factory" the three nameplates, on "timeline" the replay
// rail, on "Play" the "Play all factories" box. The list keeps them; the note under it is the
// app's own "3 / 6": up to six factories share a canvas.

import { clip, overlay, badge, CALLOUT_CSS } from "./_kit.mjs";

const VID = { w: 1344, h: 840 };
const CROP = { x: 0, y: 76, w: 1344, h: 764 };
const M = { x: 650, y: 216, w: 1160 };
// video px (the 1600x1000 page at 0.84)
const PLATES = [{ x1: 436, y1: 424, x2: 522, y2: 482 }, { x1: 804, y1: 424, x2: 960, y2: 482 }, { x1: 637, y1: 618, x2: 723, y2: 676 }];
const RAIL = { x1: 300, y1: 726, x2: 1300, y2: 776 };
const ALL = { x1: 1228, y1: 792, x2: 1304, y2: 810 };

export default {
  id: "09",
  css: CALLOUT_CSS("s09") + `
#s09-ov .note { position: absolute; left: 122px; top: 560px; font: 400 17px/1.6 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const m = clip(ctx, "branches-play.mp4", VID, CROP, M, { id: "s09-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${ctx.fig(7, "XO-SPACE · THREE BRANCHES, PLAY ALL · LIVE")}
${m.frame}`;
  },
  extra(ctx) {
    const m = clip(ctx, "branches-play.mp4", VID, CROP, M, { id: "s09-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const r = (b, id, pad = 7) => `<rect pathLength="100" class="cp" id="${id}" x="${m.X(b.x1) - pad}" y="${m.Y(b.y1) - pad}" width="${m.X(b.x2) - m.X(b.x1) + 2 * pad}" height="${m.Y(b.y2) - m.Y(b.y1) + 2 * pad}" rx="9"/>`;
    const items = ["a factory for each branch", "its own first-parent timeline", "play all: each replays its own chapter"];
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${PLATES.map((b, i) => r(b, `s09-c1${"abc"[i]}`)).join("\n  ")}
  ${badge("s09-b1", 1, m.X(PLATES[0].x1) - 28, m.Y(PLATES[0].y1) - 6)}
  ${r(RAIL, "s09-c2")}
  ${badge("s09-b2", 2, m.X(RAIL.x1) - 30, m.Y(RAIL.y1) + 4)}
  ${r(ALL, "s09-c3", 8)}
  ${badge("s09-b3", 3, m.X(ALL.x1) - 30, m.Y(ALL.y1) + 8)}
</svg>
${items.map((t, i) => `<div class="li" id="s09-i${i + 1}" style="left:120px;top:${300 + i * 74}px"><b>${i + 1}</b><span>${t}</span></div>`).join("\n")}
<div class="note" id="s09-note">PARALLEL WORLDS 3 / 6<br>UP TO SIX FACTORIES ON A CANVAS</div>`;
    return `${m.video}\n${overlay("s09-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s09-m"), $("s09-m-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S);
    const at = [k.word(seg, "factory") - 0.1, k.word(seg, "timeline") - 0.1, k.word(seg, "Play") - 0.1];
    k.draw([$("s09-c1a"), $("s09-c1b"), $("s09-c1c")], at[0], 0.45, 0.3, "power2.out");
    k.draw([$("s09-c2")], at[1], 0.5, 0, "power2.out");
    k.draw([$("s09-c3")], at[2], 0.4, 0, "power2.out");
    at.forEach((t, i) => {
      const n = i + 1;
      tl.fromTo($(`s09-b${n}`), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)" }, t + 0.2);
      k.rise($(`s09-i${n}`), t + 0.1, { y: 10, dur: 0.45 });
    });
    k.rise($("s09-note"), k.word(seg, "Play") + 0.6, { y: 8, dur: 0.5 });
  },
};
