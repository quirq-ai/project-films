// 01 · Five histories. The hook: five coding agents named one by one, each cabinet drawing
// on its name while the HUD counts AGENTS 1 to 5. On the first "own" each is walled off by
// itself (the accent); then the drawers are named on their words: sessions, todos, bill.

import { PLATE_CSS } from "./_xo.mjs";

export default {
  id: "01",
  css: PLATE_CSS("#s01"),
  html(ctx) {
    return `<div class="cam" id="s01-cam"><div class="pw">${ctx.plate("stores")}</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    if (!svg) return;
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const G = (key) => svg.querySelector("[data-key=\"" + key + "\"]");
    const shapes = (key) => (G(key) ? Array.from(G(key).querySelectorAll(SH)) : []);
    const texts = (key) => (G(key) ? Array.from(G(key).querySelectorAll("text")) : []);
    const W = (w, n) => k.word(seg, w, n);

    tl.fromTo(el.querySelector("#s01-cam"), { scale: 1.045 }, { scale: 1, duration: T, ease: "power2.out" }, S);
    k.drawPlate(svg, S, T, { lbl: 0.3 });

    ["claude", "codex", "openclaw", "hermes", "antigravity"].forEach((w, i) => {
      const t = W(w);
      k.draw(shapes(`cab${i}`), t - 0.22, 0.6, 0.18, "power2.inOut");
      k.draw(shapes(`dr${i}`), t - 0.05, 0.5, 0.22, "power2.out");
      k.draw(shapes(`det${i}`), t + 0.15, 0.5, 0.2, "power1.out");
      k.rise(texts(`nm${i}`), t - 0.06, { y: 10, dur: 0.45 });
      k.rise(texts(`pt${i}`), t + 0.3, { y: 6, dur: 0.5 });
      k.counter(t, "AGENTS", i + 1, 0.35);
    });

    // each one walled off by itself
    const walls = [0, 1, 2, 3, 4].flatMap((i) => shapes(`wall${i}`));
    k.draw(walls, W("own", 0) - 0.15, 0.8, 0.45, "power2.inOut");

    // and its drawers, named on their words
    [["sessions", 0], ["todos", 1], ["bill", 2]].forEach(([w, j]) => k.rise(texts(`dl${j}`), W(w) - 0.08, { y: 8, dur: 0.45, stagger: 0.05 }));
  },
  sfx(ctx) {
    return ["claude", "codex", "openclaw", "hermes", "antigravity"].map((w) => ({ name: "tick", at: ctx.word(w), vol: 0.16 }));
  },
};
