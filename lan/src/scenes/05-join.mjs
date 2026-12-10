// 05 · Join. The join plate (server/main.go:136-166, 209-242): Bob, lan-server with its
// state.json, Headscale. The heads engrave first; the request draws on "joins" (the HUD turns
// to MEMBERS 2), the hash on "hash", the invite marked used on "used", the Headscale user and
// the policy on "Headscale", the five minute key (the accent) on "mint", and the answer, saved
// as net.json, after "key". Values from the LOCAL RUN.

import { PL } from "./_mount.mjs";

export default {
  id: "05",
  css: `
#s05 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s05 .plate-svg .K { color: var(--ink); }
#s05 .plate-svg .K text { fill: var(--ink2); }
#s05 .plate-svg .K-key { color: var(--link); }
#s05 .plate-svg .K-key text { fill: var(--link); }
#s05 .plate-svg .K-used text:last-of-type { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(1, "JOINING · lan join · LOCAL RUN")}
<div class="pw" id="s05-pw">${ctx.plate("join")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.8, mainSpread: 0.1, detSpread: 0.12 });
    tl.fromTo(el.querySelector("#s05-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const G = (n) => svg.querySelector(".K-" + n);
    const step = (n, at, dur = 0.6, spread = 0.15) => {
      const g = G(n);
      if (!g) return;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line"));
      if (strokes.length) k.draw(strokes, at, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, at + 0.2);
    };
    step("joins", k.word(seg, "joins") - 0.15);
    k.counter(k.word(seg, "joins"), "MEMBERS", 2, 0.6);
    step("hash", k.word(seg, "hash") - 0.45, 0.7, 0.2);
    step("used", k.word(seg, "used") - 0.1, 0.4, 0.1);
    step("headscale", k.word(seg, "Headscale") - 0.15, 0.7, 0.25);
    step("key", k.word(seg, "mint") - 0.1, 0.6, 0.2);
    step("answer", k.word(seg, "key") + 0.15, 0.5, 0.15);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("joins"), vol: 0.18 },
      { name: "seal", at: ctx.word("mint") - 0.05, vol: 0.24 },
    ];
  },
};
