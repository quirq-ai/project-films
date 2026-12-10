// 01 · One repository (the hook). The shelf plate: the bookcase is the repository and draws
// from the first frame; the books are branches with the README's and the tests' example names
// (labelled EXAMPLE NAMES on the plate: the library holds no project yet, see 11). The accent
// book, google-research/timesfm, lands on "branch"; its note ("ONE BRANCH, per GitHub
// project, named owner/repo") on "every GitHub project". main (the card catalog) and attic
// (the box on top) are drawn here and named in 02.

import { plateAt, plateCss } from "./_term.mjs";

const PL = plateAt(114);

export default {
  id: "01",
  css: plateCss("#s01", PL),
  html(ctx) {
    return `<div class="pw" id="s01-pw">${ctx.plate("shelf")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const br = k.word(seg, "branch");
    k.drawPlate(svg, S, T, { acc: br - 0.1, lbl: 1.0, mainSpread: 0.3, detSpread: 0.32, lblSpan: 1.4 });
    k.camera(el.querySelector("#s01-pw"), S, T, { from: { scale: 1.05, x: 0, y: 12 }, mid: { scale: 1, x: 0, y: 0 }, to: { scale: 1.03, x: -10, y: -6 }, settle: 1.6 });
    const one = svg.querySelector(".K-one");
    tl.fromTo(Array.from(one.querySelectorAll("text")), { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.45, ease: "power2.out", stagger: 0.12 }, k.word(seg, "every") - 0.05);
  },
};
