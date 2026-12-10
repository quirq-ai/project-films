// 06 · The way back. The back plate (FIG. 3): the node's result and log draw first, the
// seal in the accent on "signed"; the two arrows home on "back"; the controller's four checks
// after "node" (src/controller.js:76-92). On "Change" a LOCAL RUN inset (FACTS.md "One byte
// changed"): with one byte of the queue's copy of the log changed ("box" to "bot"),
// `control logs` printed NOT VERIFIED, exit 2. The line lands, underlined, on "refuses", and
// the digest check is crossed out.

import { PL } from "./_mount.mjs";
import { termCss, termCard } from "./_term.mjs";

const C = { x: 560, y: 712, w: 800 };
const LINES = [
  ["c", "control logs 20261210T222628308Z-3095dfe8"],
  ["o", "control: NOT VERIFIED: log does not match its digest"],
];

export default {
  id: "06",
  css: `${termCss("#s06", { font: 20, lh: 30, pad: 18, padX: 28 })}
#s06 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s06 .plate-svg .K { color: var(--ink); }
#s06 .plate-svg .K text { fill: var(--ink2); }
#s06 .plate-svg .K-x { color: var(--link); }
#s06 .i-term { left: ${C.x}px; top: ${C.y}px; width: ${C.w}px; }
`,
  html(ctx) {
    return `${ctx.fig(3, "THE WAY BACK · INSET: LOCAL RUN, 10 DEC 2026")}
<div class="pw" id="s06-pw">${ctx.plate("back")}</div>
<div class="term i-term" id="s06-t">${termCard(ctx, "s06", { label: "LOCAL RUN · ONE BYTE OF THE LOG CHANGED: box TO bot", lines: LINES, under: { 1: "NOT VERIFIED" } })}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: k.word(seg, "signed") - 0.1, lbl: 0.8, mainSpread: 0.1, detSpread: 0.12, accSpread: 0.2 });
    tl.fromTo($("#s06-pw"), { scale: 1.02, transformOrigin: "50% 30%" }, { scale: 1, duration: T, ease: "none" }, S);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    const group = (key, at, dur, spread) => {
      const g = svg.querySelector(".K-" + key);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,circle,rect,line")), at, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.12 }, at + 0.2);
    };
    group("back", k.word(seg, "back") - 0.2, 0.7, 0.4);
    group("checks", k.word(seg, "node") + 0.3, 0.35, 0.6);
    const ch = k.word(seg, "Change") - 0.1;
    tl.fromTo($("#s06-t"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, ch);
    k.typeOn($("#s06-c0"), ch + 0.25, 0.7);
    const no = k.word(seg, "refuses") - 0.12;
    tl.fromTo($("#s06-l1"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, no);
    k.strike($("#s06-u1"), no + 0.15, 0.45, 0);
    group("x", no + 0.1, 0.45, 0.2);
  },
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("signed") - 0.05, vol: 0.2 },
      { name: "keys", at: ctx.word("Change") + 0.15, vol: 0.24 },
      { name: "tick", at: ctx.word("refuses") - 0.05, vol: 0.2 },
    ];
  },
};
