// 10 · The rules. The legal-move loop (engine.js:279-287): generate, then make on "tried",
// the king question on "king", KEEP in the accent on "safe", unmake and the loop after it; on
// "None" the two ends, checkmate and stalemate (engine.js:396-400); and the perft check
// (perft.mjs, run 10 Dec 2026: 22 of 22 counts), the HUD's POSITIONS taking its 4,865,609.

import { plateCss } from "./_nc.mjs";

export default {
  id: "10",
  css: plateCss("10") + `
#s10 .plate-svg .K-keep text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(6, "HOW THE RULES ARE CHECKED · engine.js")}
<div class="pw" id="s10-pw">${ctx.plate("rules")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const safe = k.word(seg, "safe") - 0.1;
    k.drawPlate(svg, S, T, { acc: safe, lbl: 0.5, mainSpread: 0.08, detSpread: 0.1 });
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      make: k.word(seg, "tried") - 0.15,
      king: k.word(seg, "king") - 0.3,
      keep: safe + 0.2,
      unmake: safe + 0.45,
      none: k.word(seg, "None") - 0.1,
      perft: k.word(seg, "mate") - 0.2,
    };
    for (const key of Object.keys(at)) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle"));
      if (strokes.length) k.draw(strokes, at[key], 0.45, 0.3, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.05 }, at[key] + (strokes.length ? 0.2 : 0));
    }
    k.counter(at.perft + 0.35, "POSITIONS", 4865609, 0.6);
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("safe") - 0.05, vol: 0.2 }, { name: "tick", at: ctx.word("mate") + 0.2, vol: 0.14 }];
  },
};
