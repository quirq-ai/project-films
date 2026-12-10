// 01 · One card. The hook. The nine models on the board (10 Dec 2026) stack up as the
// narrator says "Nine open models" and the HUD counts MODELS to 9; the engraved graphics card
// draws on "One graphics card" (the badge glows); on "Which of them serves people best?" a
// trace runs from every model into the one GPU. A slow push in, then stillness.

import { plateBox } from "./_mount.mjs";

export default {
  id: "01",
  css: `
#s01 .cam { position: absolute; inset: 0; transform-origin: 1140px 520px; }
#s01 .pw { ${plateBox(210, 80)} }
#s01 .plate-svg .X-tags { color: var(--ink); }
#s01 .plate-svg .X-tagtxt { color: var(--ink); }
#s01 .plate-svg .X-lines { color: var(--ink2); }
`,
  html(ctx) {
    return `${ctx.fig(1, "NINE MODELS, ONE CARD · 10 DEC 2026")}
<div class="cam" id="s01-cam"><div class="pw" id="s01-pw">${ctx.plate("gpu")}</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const q = (s) => Array.from(el.querySelectorAll(s));
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const svg = $(".plate-svg");
    const tNine = k.word(seg, "nine"), tOne = k.word(seg, "one"), tCard = k.word(seg, "card"), tWhich = k.word(seg, "which");

    // the nine models first: boxes draw top to bottom, names follow
    k.draw(q(".X-tags " + SH.split(",").join(", .X-tags ")), S + 0.08, 0.55, 1.3, "power2.out");
    tl.fromTo(q(".X-tagtxt text"), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.45, ease: "power2.out", stagger: 0.075 }, S + 0.25);
    k.counter(Math.max(S + 0.15, tNine - 0.1), "MODELS", 9, 1.5);

    // then the one card, its accent landing on "card"
    k.drawPlate(svg, tOne - 0.55, T - (tOne - 0.55 - S), { acc: tCard - 0.05, lbl: 0.9, mainSpread: 0.12, detSpread: 0.2, accSpread: 0.3 });
    k.pulseMeter(tOne, 2.2);

    // every model into the one GPU
    k.draw(q(".X-lines path"), tWhich - 0.15, 1.0, 0.55, "power2.inOut");

    // camera: one slow push toward the card
    tl.fromTo($("#s01-cam"), { scale: 0.985 }, { scale: 1.025, duration: T, ease: "power1.inOut" }, S);
  },
};
