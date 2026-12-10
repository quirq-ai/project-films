// 06 · One file. The keyfile plate (cli.py:652-731, client.py:142-204): the three heads engrave
// first; the check goes out on "checks" and comes back on "XO" (404 for a space id no space has
// means the key works); the folder, the file and its JSON on "saves"; the lock and the mode,
// in the accent, on "only"; where the key may go just after "read".

import { PL } from "./_mount.mjs";

export default {
  id: "06",
  css: `
#s06 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s06 .plate-svg .K { color: var(--ink); }
#s06 .plate-svg .K text { fill: var(--ink2); }
#s06 .plate-svg .K-4 { color: var(--link); }
#s06 .plate-svg .K-4 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(2, "THE KEY · CHECKED, THEN SAVED")}
<div class="pw" id="s06-pw">${ctx.plate("keyfile")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.5, mainSpread: 0.08, detSpread: 0.1 });
    tl.fromTo(el.querySelector("#s06-pw"), { scale: 1.02, transformOrigin: "50% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "checks") - 0.15,
      2: k.word(seg, "XO", 1) - 0.1,
      3: k.word(seg, "saves") - 0.15,
      4: k.word(seg, "only") - 0.1,
      5: k.word(seg, "read") + 0.05,
    };
    for (const n of [1, 2, 3, 4, 5]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect"));
      if (strokes.length) k.draw(strokes, at[n], n === 3 ? 0.7 : 0.5, n === 3 ? 0.3 : 0.12, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: n === 3 ? 0.06 : 0.08 }, at[n] + 0.15);
    }
  },
  sfx(ctx) {
    return [{ name: "lock", at: ctx.word("only") - 0.05, vol: 0.26 }];
  },
};
