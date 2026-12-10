// 05 · The watcher. The agents' session files come in first; the dial draws on "watcher",
// the reads converge on "reads", and from "second" its hand steps once a second to the end.
// On "keeping" the redactor draws and the three kept things are ticked on their words; on
// "Never" the conversation is routed off, and struck through on "conversation".

import { PLATE_CSS } from "./_xo.mjs";

export default {
  id: "05",
  css: PLATE_CSS("#s05"),
  html(ctx) {
    return `${ctx.fig(2, "THE WATCHER · WHAT IT KEEPS")}
<div class="cam" id="s05-cam"><div class="pw">${ctx.plate("watcher")}</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    if (!svg) return;
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const G = (key) => svg.querySelector("[data-key=\"" + key + "\"]");
    const shapes = (key) => (G(key) ? Array.from(G(key).querySelectorAll(SH)) : []);
    const texts = (key) => (G(key) ? Array.from(G(key).querySelectorAll("text")) : []);
    const W = (w, n) => k.word(seg, w, n);

    k.camera(el.querySelector("#s05-cam"), S, T, { from: { scale: 1.03, x: 0, y: 10 }, mid: { scale: 1, x: 0, y: 0 }, to: { scale: 1.012, x: 0, y: -4 }, settle: 1.4 });
    k.drawPlate(svg, S, T, {});

    // each agent's session files
    k.draw(shapes("files"), S + 0.08, 0.6, 0.6, "power2.inOut");
    k.rise(texts("names"), S + 0.15, { y: 8, dur: 0.45, stagger: 0.1 });
    k.rise(texts("homes"), S + 0.35, { y: 6, dur: 0.45, stagger: 0.1 });

    // a watcher
    const wa = W("watcher");
    k.draw(shapes("dial"), wa - 0.05, 0.7, 0, "power2.inOut");
    k.draw(shapes("dial-det"), wa + 0.2, 0.6, 0.2, "power1.out");
    k.draw(shapes("hand"), wa + 0.45, 0.3, 0, "power2.out");
    k.rise(texts("dial-lbl"), wa + 0.05, { y: 8, dur: 0.45 });

    // reads each agent's session files
    const rd = W("reads");
    k.draw(shapes("reads"), rd - 0.05, 0.7, 0.4, "power2.inOut");
    k.draw(shapes("reads-head"), rd + 0.55, 0.3, 0, "power2.out");
    k.draw(shapes("files-det"), W("files") - 0.2, 0.5, 0.4, "power1.out");

    // every second: from here the hand steps once a second, still for the last beat
    const sc = W("second");
    k.rise(texts("tick-lbl"), sc - 0.1, { y: 8, dur: 0.45, stagger: 0.2 });
    const hand = shapes("hand")[0];
    const n = Math.max(1, Math.floor(S + T - 0.5 - sc));
    if (hand) tl.fromTo(hand, { rotation: 0, svgOrigin: "700 330" }, { rotation: 6 * n, svgOrigin: "700 330", duration: n, ease: `steps(${n})` }, sc);

    // keeping: through the redactor, three things kept
    const kp = W("keeping");
    k.draw(shapes("grate"), kp - 0.35, 0.6, 0.15, "power2.inOut");
    k.draw(shapes("grate-det"), kp - 0.05, 0.5, 0, "power1.out");
    k.rise(texts("grate-lbl"), kp, { y: 6, dur: 0.4 });
    k.draw(shapes("kept-arrows"), kp + 0.15, 0.6, 0.3, "power2.out");
    k.rise(texts("kept-head"), kp + 0.05, { y: 6, dur: 0.4 });
    k.draw(shapes("kept-rule"), kp + 0.15, 0.6, 0, "power2.out");
    [["tokens", 0], ["tool", 1], ["touched", 2]].forEach(([w, i]) => {
      const t = W(w) - 0.12;
      k.draw(shapes(`check${i}`), t, 0.35, 0, "power2.out");
      k.rise(texts(`kept${i}`), t + 0.05, { y: 8, dur: 0.45, stagger: 0.12 });
    });

    // never the conversation
    const nv = W("never");
    k.rise(texts("never-head"), nv - 0.15, { y: 6, dur: 0.4 });
    k.draw(shapes("never-rule"), nv - 0.1, 0.5, 0, "power2.out");
    k.draw(shapes("never-path"), nv - 0.2, 0.5, 0, "power2.out");
    k.draw(shapes("never-x"), nv + 0.25, 0.3, 0, "power2.out");
    k.rise(texts("never"), nv + 0.1, { y: 8, dur: 0.45, stagger: 0.12 });
    k.draw(shapes("strike"), W("conversation") + 0.1, 0.5, 0, "power3.inOut");
  },
  sfx(ctx) {
    const sc = ctx.word("second");
    return [
      { name: "tick", at: sc + 1, vol: 0.1 },
      { name: "tick", at: sc + 2, vol: 0.08 },
      { name: "tick", at: sc + 3, vol: 0.06 },
      { name: "pencil", at: ctx.word("conversation") + 0.1, vol: 0.12 },
    ];
  },
};
