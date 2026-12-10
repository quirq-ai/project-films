// 04 · The broker. The clients are drawn first; the one local server draws under
// "Underneath" and is named on "server", with its address and routes; the agents you already have come up on "agent"; the bus and an
// adapter for each on "adapter"; the call and its stream on "call" and "works"; on "any" the
// call fans out (the accent) to every adapter.

import { PLATE_CSS } from "./_xo.mjs";

export default {
  id: "04",
  css: PLATE_CSS("#s04"),
  html(ctx) {
    return `${ctx.fig(1, "THE BROKER · ONE LOCAL SERVER")}
<div class="cam" id="s04-cam"><div class="pw">${ctx.plate("broker")}</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    if (!svg) return;
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const G = (key) => svg.querySelector("[data-key=\"" + key + "\"]");
    const shapes = (key) => (G(key) ? Array.from(G(key).querySelectorAll(SH)) : []);
    const texts = (key) => (G(key) ? Array.from(G(key).querySelectorAll("text")) : []);
    const W = (w, n) => k.word(seg, w, n);

    k.camera(el.querySelector("#s04-cam"), S, T, { from: { scale: 1.03, x: 0, y: 10 }, mid: { scale: 1, x: 0, y: 0 }, to: { scale: 1.012, x: 0, y: -4 }, settle: 1.4 });
    k.drawPlate(svg, S, T, { lbl: 0.45, lblSpan: 0.6, mainSpread: 0.08, detSpread: 0.1 });

    // underneath sits one local server: the box draws under "Underneath", named on "server"
    const sv = W("server");
    k.draw(shapes("server"), W("underneath") + 0.05, 1.0, 0.25, "power2.inOut");
    k.draw(shapes("server-det"), sv + 0.05, 0.6, 0.3, "power1.out");
    k.rise(texts("server-lbl"), sv - 0.1, { y: 10, dur: 0.5, stagger: 0.14 });
    k.rise(texts("routes"), sv + 0.3, { y: 8, dur: 0.45, stagger: 0.1 });
    k.rise(texts("server-note"), sv + 0.8, { y: 8, dur: 0.5 });

    // each agent, the ones you already have
    const ag = W("agent");
    const heads = texts("heads");
    k.rise(texts("agents"), ag - 0.15, { y: 8, dur: 0.45, stagger: 0.08 });
    k.rise(texts("homes"), ag + 0.1, { y: 6, dur: 0.45, stagger: 0.08 });
    k.rise(heads[1], ag + 0.35, { y: 8, dur: 0.5 });

    // through its own adapter
    const ad = W("adapter");
    k.draw(shapes("bus"), ad - 0.45, 0.6, 0.2, "power2.inOut");
    k.draw(shapes("prongs"), ad - 0.2, 0.4, 0.3, "power1.out");
    k.draw(shapes("adapters"), ad - 0.15, 0.6, 0.4, "expo.out");
    k.rise(texts("adapter-lbl"), ad + 0.1, { y: 0, dur: 0.4, stagger: 0.06 });
    k.draw(shapes("links"), ad + 0.2, 0.4, 0.3, "power2.out");
    k.rise(heads[0], ad + 0.3, { y: 8, dur: 0.5 });

    // so one call works with any of them
    const c = W("call");
    k.draw(shapes("call"), c - 0.15, 0.5, 0, "power2.out");
    k.rise(texts("call-lbl"), c - 0.05, { y: 6, dur: 0.4 });
    const wk = W("works");
    k.draw(shapes("stream"), wk - 0.05, 0.5, 0, "power2.out");
    k.rise(texts("stream-lbl"), wk + 0.05, { y: 6, dur: 0.4 });
    k.draw(shapes("fan"), W("any") - 0.1, 0.7, 0.35, "expo.out");
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("adapter"), vol: 0.16 },
      { name: "tick", at: ctx.word("call"), vol: 0.14 },
    ];
  },
};
