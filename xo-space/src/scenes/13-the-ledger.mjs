// 13 · The ledger (night). The five agents are named, their usage already flowing; on
// "adds" it reaches the usage service and its telemetry.db; on "usage" the ledger page draws with its rows; the
// columns are underlined (the accent) on their words: tokens, cost, model, tool. Then the
// note on where cost comes from.

import { PLATE_CSS } from "./_xo.mjs";

export default {
  id: "13",
  css: PLATE_CSS("#s13"),
  html(ctx) {
    return `${ctx.fig(8, "THE METER · ONE LEDGER FOR EVERY AGENT")}
<div class="cam" id="s13-cam"><div class="pw">${ctx.plate("ledger")}</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    if (!svg) return;
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const G = (key) => svg.querySelector("[data-key=\"" + key + "\"]");
    const shapes = (key) => (G(key) ? Array.from(G(key).querySelectorAll(SH)) : []);
    const texts = (key) => (G(key) ? Array.from(G(key).querySelectorAll("text")) : []);
    const W = (w, n) => k.word(seg, w, n);

    k.camera(el.querySelector("#s13-cam"), S, T, { from: { scale: 1.03, x: 0, y: 10 }, mid: { scale: 1, x: 0, y: 0 }, to: { scale: 1.012, x: 0, y: -4 }, settle: 1.4 });
    k.drawPlate(svg, S, T, {});

    // every agent, its usage already flowing
    k.rise(texts("names"), S + 0.12, { y: 8, dur: 0.45, stagger: 0.1 });
    k.draw(shapes("flows"), S + 0.35, 0.8, 0.45, "power2.inOut");

    // Space adds up
    const ad = W("adds");
    k.draw(shapes("flows-head"), ad - 0.2, 0.3, 0, "power2.out");
    k.draw(shapes("service"), ad - 0.05, 0.7, 0, "power2.inOut");
    k.draw(shapes("db"), ad + 0.25, 0.6, 0.25, "power1.out");
    k.rise(texts("service-lbl"), ad + 0.2, { y: 8, dur: 0.45, stagger: 0.2 });

    // every agent's usage, in one ledger
    const us = W("usage");
    k.draw(shapes("to-ledger"), us - 0.3, 0.4, 0, "power2.out");
    k.draw(shapes("page"), us - 0.1, 0.8, 0.15, "power2.inOut");
    k.draw(shapes("cols"), us + 0.25, 0.5, 0.2, "power1.out");
    k.rise(texts("heads"), us + 0.3, { y: 6, dur: 0.4, stagger: 0.08 });
    [0, 1, 2, 3].forEach((i) => k.draw(shapes(`rows${i}`), us + 0.4 + i * 0.08, 0.7, 0, "power1.out"));

    // tokens and cost, per model and per tool
    [["tokens", 2], ["cost", 3], ["model", 0], ["tool", 1]].forEach(([w, i]) => k.draw(shapes(`ul${i}`), W(w) - 0.1, 0.4, 0, "power3.out"));
    k.rise(texts("cost-note"), W("tool") + 0.5, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("cost"), vol: 0.12 }];
  },
};
