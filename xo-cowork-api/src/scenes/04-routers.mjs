// 04 · The routers. The server box draws under "By default" and is named on "listens"; the
// port, 5002 by default, lands on "five"; on "router" the bus draws and the ten routers come up
// one by one through "every job", each with its prefix and what it owns. The last row, in the
// accent, is the active agent's own routes (Claude Code's remote control), mounted only while
// that agent is active. Sources: routers/cowork_agent/__init__.py:50-75, server.py:957-970.

import { PLATE_CSS } from "./_cw.mjs";

export default {
  id: "04",
  css: PLATE_CSS("#s04"),
  html(ctx) {
    return `${ctx.fig(1, "ONE PROCESS, A ROUTER FOR EVERY JOB · TEN SHOWN")}
<div class="cam" id="s04-cam"><div class="pw">${ctx.plate("routers")}</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    if (!svg) return;
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const G = (key) => svg.querySelector('[data-key="' + key + '"]');
    const shapes = (key) => (G(key) ? Array.from(G(key).querySelectorAll(SH)) : []);
    const texts = (key) => (G(key) ? Array.from(G(key).querySelectorAll("text")) : []);
    const W = (w, n) => k.word(seg, w, n);

    k.camera(el.querySelector("#s04-cam"), S, T, { from: { scale: 1.03, x: 0, y: 10 }, mid: { scale: 1, x: 0, y: 0 }, to: { scale: 1.012, x: 0, y: -4 }, settle: 1.4 });
    const r = W("router");
    k.drawPlate(svg, S, T, { lbl: r - S - 0.3, lblSpan: 0.3, mainSpread: 0.08, detSpread: 0.1 });

    // the server: drawn under "By default", named on "listens"
    k.draw(shapes("server"), S + 0.2, 1.0, 0.25, "power2.inOut");
    const ls = W("listens");
    k.draw(shapes("server-det"), ls, 0.6, 0.3, "power1.out");
    k.rise(texts("server-lbl"), ls - 0.15, { y: 10, dur: 0.5, stagger: 0.14 });

    // on port five thousand and two
    const port = texts("port");
    tl.fromTo(port, { opacity: 0, y: 14, scale: 1.08, transformOrigin: "50% 50%" }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "power3.out" }, W("five") - 0.12);
    k.rise(texts("port-lbl"), W("two") - 0.05, { y: 8, dur: 0.5, stagger: 0.18 });

    // with a router for every job
    k.draw(shapes("bus"), r - 0.35, 0.6, 0.25, "power2.inOut");
    const end = W("job") + 0.7;
    const step = (end - r) / 10;
    for (let i = 0; i < 10; i++) {
      const t = r - 0.05 + i * step;
      k.draw(shapes("pr" + i), t - 0.05, 0.25, 0, "power1.out");
      k.draw(shapes("row" + i), t, 0.45, 0, "power2.out");
      k.rise(texts("rn" + i), t + 0.08, { y: 6, dur: 0.4 });
      k.rise(texts("rp" + i), t + 0.14, { y: 6, dur: 0.45, stagger: 0.06 });
    }
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.2, vol: 0.1 },
      { name: "tick", at: ctx.word("five") - 0.1, vol: 0.14 },
      { name: "keys", at: ctx.word("router") - 0.05, vol: 0.08 },
    ];
  },
};
