// 04 · The browser. The login plate (weblogin.py, server.py:1305-1376): the four lifelines engrave
// first, then steps 1 to 4 draw on as the narrator names them: the question to the server on
// "asks", the sign-in opened on "opens", you at Clerk on "browser", the code back to
// 127.0.0.1 on "waits". Steps 5 to 8 belong to 05 and stay hidden here. The HUD turns to WAIT ·
// SECONDS 300 (weblogin.py:27) on "waits".

import { PL } from "./_mount.mjs";

export default {
  id: "04",
  css: `
#s04 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s04 .plate-svg .K { color: var(--ink); }
#s04 .plate-svg .K text { fill: var(--ink2); }
#s04 .plate-svg .K-5, #s04 .plate-svg .K-6, #s04 .plate-svg .K-7, #s04 .plate-svg .K-8 { visibility: hidden; }
`,
  html(ctx) {
    return `${ctx.fig(1, "SIGNING IN · xo login")}
<div class="pw" id="s04-pw">${ctx.plate("login")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.9, mainSpread: 0.1, detSpread: 0.12 });
    tl.fromTo(el.querySelector("#s04-pw"), { scale: 1.025, transformOrigin: "50% 30%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "asks") - 0.1,
      2: k.word(seg, "opens") - 0.1,
      3: k.word(seg, "browser") - 0.2,
      4: k.word(seg, "waits") - 0.15,
    };
    for (const n of [1, 2, 3, 4]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect"));
      k.draw(strokes, at[n], n === 4 ? 0.8 : 0.6, n === 4 ? 0.35 : 0.15, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, at[n] + 0.2);
    }
    k.counter(k.word(seg, "waits"), "WAIT · SECONDS", 300, 0.8);
  },
};
