// 10 · Four steps (night). The deploy plate (assets/plates/src/steps.mjs, from src/pipeline.js
// and src/docker.js): the checks gate and the four stations with their commands and what
// stops each one engrave first; then the password's path lands on the words: piped over
// stdin into docker login on "piped" (with "never on a command line" on "docker"), the two
// throwaway config folders on "throwaway", the push's own route on "folder", their deletion
// on "deleted", and, as the line ends, your own docker login untouched and the scrubbed
// output.

import { PL } from "./_mount.mjs";

export default {
  id: "10",
  css: `
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s10 .plate-svg .K { color: var(--ink); }
#s10 .plate-svg .K text { fill: var(--ink2); }
#s10 .plate-svg .K-stdin, #s10 .plate-svg .K-write, #s10 .plate-svg .K-never { color: var(--link); }
#s10 .plate-svg .K-stdin text, #s10 .plate-svg .K-write text, #s10 .plate-svg .K-never text { fill: var(--link); }
#s10 .plate-svg .K-del text { fill: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(6, "FOUR STEPS · src/pipeline.js")}
<div class="pw" id="s10-pw">${ctx.plate("steps")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.8, lblSpan: 1.2, mainSpread: 0.1, detSpread: 0.12 });
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const after = k.word(seg, "after");
    const at = {
      stdin: k.word(seg, "piped") - 0.1,
      never: k.word(seg, "docker") - 0.05,
      tmp: k.word(seg, "throwaway") - 0.1,
      write: k.word(seg, "folder") - 0.1,
      del: k.word(seg, "deleted") - 0.1,
      own: k.word(seg, "right") - 0.05,
      scrub: after + 0.35,
    };
    for (const [key, t] of Object.entries(at)) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line,ellipse,polyline,polygon"));
      if (strokes.length) k.draw(strokes, t, 0.6, 0.12, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, t + 0.2);
    }
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("piped") - 0.05, vol: 0.16 },
      { name: "pencil", at: ctx.word("deleted") - 0.1, vol: 0.18 },
    ];
  },
};
