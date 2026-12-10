// 09 · On the server (night). The sources plate: GitHub's GraphQL and REST APIs, the server,
// the page. The server outline takes the accent on "server", the token on "token" (with the
// lock mark); then the requests draw on as they are named: repositories, weekly commits (with
// the search counts just after), events, and the titles. Counts are one refresh with the 65
// repos of 10 Dec 2026 (FACTS.md, "How it gathers").

import { PL } from "./_mount.mjs";

export default {
  id: "09",
  css: `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .plate-svg .K { color: var(--ink); }
#s09 .plate-svg .K text { fill: var(--ink2); }
#s09 .plate-svg .K-srv, #s09 .plate-svg .K-key { color: var(--link); }
#s09 .plate-svg .K-key text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(5, "ON THE SERVER · SRC/LIB/GITHUB.TS")}
<div class="pw" id="s09-pw">${ctx.plate("sources")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 1.0, mainSpread: 0.1, detSpread: 0.14 });
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      srv: k.word(seg, "server") - 0.1,
      key: k.word(seg, "token") - 0.1,
      a: k.word(seg, "repositories") - 0.1,
      b: k.word(seg, "weekly") - 0.1,
      c: k.word(seg, "commits") + 0.3,
      e: k.word(seg, "events") - 0.1,
      d: k.word(seg, "titles") - 0.1,
    };
    for (const key of ["srv", "key", "a", "b", "c", "e", "d"]) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,ellipse,line"));
      if (strokes.length) k.draw(strokes, at[key], 0.6, 0.15, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, at[key] + 0.2);
    }
  },
  sfx(ctx) {
    return [{ name: "lock", at: ctx.word("token") + 0.1, vol: 0.22 }];
  },
};
