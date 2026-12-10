// 06 · Or a pointer (FIG. 3). The gates plate (library:373-426, README.md:14): the upstream
// commit passes two questions, an open license and the size cap; yes to both makes an exact
// copy. The "no" arrows draw on "license" and "megabytes"; the pointer, the accent, on
// "pointer"; its README's three lines on "address", "commit" and "tree". --mode lean waits on
// the plate as the other way out for a big project.

import { plateAt, plateCss } from "./_term.mjs";

const PL = plateAt(40);

export default {
  id: "06",
  css: `${plateCss("#s06", PL)}
#s06 .plate-svg .K-pointer { color: var(--link); }
#s06 .plate-svg .K-pointer text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(3, "COPY OR POINTER")}
<div class="pw" id="s06-pw">${ctx.plate("gates")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.5, mainSpread: 0.16, detSpread: 0.22, lblSpan: 1.2 });
    tl.fromTo(el.querySelector("#s06-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const key = (name, at, dur = 0.55) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line"));
      if (strokes.length) k.draw(strokes, at, dur, 0.2, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, at + 0.2);
    };
    key("no1", k.word(seg, "license") - 0.1);
    key("no2", k.word(seg, "megabytes") - 0.1);
    key("pointer", k.word(seg, "pointer") - 0.3, 0.8);
    key("addr", k.word(seg, "address") - 0.15, 0.4);
    key("commit", k.word(seg, "commit") - 0.15, 0.4);
    key("tree", k.word(seg, "tree") - 0.15, 0.4);
  },
};
