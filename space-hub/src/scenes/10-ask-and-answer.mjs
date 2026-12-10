// 10 · Ask and answer. The quirq-explainer channel's conversation in the live app (10 Dec
// 2026). On "asks" the request from a person (sharmasuraj0123, Oct 29) is boxed; on
// "answers" euler's reply in the same thread. The page pans down: on "builds" euler's later
// message ("Built it, ...") is boxed; on "result" the channel's OUTPUT, index.html, which
// euler pushed (the Activity tab's "quirq-explainer: build the interactive explainer and
// tick its outcome").

import { mount } from "./_mount.mjs";

const CROP = { x: 284, y: 292, w: 972, h: 560 };
const M = { x: 410, y: 214, w: 1100 };
const DY = 180;

export default {
  id: "10",
  css: `
#s10 .callout-label.r { left: 1546px; }
#s10 .callout-label.l { right: 1546px; text-align: right; }
`,
  html(ctx) {
    const m = mount(ctx, "live-explainer-tall@2x.png", CROP, M, { id: "s10-m" });
    const { X, Y, s } = m;
    const Y2 = (y) => Y(y - DY);
    const ask = [X(303), Y(424), X(917), Y(516)];
    const answer = [X(303), Y(520), X(917), Y(630)];
    const built = [X(303), Y2(876), X(917), Y2(1027)];
    const out = [X(952), Y2(496), X(1236), Y2(581)];
    const cy = (q) => Math.round((q[1] + q[3]) / 2);
    const rect = (id, q) => `<rect pathLength="100" id="${id}" x="${q[0]}" y="${q[1]}" width="${q[2] - q[0]}" height="${q[3] - q[1]}" rx="10"/>`;
    const left = (id, q) => `<path pathLength="100" id="${id}" d="M${q[0] - 4} ${cy(q)}L392 ${cy(q)}"/>`;
    return `${ctx.fig(6, "#QUIRQ-EXPLAINER · LIVE, 10 DEC 2026")}
<div class="rig" id="s10-rig" data-pan="${Math.round(DY * s)}" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <g id="s10-p1">${rect("s10-c1", ask)} ${left("s10-l1", ask)} ${rect("s10-c2", answer)} ${left("s10-l2", answer)}</g>
  ${rect("s10-c3", built)} ${left("s10-l3", built)}
  ${rect("s10-c4", out)}
  <path pathLength="100" id="s10-l4" d="M${out[2] + 4} ${cy(out)}L1530 ${cy(out)}"/>
</svg>
<div class="callout-label l" id="s10-t1" style="top:${cy(ask) - 20}px">someone asks</div>
<div class="callout-label l" id="s10-t2" style="top:${cy(answer) - 20}px">the agent answers</div>
<div class="callout-label l" id="s10-t3" style="top:${cy(built) - 20}px">and builds it</div>
<div class="callout-label r" id="s10-t4" style="top:${cy(out) - 20}px">the result, pushed</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s10-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s10-rig"), { scale: 1, transformOrigin: "50% 45%" }, { scale: 1.014, duration: T, ease: "none" }, S);
    const beat = (w, i, dt = 0.15) => {
      const t = k.word(seg, w) - dt;
      k.draw([$(`#s10-c${i}`)], t, 0.6, 0, "power2.inOut");
      k.draw([$(`#s10-l${i}`)], t + 0.35, 0.35, 0, "power2.out");
      k.rise($(`#s10-t${i}`), t + 0.5, { y: 10, dur: 0.5 });
    };
    beat("asks", 1);
    beat("answers", 2);
    // pan down to the build and its output
    const p = k.word(seg, "thread") + 0.05;
    tl.to([$("#s10-p1"), $("#s10-t1"), $("#s10-t2")], { opacity: 0, duration: 0.3, ease: "none" }, p);
    tl.fromTo($("#s10-m-cam"), { y: 0 }, { y: -(+$("#s10-rig").dataset.pan), duration: 0.8, ease: "power3.inOut" }, p + 0.05);
    beat("builds", 3, -0.05);
    beat("result", 4);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("asks") - 0.1, vol: 0.15 },
      { name: "pencil", at: ctx.word("answers") - 0.1, vol: 0.15 },
      { name: "whoosh", at: ctx.word("thread") + 0.05, vol: 0.1 },
      { name: "seal", at: ctx.word("result") - 0.05, vol: 0.2 },
    ];
  },
};
