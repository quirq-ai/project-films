// 07 · The books. The books plate: what the page books every step (index.html:661 to :665).
// The page's equation and its masses, then the ledger: twelve grams of carbon fixed (the
// accent) on "twelve", 44 g of CO₂ in on "forty-four", 32 g of O₂ out on "thirty-two", and the
// water let go meanwhile. The caption carries the live totals at year 10 (10 Dec 2026):
// 461 kg of CO₂ absorbed and 335 kg of O₂ released, the same 44 to 32.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "07",
  css: KEYED_CSS("s07") + `
#s07 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }

`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE BOOKS")}
<div class="pw" id="s07-pw">${ctx.plate("books")}</div>
${ctx.cap("s07c", { big: "335", unit: "KG OF O₂ OUT", title: "The books", line: "by year 10, live, for 461 kg of CO₂ in" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s07-pw"), { scale: 1.025, transformOrigin: "55% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: W("twelve") - 0.15, accSpread: 0.4, lbl: 0.5, lblSpan: 1.2, mainSpread: 0.12, detSpread: 0.16 });
    k.capBlock("s07c", S);
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, t + 0.2);
    };
    key("inn", W("forty-four") - 0.2, 0.55);
    key("out", W("thirty-two") - 0.2, 0.55);
    key("wat", W("out") + 0.15, 0.5);
  },
};
