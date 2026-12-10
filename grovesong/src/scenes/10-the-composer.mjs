// 10 · The composer (night). The live composer (compose.mp4, 10 Dec 2026): its bar open
// ("Tap trees in the order you want them", tempo 96), five trees tapped in turn (each lights,
// shows its note and joins the bar as a chip), then play. The app's own notes for the taps
// sound under them (tools/notes.mjs, group "compose", which runs on into the melody under the
// next frame). The app's name line and the scene credit at the top are cropped out. Each tap
// gets a numbered ring and a row in the margin; "up to 32" lands on "thirty-two" (DT = 32,
// app.pretty.js:4175); the play button is ringed on "play". The HUD counts 6 to 10, as the
// app's own line does ("10 of 230 trees heard").

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";
import { CLIP } from "./_clips.mjs";

const C = CLIP.compose;
const CROP = { x: 200, y: 56, w: 900, h: 668 };
const M = { x: 110, y: 222, w: 870 };
// the taps (tools/out/session.json, recording "compose") and their notes (clip time)
const TAPS = [
  { x: 718.9, y: 653.5, t: 1.0332, note: "D4", voice: "kalimba" },
  { x: 923, y: 670.5, t: 2.2713, note: "F♯4", voice: "kalimba" },
  { x: 510.7, y: 618.2, t: 3.6721, note: "A4", voice: "handpan" },
  { x: 543.8, y: 594.8, t: 5.1551, note: "E4", voice: "handpan" },
  { x: 631.7, y: 94.1, t: 6.3141, note: "D5", voice: "bells" },
];
const PLAY = { x: 386, y: 689 };

const parts = (ctx) => clip(ctx, C.file, CROP, M, { id: "s10-m", start: ctx.seg.start + C.delay, dur: ctx.seg.dur - C.delay, mediaStart: C.ms });

export default {
  id: "10",
  css: CALLOUT_CSS("s10") + `
#s10-ov .bd circle { fill: rgba(5, 6, 12, 0.6); stroke: #a9c2ff; stroke-width: 2; }
#s10-ov .bd text { fill: #dce6ff; font: 600 16px "JetBrains Mono", monospace; }
#s10 .side { position: absolute; left: 1060px; top: 262px; width: 740px; }
#s10 .li { display: flex; align-items: baseline; gap: 18px; height: 76px; white-space: nowrap; }
#s10 .li b { font: 600 19px/1 "JetBrains Mono", monospace; color: var(--link); width: 22px; }
#s10 .li .n { font: var(--display-w) 54px/1 var(--display); color: var(--ink); width: 112px; }
#s10 .li .v { font: italic var(--serif-w) 30px/1 var(--serif); color: var(--ink2); }
#s10 .up { margin-top: 22px; padding-top: 22px; border-top: 1.5px solid var(--line); font: 400 17px/1.6 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s10 .up i { font-style: normal; color: var(--link); }
`,
  html(ctx) {
    const m = parts(ctx);
    const items = TAPS.map((h, i) => `<div class="li" id="s10-i${i + 1}"><b>${i + 1}</b><span class="n">${h.note}</span><span class="v">${h.voice}</span></div>`).join("\n");
    return `${ctx.fig(ctx.seg.fig, "THE COMPOSER · LIVE, 10 DEC 2026")}
${m.frame}
<div class="side">${items}
<div class="up" id="s10-up">UP TO <i>32</i> TREES, IN THE ORDER TAPPED</div></div>`;
  },
  extra(ctx) {
    const m = parts(ctx);
    const badge = (id, n, x, y) => `<g class="bd" id="${id}"><circle cx="${x}" cy="${y}" r="14"/><text x="${x}" y="${y + 6}" text-anchor="middle">${n}</text></g>`;
    const rings = TAPS.map((h, i) => {
      const x = m.X(h.x), y = m.Y(h.y);
      const by = h.y > 400 ? y - 34 : y + 34;
      return `<circle pathLength="100" class="cl" id="s10-c${i + 1}" cx="${x}" cy="${y}" r="26"/>${badge(`s10-b${i + 1}`, i + 1, x + 26, by)}`;
    }).join("\n");
    const p = { x: m.X(PLAY.x), y: m.Y(PLAY.y) };
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${rings}
<circle pathLength="100" class="cl" id="s10-play" cx="${p.x}" cy="${p.y}" r="27"/></svg>`;
    return `${m.video}\n${overlay("s10-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s10-m"), $("s10-m-vw")], { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out" }, S + 0.02);
    k.fade(el.querySelector(".fig"), S + 0.3, 0.5);
    // the video starts at clip time 0.6; the taps' notes sound at these clip times
    const AT = [1.0332, 2.2713, 3.6721, 5.1551, 6.3141].map((t) => S + (t - 0.6));
    AT.forEach((t, i) => {
      const n = i + 1;
      k.draw([$(`s10-c${n}`)], t - 0.02, 0.35, 0, "power2.out");
      tl.fromTo($(`s10-b${n}`), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.28, ease: "back.out(2)" }, t + 0.12);
      k.rise($(`s10-i${n}`), t + 0.05, { y: 10, dur: 0.4 });
      k.counter(t + 0.1, "TREES HEARD", 5 + n, 0.3);
    });
    k.rise($("s10-up"), k.word(seg, "thirty-two") - 0.1, { y: 10, dur: 0.5 });
    k.draw([$("s10-play")], k.word(seg, "play") - 0.05, 0.45, 0, "power2.out");
  },
  sfx(ctx) {
    // the composer file's first note sits 0.02 s in and sounds at clip time 1.033; it runs on
    // under frame 11 until the close's recording takes the melody over (tools/notes.mjs)
    return [{ name: "grove-compose", at: ctx.seg.start + C.delay + (1.0332 - C.ms) - 0.02, vol: 0.3, track: 15 }];
  },
};
