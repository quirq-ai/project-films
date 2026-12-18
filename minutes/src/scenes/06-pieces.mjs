// 06 · A piece every second (plate: pieces). The six empty slots are there from the start;
// the page draws first; from "second" one piece fills a slot each second, in real time (the
// call's 0:01 to 0:06); the request draws on "hands", the program on "program", the disk on
// "writes". SECONDS SAVED counts on with the fourth, fifth and sixth piece.

import { PL } from "./_mount.mjs";

export default {
  id: "06",
  css: `
#s06 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s06 .plate-svg .K { color: var(--ink2); }
#s06 .plate-svg .K text { fill: var(--ink); }
#s06 .plate-svg .K-p1, #s06 .plate-svg .K-p2, #s06 .plate-svg .K-p3, #s06 .plate-svg .K-p4, #s06 .plate-svg .K-p5, #s06 .plate-svg .K-p6 { color: var(--link); }
#s06 .plate-svg .K-disk { color: var(--link); }
#s06 .plate-svg .K-disk text { fill: var(--link); }
#s06 .plate-svg .K-measured text { fill: var(--ink2); }
`,
  html(ctx) {
    return `${ctx.fig(3, "A PIECE EVERY SECOND · FROM RECORDER.JS AND STORE.PY")}
<div class="pw" id="s06-pw">${ctx.plate("pieces")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.4, mainSpread: 0.06, detSpread: 0.1 });
    tl.fromTo(el.querySelector("#s06-pw"), { scale: 1.03, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "power1.out" }, S);
    const show = (g0, t, dur = 0.7, spread = 0.45) => {
      const g = svg.querySelector(".K-" + g0);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,rect,circle,ellipse")), t, dur, spread, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.08 }, t + 0.15);
    };
    show("page", k.word(seg, "Every") - 0.25);
    const first = k.word(seg, "second") - 0.05;
    for (let i = 0; i < 6; i++) show("p" + (i + 1), first + i, 0.45, 0.2);
    for (let i = 3; i < 6; i++) k.counter(first + i + 0.2, "SECONDS SAVED", i + 1, 0.3);
    show("measured", first + 1.4, 0.4, 0);
    show("put", k.word(seg, "hands") - 0.25);
    show("prog", k.word(seg, "program") - 0.3);
    show("disk", k.word(seg, "writes") - 0.35, 0.8, 0.5);
  },
  sfx(ctx) {
    const first = ctx.word("second") - 0.05;
    const out = [];
    for (let i = 0; i < 6; i++) out.push({ name: "tick", at: first + i + 0.1, vol: 0.14 });
    out.push({ name: "seal", at: ctx.word("disk") - 0.1, vol: 0.14 });
    return out;
  },
};
