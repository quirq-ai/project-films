// 09 · The addresses (night). The routes plate (assets/plates/src/routes.mjs): five public
// addresses each film has, as the site serves them (FACTS.md). The addresses draw with the
// plate; each row's sketch lands on its word: the watch page on "page" and the card a shared
// link makes on "card" (Open Graph), the player alone on "player", the files on "files" and
// the byte range answered 206 Partial Content on "range", the catalog on "JSON", oEmbed on
// "oEmbed". The HUD holds the films that have them all: 41.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "09",
  css: KEYED_CSS("s09") + `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE ADDRESSES · EVERY FILM HAS THESE")}
<div class="pw" id="s09-pw">${ctx.plate("routes")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.02, transformOrigin: "50% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.5, lblSpan: 1.4, mainSpread: 0.1, detSpread: 0.12 });
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      const strokes = Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse"));
      if (strokes.length) k.draw(strokes, t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, t + 0.25);
    };
    key("watch", W("page") - 0.25, 0.5, 0.25);
    key("card", W("card") - 0.25, 0.5, 0.2);
    key("embed", W("player") - 0.25, 0.5, 0.2);
    key("media", W("files") - 0.25, 0.5, 0.3);
    key("range", W("range") - 0.3, 0.5, 0.1);
    key("json", W("JSON") - 0.25, 0.4, 0.1);
    key("oembed", W("oEmbed") - 0.3, 0.5, 0.25);
  },
};
