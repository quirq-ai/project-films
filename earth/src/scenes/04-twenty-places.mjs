// 04 · Twenty places. The places plate: the coast traced from the app's own fallback globe
// image, and the 20 curated destinations at their catalogue coordinates (FACTS.md, "The 20
// destinations"). The map engraves first; "20 CURATED PLACES" lands on "twenty", "6
// CONTINENTS" on "continents"; then each category marks its places and fills its list on its
// own word: cities (squares, in the accent), culture (diamonds), nature (circles).

const PL = { s: 1.05, x: 125, y: 40 };

export default {
  id: "04",
  css: `
#s04 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${1600 * PL.s}px; height: ${1000 * PL.s}px; }
#s04 .plate-svg .K { color: var(--ink); }
#s04 .plate-svg .K text { fill: var(--ink); }
#s04 .plate-svg .K-cities { color: var(--link); }
#s04 .plate-svg .K-cities text { fill: var(--link); }
#s04 .plate-svg .K-nature text, #s04 .plate-svg .K-culture text { fill: var(--ink2); }
#s04 .plate-svg .K-twenty text, #s04 .plate-svg .K-six text { fill: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(2, "THE TWENTY PLACES · BY CATEGORY")}
<div class="pw" id="s04-pw">${ctx.plate("places")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 1.6, mainSpread: 0.1, detSpread: 0.5 });
    tl.fromTo(el.querySelector("#s04-pw"), { scale: 1.015, transformOrigin: "40% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const show = (key, at) => {
      const g = svg.querySelector(".K-" + key);
      if (!g) return;
      const strokes = Array.from(g.querySelectorAll("path,circle,line,rect"));
      if (strokes.length) k.draw(strokes, at, 0.5, 0.25, "power2.out");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", stagger: 0.05 }, at + 0.1);
    };
    show("twenty", k.word(seg, "twenty") - 0.1);
    show("six", k.word(seg, "continents") - 0.2);
    show("cities", k.word(seg, "cities") - 0.25);
    show("culture", k.word(seg, "culture") - 0.25);
    show("nature", k.word(seg, "nature") - 0.25);
  },
};
