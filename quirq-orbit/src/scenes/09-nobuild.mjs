// 09 · No build step (night). The nobuild plate (assets/plates/src/nobuild.mjs): the files
// as written and what each globe opens (route(), js/main.js:88-109) fade in as labels; on
// "build" the dashed build box appears and on "step" the accent strikes it out (README.md:3,
// Dockerfile:1); on "browser" Caddy hands the files to the browser; on "tick" the loop draws
// round tick(), on "frame" its requestAnimationFrame, on "turns" the ring and its sums
// (js/scene.js:291, :364, :423, :427). The HUD reads BUILD STEPS 0, then FILES 164: the
// files the image serves, each fetched live on 10 Dec 2026 and identical to the clone.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "09",
  css: KEYED_CSS("s09") + `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "NO BUILD STEP · INDEX.HTML, DOCKERFILE, JS/SCENE.JS")}
<div class="pw" id="s09-pw">${ctx.plate("nobuild")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.02, transformOrigin: "50% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: W("step") - 0.1, accSpread: 0.4, lbl: 1.6, lblSpan: 1.6, mainSpread: 0.16, detSpread: 0.2 });
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      const strokes = Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse"));
      if (strokes.length) k.draw(strokes, t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, t + 0.25);
    };
    key("build", W("build") - 0.25, 0.5, 0.3);
    key("serve", W("browser") - 0.2, 0.5, 0.3);
    key("loop", W("tick") - 0.2, 0.6, 0.2);
    key("frm", W("frame") - 0.15, 0.4);
    key("ring", W("turns") - 0.2, 0.6, 0.5);
    k.counter(S + 0.05, "BUILD STEPS", 0, 0.01);
    k.counter(W("files") - 0.1, "FILES", 164, 1.0);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("tick"), vol: 0.2 }];
  },
};
