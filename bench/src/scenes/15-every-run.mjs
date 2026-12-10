// 15 · Every run kept. The run store plate, at night: runs/ and its ten folders as the board
// of 8 Dec 2026 showed them, the build step and the board. "NEVER OVERWRITTEN" is underlined
// on "never"; on "the newest" the eleventh run (9 Dec 2026, 21:24 UTC) opens with its five
// files, and the HUD's RUNS ticks from 10 to 11 on "eleven".

import { plateBox } from "./_mount.mjs";

export default {
  id: "15",
  css: `
#s15 .cam { position: absolute; inset: 0; transform-origin: 700px 560px; }
#s15 .pw { ${plateBox(160, 70)} }
#s15 .plate-svg .X-new { color: var(--link); }
`,
  html(ctx) {
    // "NEVER OVERWRITTEN" sits at plate (212..405, 170); the plate is placed at (160, 70)
    return `${ctx.fig(12, "EVERY RUN KEPT · runs/ · 10 DEC 2026")}
<div class="cam" id="s15-cam"><div class="pw" id="s15-pw">${ctx.plate("store")}</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080"><path pathLength="100" id="s15-u" d="M370 252L568 252"/></svg></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const svg = $(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.4, mainSpread: 0.3, detSpread: 0.3 });
    k.counter(S + 0.1, "RUNS", 10, 0.8);
    k.draw([$("#s15-u")], k.word(seg, "never") - 0.1, 0.5, 0, "power2.inOut");
    const g = svg.querySelector(".X-new");
    const tNew = k.word(seg, "newest");
    if (g) {
      k.draw(Array.from(g.querySelectorAll(SH)), tNew - 0.2, 0.45, 1.0, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none", stagger: 0.12 }, tNew);
    }
    k.counter(k.word(seg, "eleven") - 0.05, "RUNS", 11, 0.5);
    tl.fromTo($("#s15-cam"), { scale: 1 }, { scale: 1.02, duration: T, ease: "power1.inOut" }, S);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("eleven") + 0.4, vol: 0.24 }];
  },
};
