// 01 · One message. The hook: the channel's delivered output, the tanker mooring simulator,
// running live (recorded 10 Dec 2026 from its public raw URL on the hub: Design storm, Free
// orbit with Follow, a slow orbit drag; FACTS.md, Captures). On "message" the view pulls back
// and the channel's first message lands beside it: the real request as the hub shows it
// (live-tanker-tall, the "User" turn only; the private-link message below it is never in the
// crop). The HUD counter goes from 0 to 1 on the same word.

import { clip, mount, overlay, SIM } from "./_mount.mjs";

const ASK = { x: 302, y: 311, w: 616, h: 92 };
const AM = { x: 930, y: 730, w: 880 };
const PULL = 0.8;

export default {
  id: "01",
  css: `
#s01 .lab { position: absolute; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const v = clip(ctx, "sim-storm.mp4", SIM.CROP, SIM.M, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `<div class="lab" id="s01-l1" style="left:${SIM.M.x}px;top:160px">THE DELIVERED OUTPUT · LIVE, 10 DEC 2026</div>
${v.frame}`;
  },
  extra(ctx) {
    // The video sits above the scene layer, so the message goes in a timed layer above it.
    const v = clip(ctx, "sim-storm.mp4", SIM.CROP, SIM.M, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur, still: "sim-storm-855.png" });
    const a = mount(ctx, "live-tanker-tall@2x.png", ASK, AM, { id: "s01-ask" });
    const lab = `<div id="s01-l2" style="position:absolute;right:110px;top:${AM.y - 80}px;text-align:right;font:400 17px/27px 'JetBrains Mono',monospace;letter-spacing:4px;color:var(--muted);white-space:nowrap">THE FIRST MESSAGE<br><span style="color:var(--link);letter-spacing:1px">#tanker-mooring-simulator</span></div>`;
    return `${v.video}\n${overlay("s01-ov", ctx.seg.start, ctx.seg.dur, lab + a.html)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const both = [$("s01-m"), $("s01-m-vw")];
    tl.fromTo(both, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    k.rise($("s01-l1"), S + 0.15, { y: 8, dur: 0.5 });
    const m = k.word(seg, "message");
    tl.fromTo(both, { scale: 1, transformOrigin: "0 0" }, { scale: 0.8, transformOrigin: "0 0", duration: 0.9, ease: "power2.inOut" }, m - 0.75);
    tl.fromTo($("s01-ask"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, m - 0.3);
    k.rise($("s01-l2"), m - 0.05, { y: 10, dur: 0.5 });
    k.counter(m - 0.05, "MESSAGES", 1, 0.6);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("message") - 0.05, vol: 0.2 }];
  },
};
