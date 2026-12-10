// 06 · Local first. The browser, the loopback server and the agents' own stores are drawn
// first. On "machine" the wall goes round this machine (the accent; the badge glows); on
// "account" the XO account sits outside it, not required; on "sends" a line runs to the
// gate, and on "nothing" a padlock shuts it (the HUD padlock clicks shut with it). On
// "until" the faint way out is drawn, labelled for what it carries once you sign in.

import { PLATE_CSS } from "./_xo.mjs";

export default {
  id: "06",
  css:
    PLATE_CSS("#s06") +
    `
#s06 .lock { position: absolute; left: 1143px; top: 478px; width: 34px; height: 42px; overflow: visible; }
#s06 .lock path, #s06 .lock rect, #s06 .lock circle { stroke: var(--link); stroke-width: 2.6; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s06 .lock rect { fill: var(--bg); }
#s06 .lock circle { fill: var(--link); stroke: none; }
`,
  html(ctx) {
    return `${ctx.fig(3, "LOCAL FIRST · LOOPBACK ONLY")}
<div class="cam" id="s06-cam"><div class="pw">${ctx.plate("local")}</div>
<svg class="lock" id="s06-lock" viewBox="0 0 34 42" aria-hidden="true"><path d="M9 19V12a8 8 0 0 1 16 0v7"/><rect x="3" y="19" width="28" height="21" rx="4"/><circle cx="17" cy="29" r="2.8"/></svg></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    if (!svg) return;
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const G = (key) => svg.querySelector("[data-key=\"" + key + "\"]");
    const shapes = (key) => (G(key) ? Array.from(G(key).querySelectorAll(SH)) : []);
    const texts = (key) => (G(key) ? Array.from(G(key).querySelectorAll("text")) : []);
    const W = (w, n) => k.word(seg, w, n);

    k.camera(el.querySelector("#s06-cam"), S, T, { from: { scale: 1.03, x: 0, y: 10 }, mid: { scale: 1, x: 0, y: 0 }, to: { scale: 1.012, x: 0, y: -4 }, settle: 1.4 });
    k.drawPlate(svg, S, T, { lbl: 0.45, lblSpan: 0.9, mainSpread: 0.12, detSpread: 0.14 });

    // on this machine
    const m = W("machine");
    k.draw(shapes("wall"), m - 0.35, 1.0, 0, "power2.inOut");
    k.rise(texts("here"), m + 0.1, { y: 8, dur: 0.5 });
    k.pulseMeter(m - 0.1, 2.4);

    // asks for no account
    const ac = W("account");
    k.draw(shapes("acct"), ac - 0.25, 0.6, 0, "power2.inOut");
    k.rise(texts("acct-lbl"), ac - 0.05, { y: 8, dur: 0.45, stagger: 0.15 });

    // and sends nothing: the gate shuts
    k.draw(shapes("out"), W("sends") - 0.1, 0.35, 0, "power2.out");
    const no = W("nothing");
    k.pop(el.querySelector("#s06-lock"), no - 0.02, { from: 0.4 });
    k.lockHud(no + 0.1);

    // until you sign in
    const un = W("until");
    k.draw(shapes("out-beyond"), un - 0.05, 0.6, 0, "power2.out");
    k.rise(texts("until"), un + 0.1, { y: 8, dur: 0.45, stagger: 0.18 });
  },
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("nothing"), vol: 0.24 },
      { name: "lock", at: ctx.word("nothing") + 0.12, vol: 0.3 },
    ];
  },
};
