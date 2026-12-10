// 14 · The chain (night). The chain plate: the Commons blocks 7 to 10 with their real hashes and
// previous hashes, as the app's Blocks tab shows them (docs/screens/chat.png). The cards
// engrave; on "names" the links draw in the accent, each block's "previous" tied to the hash of
// the block before it (README.md:62); on "Alter" block 8's data is hatched out; on "every",
// "later" and "hash" the hashes of blocks 8, 9 and 10 are struck through one after another and
// the links break (server/decode.ts:91-98: the hash covers the number, the previous hash and the
// data hash).

import { PL } from "./_mount.mjs";

export default {
  id: "14",
  css: `
#s14 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s14 .plate-svg .K { color: var(--link); }
#s14 .plate-svg .K text { fill: var(--link); }
#s14 .plate-svg .K-alt { color: var(--ink2); }
#s14 .plate-svg .K-alt text { fill: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(9, "THE CHAIN · COMMONS")}
<div class="pw" id="s14-pw">${ctx.plate("chain")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: k.word(seg, "names") - 0.05, accSpread: 0.9, lbl: 0.7, mainSpread: 0.16, detSpread: 0.16 });
    tl.fromTo(el.querySelector("#s14-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const keys = [["alt", "Alter", -0.1, 0], ["b8", "every", -0.1, 0], ["b9", "later", -0.05, 0], ["b10", "hash", -0.05, 1]];
    for (const [g0, w, off, nth] of keys) {
      const g = svg.querySelector(".K-" + g0);
      if (!g) continue;
      const t = k.word(seg, w, nth) + off;
      k.draw(Array.from(g.querySelectorAll("path,line,rect,circle")), t, 0.45, 0.25, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", stagger: 0.05 }, t + 0.15);
    }
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("Alter") - 0.1, vol: 0.2 },
      { name: "tick", at: ctx.word("every") - 0.05, vol: 0.18 },
      { name: "tick", at: ctx.word("later") - 0.05, vol: 0.18 },
      { name: "tick", at: ctx.word("changes") - 0.4, vol: 0.18 },
    ];
  },
};
