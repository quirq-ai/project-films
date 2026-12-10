// 09 · The path. The path plate: Bob's machine and Alice's engrave first; then the request's
// way draws on as it is named: bob's local port (and his connects) on "port", the manifest
// lookup on :7000 on "leads", the WireGuard tube on "tunnel", the direct path (the accent) on
// "directly", the relay for when there is none on "can", alice's node, the WhoIs check and her
// shares on "machine", and her dev server, with the page bob's curl printed, on "server".

import { PL } from "./_mount.mjs";

export default {
  id: "09",
  css: `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .plate-svg .K { color: var(--ink); }
#s09 .plate-svg .K text { fill: var(--ink2); }
#s09 .plate-svg .K-direct { color: var(--link); }
#s09 .plate-svg .K-direct text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(4, "THE PATH · curl localhost:8080 · LOCAL RUN")}
<div class="pw" id="s09-pw">${ctx.plate("path")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.6, mainSpread: 0.1, detSpread: 0.12 });
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const G = (key) => svg.querySelector(".K-" + key);
    const show = (key, at, dur = 0.6, spread = 0.15) => {
      const g = G(key);
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line"));
      if (strokes.length) k.draw(strokes, at, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, at + 0.2);
    };
    show("port", k.word(seg, "local") - 0.2, 0.6, 0.15);
    show("leads", k.word(seg, "leads") - 0.1, 0.6, 0.1);
    show("tunnel", k.word(seg, "tunnel") - 0.2, 0.6, 0.1);
    show("direct", k.word(seg, "directly") - 0.1, 0.6, 0);
    show("relay", k.word(seg, "can") - 0.35, 0.7, 0.15);
    show("machine", k.word(seg, "machine") - 0.3, 0.5, 0.1);
    show("server", k.word(seg, "server") - 0.35, 0.5, 0.1);
  },
  sfx(ctx) {
    return [{ name: "whoosh", at: ctx.word("directly") - 0.1, vol: 0.16 }];
  },
};
