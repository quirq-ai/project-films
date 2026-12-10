// 05 · Seven days (paper). The days plate: the eighteen days of the war on a ruler with the
// seven played ones ringed, each chapter's title, its two waves as ticks of ten soldiers, and
// (keyed, on "turn") each day's own turn in the game's words with its commander
// (scripts/story.gd:18 to :158). The ruler and titles draw from the start, the waves as
// "waves" is said.

const PLW = { s: 0.84, x: 271, y: 133 };

export default {
  id: "05",
  css: `
#s05 .pw { position: absolute; left: ${PLW.x}px; top: ${PLW.y}px; width: ${1600 * PLW.s}px; height: ${1000 * PLW.s}px; }
#s05 .plate-svg .K-turns { color: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE CAMPAIGN · STORY.GD")}
<div class="pw" id="s05-pw">${ctx.plate("days")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w, n = 0) => k.word(seg, w, n);
    tl.fromTo(el.querySelector("#s05-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    // con and main (ruler, day rings, links) from the start; det (the wave ticks) on "waves"
    const L = (c) => Array.from(svg.querySelectorAll(["path", "line", "circle", "rect"].map((t) => "." + c + " " + t).join(", ")));
    k.draw(L("L-con"), S + 0.05, 0.8, 0.6, "power1.inOut");
    k.draw(L("L-main"), S + 0.2, 0.7, 1.2, "power2.inOut");
    k.draw(L("L-det"), W("waves") - 0.5, 0.25, 1.1, "power1.out");
    const labels = Array.from(svg.querySelectorAll(".L-lbl text"));
    tl.fromTo(labels, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: Math.min(0.05, 1.6 / labels.length) }, S + 0.5);
    const g = svg.querySelector(".K-turns");
    k.draw(Array.from(g.querySelectorAll("path,line,circle")), W("turn") - 0.35, 0.6, 0.9, "power2.inOut");
    tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, W("turn") - 0.15);
  },
};
