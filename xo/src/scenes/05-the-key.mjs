// 05 · The key. A pan across the same sheet as 04: steps 1 to 4 stand as 04 left them and the
// camera eases toward the lower half, where steps 5 to 8 draw on: the code and verifier to
// the server on "server", the swap with Clerk on "swap" (who you are on "account"), the key,
// in the accent, on "key", and the rule (reused if 7 or more days are left, else new for 90)
// on "reused". The HUD turns to KEY · DAYS 90 on "ninety" (server.py:246).

import { PL } from "./_mount.mjs";

export default {
  id: "05",
  css: `
#s05 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s05 .plate-svg .K { color: var(--ink); }
#s05 .plate-svg .K text { fill: var(--ink2); }
#s05 .plate-svg .K-7 { color: var(--link); }
#s05 .plate-svg .K-7 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(1, "SIGNING IN · xo login")}
<div class="pw" id="s05-pw">${ctx.plate("login")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    // the sheet stands as 04 left it; the camera eases toward the lower half
    tl.fromTo(el.querySelector("#s05-pw"), { scale: 1, transformOrigin: "50% 86%" }, { scale: 1.035, duration: T, ease: "power1.inOut" }, S);
    const at = {
      5: k.word(seg, "server") - 0.1,
      6: k.word(seg, "swap") - 0.1,
      7: k.word(seg, "key") - 0.2,
      8: k.word(seg, "reused") - 0.1,
    };
    for (const n of [5, 6, 7, 8]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect"));
      if (strokes.length) k.draw(strokes, at[n], 0.6, 0.15, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      // step 6: the token now, who you are on "account"
      const now = n === 6 ? texts.slice(0, 2) : texts;
      tl.fromTo(now, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, at[n] + 0.2);
      if (n === 6) tl.fromTo(texts.slice(2), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, k.word(seg, "account") - 0.1);
    }
    k.counter(k.word(seg, "ninety") - 0.05, "KEY · DAYS", 90, 0.8);
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("key") - 0.1, vol: 0.24 }];
  },
};
