// 06 · Any page. A local test page of our own (127.0.0.1, in the scratchpad, not part of
// qtube), recorded on 10 Dec 2026 (embed-test.mp4): a click pastes the embed code exactly as the
// live watch page gives it for Galaxy Sandbox, and the live player loads inside it (the browser
// had opened the player once before, so it came up from its cache). The page then sends
// { quirqtube: 'play' }, { quirqtube: 'seek', time: 42 } and { quirqtube: 'pause' } by
// postMessage, and lists what the player posts back: 'ready', 'play' and 'pause', each with
// id, time and duration (FACTS.md). The page is shown whole, at full size, so its labels read;
// the label above it says it is a local test page. The pointer rings are drawn (the recording
// has no cursor). The HUD counts the replies.

import { clip, overlay, TEST, CALLOUT_CSS } from "./_kit.mjs";

const CROP = { x: 0, y: 0, w: 1600, h: 640 };
const M = { x: 160, y: 224, w: 1600 };
// embed-test.mp4, measured from its frames (seconds into the recording): the clicks, and when
// each reply is listed
const REC = { paste: 1.23, play: 3.5, seek: 4.9, pause: 5.81, ready: 1.77, playAns: 3.55, pauseAns: 5.85 };
// the buttons on the test page (page px)
const AT = { paste: [482, 365], play: [1000, 137], seek: [1000, 207], pause: [1000, 277] };

const times = (ctx) => {
  // the play click lands on "plays"
  const from = Math.max(0, REC.play - (ctx.word("plays") - 0.1 - ctx.seg.start));
  const at = (r) => +(ctx.seg.start + (r - from)).toFixed(3);
  const o = { from };
  for (const k of Object.keys(REC)) o[k] = at(REC[k]);
  return o;
};

export default {
  id: "06",
  css: CALLOUT_CSS("s06"),
  html(ctx) {
    const t = times(ctx);
    const m = clip(ctx, "embed-test.mp4", M, { id: "s06-m", start: ctx.seg.start, dur: ctx.seg.dur, from: t.from, CROP });
    const data = Object.entries(t).map(([k, v]) => `data-${k.toLowerCase()}="${v}"`).join(" ");
    return `${TEST("OUR OWN PAGE · THE EMBED CODE PASTED IN")}
${m.frame}
<i id="s06-t" hidden ${data}></i>`;
  },
  extra(ctx) {
    const t = times(ctx);
    const m = clip(ctx, "embed-test.mp4", M, { id: "s06-m", start: ctx.seg.start, dur: ctx.seg.dur, from: t.from, CROP });
    const ring = (id, [x, y]) => `<g id="${id}"><circle pathLength="100" class="halo" cx="${m.X(x)}" cy="${m.Y(y)}" r="20"/><circle pathLength="100" class="thick" cx="${m.X(x)}" cy="${m.Y(y)}" r="20"/></g>`;
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${ring("s06-r0", AT.paste)}${ring("s06-r1", AT.play)}${ring("s06-r2", AT.seek)}${ring("s06-r3", AT.pause)}
</svg>`;
    return `${m.video}\n${overlay("s06-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const d = $("s06-t").dataset;
    tl.fromTo([$("s06-m"), $("s06-m-vw")], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.02);
    // a ring on each click, gone soon after
    [["s06-r0", +d.paste], ["s06-r1", +d.play], ["s06-r2", +d.seek], ["s06-r3", +d.pause]].forEach(([id, at]) => {
      const g = $(id);
      k.draw(Array.from(g.querySelectorAll("circle")), at - 0.06, 0.3, 0, "power2.out");
      tl.fromTo(g, { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, at + 0.55);
    });
    // the replies
    k.counter(S + 0.05, "REPLIES", 0, 0.01);
    k.counter(+d.ready, "REPLIES", 1, 0.3);
    k.counter(+d.playans, "REPLIES", 2, 0.3);
    k.counter(+d.pauseans, "REPLIES", 3, 0.3);
  },
  sfx(ctx) {
    const t = times(ctx);
    return [
      { name: "tick", at: t.paste, vol: 0.14 },
      { name: "tick", at: t.play, vol: 0.12 },
      { name: "tick", at: t.seek, vol: 0.12 },
      { name: "tick", at: t.pause, vol: 0.12 },
    ];
  },
};
