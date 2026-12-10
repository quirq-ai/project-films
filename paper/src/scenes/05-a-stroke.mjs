// 05 · A stroke. The plate "stroke" (assets/plates/src/stroke.mjs): the plane's first stroke
// as the session's backup holds it, 26 points of x and y; the points pop along the line on
// "points". Below, on "eraser", the eraser's own record and its band over the I; on "cut" the
// band fills in the accent and the I underneath goes faint, as destination-out cuts the ink
// (app.js:213-215).

import { PL, plateCss } from "./_kit.mjs";

export default {
  id: "05",
  css: plateCss("05") + `
#s05 .plate-svg .K-cut { color: var(--link); }
#s05 .plate-svg .K-cut text { fill: var(--link); }
#s05 .plate-svg .K-pts { color: var(--ink2); }
`,
  html(ctx) {
    return `${ctx.fig(2, "A STROKE, AS STORED")}
<div class="pw" id="s05-pw">${ctx.plate("stroke")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const g = (n) => svg.querySelector(".K-" + n);
    const shapes = (n) => Array.from(g(n).querySelectorAll("path,circle,rect,polyline,line,ellipse"));
    const texts = (n) => Array.from(g(n).querySelectorAll("text"));
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.7, lblSpan: 1.2, mainSpread: 0.1, detSpread: 0.16 });
    tl.fromTo(el.querySelector("#s05-pw"), { scale: 1.015, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    // the I is on the page from the start
    k.draw(shapes("i"), S + 0.5, 0.6, 0, "power2.inOut");
    // every point of the first stroke, along its length
    k.draw(shapes("pts"), k.word(seg, "points") - 0.25, 0.18, 0.75, "power1.out");
    // the eraser: a stroke of its own
    const er = k.word(seg, "eraser");
    k.draw(shapes("er"), er - 0.1, 0.6, 0.15, "power2.inOut");
    tl.fromTo(texts("er"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.12 }, er + 0.1);
    // the cut
    const cut = k.word(seg, "cut");
    k.draw(shapes("cut"), cut - 0.2, 0.5, 0, "power2.out");
    tl.fromTo(texts("cut"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none", stagger: 0.12 }, k.word(seg, "drawn") - 0.05);
    tl.fromTo(g("i"), { opacity: 1 }, { opacity: 0.18, duration: 0.5, ease: "power1.inOut", immediateRender: false }, cut - 0.05);
  },
};
