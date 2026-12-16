// 01 · One of them is slow. A message drops into a speaking horn and goes out to a crowd: they take
// it as the wave passes. One does not. The crowd dims, and what he has not taken starts to pile up
// over his head, under the film's question. The pile is the film; this is the first sight of it.

import { base } from "./_mount.mjs";
import { CROWD, MOUTH, SLOW } from "../../assets/plates/src/horn-geo.mjs";

const him = CROWD[SLOW];
const N = 14, top0 = him.y - 33 * him.s - 34; // the pile stands over his hat
const pile = Array.from({ length: N }, (_, i) => `<rect class="sl ${i === 0 ? "kt" : "sf"}" x="${(him.x - 62 + ((i * 37) % 7) - 3).toFixed(1)}" y="${(top0 - i * 13).toFixed(1)}" width="124" height="10" rx="2"/>`).join("");

export default {
  id: "01",
  css: `${base("#s01")}
#s01 .plate-svg .sl.bf { stroke: var(--link); stroke-width: 3; }
#s01 .plate-svg .inkf { fill: color-mix(in oklab, var(--ink) 80%, var(--bg)); stroke: var(--bg); }
#s01 .air { position: absolute; left: ${MOUTH[0] + 66}px; top: 196px; width: ${1812 - MOUTH[0] - 66}px; height: 690px; overflow: hidden; }
#s01 .air svg { position: absolute; left: 0; top: 0; width: 100%; height: 100%; overflow: visible; fill: none; stroke: var(--link); }
#s01 .air circle { stroke-width: 3.4; vector-effect: non-scaling-stroke; }
#s01 .q { position: absolute; left: ${him.x - 100}px; width: 200px; top: ${top0 - N * 13 - 128}px; text-align: center; font: var(--display-w) 132px/1 var(--display); color: var(--link); }
`,
  html(ctx) {
    const ox = -66, oy = MOUTH[1] - 196;
    return `<div class="cam" id="s01-cam"><div class="pw">${ctx.plate("horn")}</div>
<svg class="over" viewBox="0 0 1920 1080"><g id="s01-msg"><path class="sf" d="M286 470H386V602H286Z"/><path class="d2" stroke-width="2" d="M302 496H370M302 516H362M302 536H370M302 556H346"/></g></svg>
<div class="air"><svg>${[0, 1, 2, 3].map((i) => `<circle class="wv" id="s01-w${i}" cx="${ox}" cy="${oy}" r="200"/>`).join("")}</svg></div>
<svg class="over" viewBox="0 0 1920 1080"><g id="s01-pile" stroke-width="2">${pile}</g></svg>
<div class="q" id="s01-q">?</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.drawPlate(el, S - 0.1, 1.5, { mainSpread: 0.4, detSpread: 0.5 });
    tl.fromTo($("#s01-cam"), { scale: 1.02 }, { scale: 1, duration: T, ease: "none", transformOrigin: "60% 60%" }, S);
    // the crowd comes in from the front
    const ps = $$(".K-crowd .p"), mouth = [612, 470];
    ps.forEach((p, i) => {
      const b = p.querySelector("path").getBBox(), cx = b.x + b.width / 2, cy = b.y;
      const d = Math.hypot(cx - mouth[0], cy - mouth[1]), f = p.querySelector(".f");
      tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, S + 0.1 + (1 - i / ps.length) * 0.55);
      if (!f) return;
      tl.fromTo(f, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("message") + 0.1 + d / 900);
      // the others step back when the voice turns to one of them
      tl.fromTo(p, { opacity: 1 }, { opacity: 0.2, duration: 0.5, ease: "none", immediateRender: false }, w("one", 1) - 0.1);
    });
    // the message goes in
    tl.fromTo($("#s01-msg"), { y: -70, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" }, S + 0.15);
    tl.fromTo($("#s01-msg"), { y: 0, clipPath: "inset(0 0 0% 0)" }, { y: 146, clipPath: "inset(0 0 100% 0)", duration: 0.34, ease: "power2.in", immediateRender: false }, w("message") - 0.3);
    // and out, again and again
    [w("message") + 0.04, w("listeners") + 0.5, w("happens") + 0.2, w("one", 1) + 0.35].forEach((t, i) => {
      tl.fromTo($("#s01-w" + i), { scale: 0.6, opacity: 0, transformOrigin: "50% 50%" }, { scale: 1.2, opacity: i ? 0.6 : 0.95, duration: 0.14, ease: "none" }, t);
      tl.fromTo($("#s01-w" + i), { scale: 1.2, opacity: i ? 0.6 : 0.95 }, { scale: 6.2, opacity: 0, duration: 1.4, ease: "power1.out", immediateRender: false }, t + 0.14);
    });
    // what he has not taken
    $$("#s01-pile .sl").forEach((c, i) => {
      const t = i === 0 ? w("message") + 1.0 : i < 3 ? w("listeners") + 0.5 + i * 0.55 : w("one", 1) - 0.1 + (i - 3) * 0.1;
      tl.fromTo(c, { y: -46, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power2.in" }, t);
    });
    k.pop($("#s01-q"), w("slow") - 0.05, { from: 0.5 });
    k.pulseMeter(w("slow") - 0.1, 1.6);
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("message") - 0.3, vol: 0.3 }, { name: "whoosh", at: ctx.word("message") + 0.04, vol: 0.2 },
      { name: "tick", at: ctx.word("one", 1), vol: 0.2 }, { name: "tick", at: ctx.word("slow"), vol: 0.24 },
    ];
  },
};
