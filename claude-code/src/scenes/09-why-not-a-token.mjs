// 09 · Why not a token (night). The gate plate: Remote Control, the container and the gate
// engrave first. The long-lived token's row draws on "long-lived" (claude setup-token,
// CLAUDE_CODE_OAUTH_TOKEN, inference-only: README.md:32-33) and the HUD badge glows; the
// refusal lands on "refuses"; then the container's own way, in the accent: the browser where
// you sign in on "full", the code back on "takes", and the route through the gate to
// claude remote-control on "code" and "back" (README.md:33; server.mjs:59,94).

import { PL } from "./_mount.mjs";

export default {
  id: "09",
  css: `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .plate-svg .K { color: var(--ink); }
#s09 .plate-svg .K text { fill: var(--ink2); }
#s09 .plate-svg .K-tk text { fill: var(--ink); }
#s09 .plate-svg .K-rf { color: var(--ink); }
#s09 .plate-svg .K-rf text { fill: var(--ink); }
#s09 .plate-svg .K-lg, #s09 .plate-svg .K-cd, #s09 .plate-svg .K-go, #s09 .plate-svg .K-fs, #s09 .plate-svg .K-ok { color: var(--link); }
#s09 .plate-svg .K-cd text, #s09 .plate-svg .K-fs text, #s09 .plate-svg .K-ok text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(5, "WHY NOT A TOKEN")}
<div class="pw" id="s09-pw">${ctx.plate("keys")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.7, lblSpan: 0.5, mainSpread: 0.12, detSpread: 0.14 });
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const key = (n, at, dur = 0.7) => {
      const g = svg.querySelector(".K-" + n);
      if (!g) return;
      const shapes = Array.from(g.querySelectorAll("path,line,circle,ellipse,rect"));
      if (shapes.length) k.draw(shapes, at, dur, 0.3, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, at + (shapes.length ? dur * 0.5 : 0));
    };
    key("tk", k.word(seg, "long-lived") - 0.2, 1.2);
    k.pulseMeter(k.word(seg, "token") - 0.1, 2.2);
    key("rf", k.word(seg, "refuses") - 0.1, 0.45);
    const full = k.word(seg, "full") - 0.35;
    key("lg", full, 0.45);
    key("si", full + 0.2, 0.6);
    key("fs", full + 0.5, 0.3);
    key("cd", k.word(seg, "takes") - 0.2, 0.55);
    key("go", k.word(seg, "code") - 0.15, 0.6);
    key("ok", k.word(seg, "back") - 0.05, 0.45);
  },
  sfx(ctx) {
    return [{ name: "lock", at: ctx.word("refuses") - 0.05, vol: 0.18 }, { name: "tick", at: ctx.word("back") + 0.1, vol: 0.14 }];
  },
};
