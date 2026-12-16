// 04 · A computer made of software. The computer of 03 gets a price, and goes. In its place the same one is
// drawn inside a machine of steel, now with a wall around it: from here on it is always this drawing.

import { STEEL as Z, B, WIDE, at, mountCss, plateCss } from "./_mount.mjs";

const [x, y] = Z.body, o = Z.shop, [tx, ty] = at(o, 486, 60);

export default {
  id: "04",
  css: `${plateCss("#s04")}
${mountCss("#s04 .pw", WIDE)}
#s04 .head span { display: block; }
#s04 .plate-svg .K-wait { color: var(--muted); }
#s04 .plate-svg .K-more1, #s04 .plate-svg .K-more2 { color: var(--ink2); }
#s04 .tagp { fill: var(--surface); stroke: var(--ink); stroke-width: 2.4; }
#s04 .tagt { fill: var(--ink); }
#s04 .cut { stroke-width: 5; }
#s04 .nm { fill: var(--ink); font-size: 62px; letter-spacing: 2px; }
#s04 .st { fill: var(--ink2); stroke: none; font-size: 17px; letter-spacing: 2.6px; }
#s04 .so { fill: var(--link); font-weight: 600; font-size: 17px; letter-spacing: 2.6px; }
`,
  html(ctx) {
    const p = `class="dr" pathLength="100"`;
    return `${ctx.fig(4, "EACH ONE A FIRECRACKER MICROVM · OPEN SOURCE SINCE OCTOBER 2026")}
<div class="head"><span id="s04-h1">A computer</span><span id="s04-h2">made of software</span></div>
<div class="pw" id="s04-pw">${ctx.plate("server")}
<svg class="ov" viewBox="0 0 1600 1000">
  <g id="s04-sale"><g id="s04-tag"><path class="tagp" style="fill:none" d="M${tx - 22} ${ty + 24}Q${tx + 6} ${ty - 30} ${tx + 30} ${ty + 2}"/><path class="tagp" d="M${tx + 30} ${ty - 14}L${tx + 52} ${ty - 34}H${tx + 118}V${ty + 34}H${tx + 52}L${tx + 30} ${ty + 14}Z"/><text class="num tagt" x="${tx + 84}" y="${ty + 18}" text-anchor="middle" font-size="54">$</text></g>
  <g id="s04-cut"><path ${p} class="dr cut" d="M${at(o, 40, 0)[0]} ${at(o, 0, 360)[1]}L${at(o, 480, 0)[0]} ${at(o, 0, 44)[1]}"/></g></g>
  <text class="mo st" id="s04-st" x="${x + 250}" y="${y + 41}">ONE MACHINE OF STEEL,</text>
  <text class="mo so" id="s04-so" x="${x + 250}" y="${y + 66}">MANY OF SOFTWARE</text>
  <text class="num nm" id="s04-nm" x="${x + 44}" y="${y + 63}">SPACE</text>
</svg></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg"), G = (key) => svg.querySelector(".K-" + key);
    const sh = (n) => Array.from(n.querySelectorAll("path,rect,circle,line"));
    const on = (key, at, dur, spread) => {
      tl.fromTo(G(key), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, at);
      k.draw(sh(G(key)), at, dur, spread);
      const t = Array.from(G(key).querySelectorAll("text"));
      if (t.length) k.fade(t, at + dur * 0.8, 0.3);
    };
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.05);
    k.rise($("#s04-h1"), S + 0.05, { y: 14, dur: 0.5 });
    k.drawPlate(svg, S - 0.1, T, { mainSpread: 0.05, detSpread: 0.06 });
    // the computer of 03, for sale: it has the screen to itself until the machine comes
    const g = w("so") - 0.2;
    tl.fromTo([G("shop"), $("#s04-sale")], { attr: { transform: "translate(456.9 -386.4) scale(1.56)" } }, { attr: { transform: "translate(0 0) scale(1)" }, duration: 0.9, ease: "power3.inOut" }, g);
    on("mach", g + 0.15, 0.5, 0.5);
    k.fade($("#s04-st"), g + 0.8, 0.4);
    tl.fromTo(G("shop"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S);
    k.pop($("#s04-tag"), w("buys") - 0.15, { from: 0.5 });
    k.draw([$("#s04-cut path")], w("six") - 0.1, 0.5, 0);
    tl.fromTo([G("shop"), $("#s04-tag"), $("#s04-cut")], { opacity: 1 }, { opacity: 0.16, duration: 0.6, ease: "none", immediateRender: false }, g + 0.4);
    // made of software
    k.rise($("#s04-h2"), w("made") - 0.25, { y: 14, dur: 0.5 });
    on("box", w("this") + 0.1, 0.5, 1.0);
    k.fade([$("#s04-so"), G("wait")], w("software") - 0.1, 0.3);
    // its name, and what it calls each one
    tl.fromTo($("#s04-nm"), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }, w("SPACE") - 0.15);
    on("shelf", w("calls") - 0.3, 0.3, 0);
    on("more1", w("calls") - 0.1, 0.35, 0.4);
    on("more2", w("each") - 0.05, 0.35, 0.4);
    tl.fromTo(G("wait"), { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, w("each") + 0.1);
    on("name", w("each") + 0.1, 0.4, 0.1);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("six"), vol: 0.22 },
      { name: "pencil", at: ctx.word("this"), vol: 0.2 },
      { name: "seal", at: ctx.word("SPACE"), vol: 0.22 },
      { name: "seal", at: ctx.word("sandbox") - 0.05, vol: 0.22 },
    ];
  },
};
