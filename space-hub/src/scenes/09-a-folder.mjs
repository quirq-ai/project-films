// 09 · A channel is a folder. The quirq-explainer channel opened as files in the live app
// (10 Dec 2026, "You are looking at this folder as files"): two folders and two files.
// Callouts on the words: the app's own note on "folder", README.md on "asked", chat.json on
// "conversation", inputs on "files", output on "out".

import { mount } from "./_mount.mjs";

const CROP = { x: 284, y: 220, w: 972, h: 320 };
const M = { x: 360, y: 262, w: 1200 };

export default {
  id: "09",
  css: `
#s09 .callout-label.r { left: 1596px; }
#s09 .callout-label.l { right: 1596px; text-align: right; }
`,
  html(ctx) {
    const m = mount(ctx, "live-explainer-folder@2x.png", CROP, M, { id: "s09-m" });
    const { X, Y } = m;
    const note = [X(332), Y(257), X(548), Y(280)];
    const readme = [X(609), Y(466), X(927), Y(535)];
    const chat = [X(289), Y(466), X(607), Y(535)];
    const inputs = [X(289), Y(362), X(767), Y(429)];
    const output = [X(769), Y(362), X(1247), Y(429)];
    const cy = (q) => Math.round((q[1] + q[3]) / 2);
    const rect = (id, q) => `<rect pathLength="100" id="${id}" x="${q[0]}" y="${q[1]}" width="${q[2] - q[0]}" height="${q[3] - q[1]}" rx="10"/>`;
    const left = (id, q) => `<path pathLength="100" id="${id}" d="M${q[0] - 4} ${cy(q)}L342 ${cy(q)}"/>`;
    const right = (id, q) => `<path pathLength="100" id="${id}" d="M${q[2] + 4} ${cy(q)}L1580 ${cy(q)}"/>`;
    return `${ctx.fig(5, "A CHANNEL, AS FILES · LIVE")}
<div class="rig" id="s09-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${rect("s09-c1", note)} ${left("s09-l1", note)}
  ${rect("s09-c2", readme)} ${right("s09-l2", readme)}
  ${rect("s09-c3", chat)} ${left("s09-l3", chat)}
  ${rect("s09-c4", inputs)} ${left("s09-l4", inputs)}
  ${rect("s09-c5", output)} ${right("s09-l5", output)}
</svg>
<div class="callout-label l" id="s09-t1" style="top:${cy(note) - 20}px">a folder</div>
<div class="callout-label r" id="s09-t2" style="top:${cy(readme) - 20}px">what is asked</div>
<div class="callout-label l" id="s09-t3" style="top:${cy(chat) - 20}px">the conversation</div>
<div class="callout-label l" id="s09-t4" style="top:${cy(inputs) - 20}px">what goes in</div>
<div class="callout-label r" id="s09-t5" style="top:${cy(output) - 20}px">what comes out</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s09-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s09-rig"), { scale: 1, transformOrigin: "50% 45%" }, { scale: 1.018, duration: T, ease: "none" }, S);
    const beats = [["folder", 1], ["asked", 2], ["conversation", 3], ["files", 4], ["out", 5]];
    for (const [w, i] of beats) {
      const t = k.word(seg, w) - 0.15;
      k.draw([$(`#s09-c${i}`)], t, 0.55, 0, "power2.inOut");
      k.draw([$(`#s09-l${i}`)], t + 0.3, 0.35, 0, "power2.out");
      k.rise($(`#s09-t${i}`), t + 0.45, { y: 10, dur: 0.5 });
    }
  },
  sfx(ctx) {
    return ["folder", "asked", "conversation", "files", "out"].map((w) => ({ name: "pencil", at: ctx.word(w) - 0.1, vol: 0.14 }));
  },
};
