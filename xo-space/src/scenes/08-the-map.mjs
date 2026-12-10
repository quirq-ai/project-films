// 08 · The map. The workspace root draws and is named on "workspace"; its four folders
// branch off on "maps" and are named projects on "project"; each one's folder and files
// come in on "files" and "beneath"; the ties between files draw on "ties" (the accent) and
// are named on "change".

import { PLATE_CSS } from "./_xo.mjs";

export default {
  id: "08",
  css: PLATE_CSS("#s08"),
  html(ctx) {
    return `${ctx.fig(4, "THE MAP · ONE GRAPH OF THE WORKSPACE")}
<div class="cam" id="s08-cam"><div class="pw">${ctx.plate("graph")}</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    if (!svg) return;
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const G = (key) => svg.querySelector("[data-key=\"" + key + "\"]");
    const shapes = (key) => (G(key) ? Array.from(G(key).querySelectorAll(SH)) : []);
    const texts = (key) => (G(key) ? Array.from(G(key).querySelectorAll("text")) : []);
    const W = (w, n) => k.word(seg, w, n);

    k.camera(el.querySelector("#s08-cam"), S, T, { from: { scale: 1.03, x: 0, y: 10 }, mid: { scale: 1, x: 0, y: 0 }, to: { scale: 1.012, x: 0, y: -4 }, settle: 1.4 });
    k.drawPlate(svg, S, T, {});

    // your workspace
    const ws = W("workspace");
    k.draw(shapes("root"), S + 0.12, 0.8, 0, "power2.inOut");
    k.rise(texts("root-lbl"), ws - 0.15, { y: 8, dur: 0.45 });
    k.rise(texts("root-note"), ws + 0.25, { y: 6, dur: 0.45 });

    // Space maps it: the branches and folders draw on "maps"; every folder a project
    const mp = W("maps");
    k.draw(shapes("branches"), mp - 0.1, 0.7, 0.3, "power2.inOut");
    k.draw(shapes("projects"), mp + 0.3, 0.6, 0.45, "power2.out");
    const pr = W("project");
    k.rise(texts("proj-lbl"), pr - 0.1, { y: 8, dur: 0.45, stagger: 0.08 });
    k.rise(texts("proj-note"), pr + 0.3, { y: 6, dur: 0.45, stagger: 0.08 });

    // its files beneath it
    const fi = W("files");
    k.draw(shapes("stems"), fi - 0.35, 0.5, 0.3, "power1.out");
    k.draw(shapes("folders"), fi - 0.2, 0.5, 0.3, "power2.out");
    k.draw(shapes("files"), fi, 0.45, 0.9, "power2.out");
    k.rise(texts("files-lbl"), W("beneath") - 0.1, { y: 6, dur: 0.45, stagger: 0.15 });

    // and ties between files that change together
    const ti = W("ties");
    ["tie0", "tie1", "tie2"].forEach((key, i) => k.draw(shapes(key), ti - 0.1 + i * 0.22, 0.6, 0.1, "power2.out"));
    k.rise(texts("tie-lbl"), W("change") - 0.2, { y: 8, dur: 0.5, stagger: 0.15 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("ties"), vol: 0.14 }];
  },
};
