// 01 · One sentence. The hook: the README's own example request, "deploy this to XO"
// (README.md:3-4), types on at once; under it the route plate draws its six stations one by
// one, each on its word (the README's sentence, README.md:4-5): a Dockerfile on "sentence", the
// app on "Claude", the build on "takes", the push on "project", the release on "way", the URL
// (the accent) on "URL". The HUD counts STEPS 1 to 6 with them.

import { PL } from "./_mount.mjs";

export default {
  id: "01",
  css: `
#s01 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s01 .plate-svg .K { color: var(--ink); }
#s01 .plate-svg .K text { fill: var(--ink2); }
#s01 .plate-svg .K-6 { color: var(--link); }
#s01 .plate-svg .K-6 text { fill: var(--link); }
#s01 .ask { position: absolute; left: 0; right: 0; top: 262px; text-align: center; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 6px; color: var(--muted); }
#s01 .q { position: absolute; left: 0; right: 0; top: 304px; height: 130px; text-align: center; font: var(--display-w) 118px/1 var(--display); color: var(--ink); white-space: nowrap; }
`,
  html(ctx) {
    return `<div class="pw" id="s01-pw">${ctx.plate("route")}</div>
<div class="ask" id="s01-ask">ASK CLAUDE</div>
<div class="q" id="s01-q" data-text="“deploy this to XO”">“deploy this to XO”</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.5 });
    tl.fromTo($("#s01-ask"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, S + 0.02);
    k.typeOn($("#s01-q"), S + 0.08, 0.8);
    tl.fromTo($("#s01-pw"), { scale: 1.02, transformOrigin: "50% 62%" }, { scale: 1, duration: T, ease: "none" }, S);
    const words = ["sentence", "Claude", "takes", "project", "way", "URL"];
    words.forEach((w, i) => {
      const n = i + 1;
      const at = k.word(seg, w) - 0.12;
      const g = svg.querySelector(".K-" + n);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,circle,rect,line,ellipse")), at, 0.45, 0.06, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.06 }, at + 0.14);
      k.counter(at + 0.1, "STEPS", n, 0.3);
    });
  },
  sfx(ctx) {
    const marks = [{ name: "keys", at: ctx.seg.start + 0.08, vol: 0.3 }];
    for (const w of ["sentence", "Claude", "takes", "project", "way"]) marks.push({ name: "tick", at: ctx.word(w) - 0.02, vol: 0.12 });
    marks.push({ name: "bell", at: ctx.word("URL") - 0.02, vol: 0.16 });
    return marks;
  },
};
