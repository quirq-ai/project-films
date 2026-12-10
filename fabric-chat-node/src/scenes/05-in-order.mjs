// 05 · In order. The start-order plate: the folder and the chat command's order (chat:134-154).
// The folder and the rail engrave first; the two files ./chat up writes arrive on "two" and
// FILES ticks from 3 to 5 (README.md:13); then what each step makes lands on the word that
// names it: the root key, the certificates, the ledger, the app (README.md:51-55).

import { PL } from "./_mount.mjs";

export default {
  id: "05",
  css: `
#s05 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s05 .plate-svg .K { color: var(--ink); }
#s05 .plate-svg .K text { fill: var(--ink2); }
#s05 .plate-svg .K-new text.mono { fill: var(--ink); }
#s05 .plate-svg .K .lead { color: var(--con); }
#s05 .plate-svg .K .lead line { stroke-width: 1.2; }
#s05 .plate-svg .K .acc { color: var(--link); }
#s05 .plate-svg .K .acc text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(2, "./chat up · THE START ORDER")}
<div class="pw" id="s05-pw">${ctx.plate("order")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 1.0, mainSpread: 0.3, detSpread: 0.32, lblSpan: 1.4 });
    tl.fromTo(el.querySelector("#s05-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const reveal = (key, at) => {
      const g = svg.querySelector(".K-" + key);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,rect")), at, 0.55, 0.2, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, at + 0.15);
    };
    const two = k.word(seg, "two");
    reveal("new", two - 0.15);
    k.counter(two + 0.1, "FILES", 5, 1.0);
    reveal("key", k.word(seg, "root") - 0.2);
    reveal("cert", k.word(seg, "certificates") - 0.25);
    reveal("ledger", k.word(seg, "ledger") - 0.25);
    reveal("app", k.word(seg, "app") - 0.2);
  },
  sfx(ctx) {
    const two = ctx.word("two");
    return [{ name: "tick", at: two + 0.2, vol: 0.16 }, { name: "tick", at: two + 0.65, vol: 0.18 }];
  },
};
