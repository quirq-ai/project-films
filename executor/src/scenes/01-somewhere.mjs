// 01 · Somewhere to run. The hook: the plate `turns` engraves from the first frame. The
// agent's turns ask for shell commands (EXAMPLE commands, labelled on the plate); on
// "somewhere" the accent carries them into an unnamed dashed box, and its title arrives.
// The box's answers (keyed groups) stay hidden until the close.

import { PL } from "./_mount.mjs";

// The close's answers (keyed groups K-chat, K-box, K-user) are left out of this frame.
const ANSWERS = /<g class="K K-(chat|box|user)"[\s\S]*?<\/g>/g;

export default {
  id: "01",
  css: `
#s01 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s01 .plate-svg .K { color: var(--ink2); }
`,
  html(ctx) {
    return `${ctx.fig(1, "WHERE AN AGENT'S COMMANDS RUN")}
<div class="pw" id="s01-pw">${ctx.plate("turns").replace(ANSWERS, "")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const sw = k.word(seg, "somewhere");
    k.drawPlate(svg, S, T, { acc: sw - 0.25, accSpread: 0.35, lbl: 1.3, lblSpan: 1.2, mainSpread: 0.16, detSpread: 0.22 });
    tl.fromTo(svg.querySelector(".K-q text"), { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "none" }, sw - 0.1);
    tl.fromTo(el.querySelector("#s01-pw"), { scale: 1.035, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
  },
};
