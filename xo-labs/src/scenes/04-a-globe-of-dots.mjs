// 04 · A globe of dots. The globe plate (js/scene.js and js/icons.js): the sphere engraves on
// "sphere"; the icon's chevrons on "icon"; on "sampled" its 281 front dots land row by row
// while the HUD counts them, and the enlarged dot (radius R x 0.0155, six sides) on
// "hexagons", with the total, 562, once the back face is named; the rim and its formula on
// "rim"; the glow shell on "glow".

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "04",
  css: KEYED_CSS("s04") + `
#s04 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
`,
  html(ctx) {
    return `${ctx.fig(3, "A GLOBE OF DOTS · JS/SCENE.JS")}
<div class="pw" id="s04-pw">${ctx.plate("globe")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const SH = "path,line,circle,polyline,rect,ellipse";
    const g = (n) => svg.querySelector(".K-" + n);
    const shapes = (n) => Array.from(g(n).querySelectorAll(SH));
    const texts = (n) => Array.from(g(n).querySelectorAll("text"));
    const show = (els, t) => tl.fromTo(els, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", stagger: 0.08 }, t);
    k.drawPlate(svg, S, T, { acc: k.word(seg, "rim") - 0.1, lbl: 1.0, mainSpread: 0.12, detSpread: 0.15, accSpread: 0.5 });
    tl.fromTo(el.querySelector("#s04-pw"), { scale: 1.015, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);

    // the icon
    const ic = k.word(seg, "icon") - 0.12;
    k.draw(shapes("icon"), ic, 0.7, 0.25, "power2.inOut");
    show(texts("icon"), ic + 0.3);

    // the dots: 281 hexagons first, then the enlarged one (leader, ring, hexagon)
    const dots = shapes("dots");
    const hexes = dots.slice(0, dots.length - 3), inset = dots.slice(-3);
    const [total, r, sides] = texts("dots");
    const sm = k.word(seg, "sampled") - 0.1;
    k.draw(hexes, sm, 0.3, 1.5, "power1.out");
    k.counter(S + 0.3, "DOTS", 0, 0.01);
    k.counter(sm, "DOTS", 281, 1.6);
    const hx = k.word(seg, "hexagons") - 0.1;
    k.draw(inset, hx, 0.5, 0.3, "power2.out");
    show([r, sides], hx + 0.25);
    show([total], hx + 0.9);
    k.counter(hx + 0.9, "DOTS", 562, 0.8);

    // the rim (accent layer via drawPlate) and its formula
    const rim = k.word(seg, "rim") - 0.05;
    k.draw(shapes("rim"), rim, 0.5, 0.1, "power2.out");
    show(texts("rim"), rim + 0.2);

    // the glow shell
    const gl = k.word(seg, "glow") - 0.12;
    k.draw(shapes("glow"), gl, 0.6, 0.35, "power2.out");
    show(texts("glow"), gl + 0.25);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("sampled") - 0.1, vol: 0.12 }, { name: "tick", at: ctx.word("rim") - 0.05, vol: 0.14 }];
  },
};
