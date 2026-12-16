// 18  Dawn, and the picture of frame 01 again. The front opens, the card comes out of the lit room
// and takes the empty place in the web. Twenty-four more hang round it, then go back into the
// small space, and its name and the answer stay. Then where to read more, the credit, stillness.
import { HUB, SLOT } from "../../assets/plates/src/web-geo.mjs";
import { act, box, card, CARD, MOUNT, ov, r1, tower, worldCss } from "./_world.mjs";
import { closeCss, closeHtml } from "./_close.mjs";

const s = "#s18";
const LIT = { x: 440, y: 415, w: 36, h: 15 }, ROOM = [460, 424];
// twenty-four blank cards, in two rings round the named one
const rnd = (i, n) => (((Math.sin(i * 127.1 + n * 311.7) * 43758.5453) % 1) + 1) % 1;
const ring = (n, rx, ry, off, seed) => Array.from({ length: n }, (_, i) => {
  const a = ((i + off) / n) * Math.PI * 2;
  return { x: r1(HUB.x + rx * Math.cos(a) * (1 + 0.06 * (rnd(i, seed) - 0.5))), y: r1(HUB.y + ry * Math.sin(a) * (1 + 0.1 * (rnd(i, seed + 1) - 0.5))), r: r1(18 * (rnd(i, seed + 2) - 0.5)) };
});
const OTHERS = [...ring(9, 226, 140, 0.3, 3), ...ring(15, 346, 214, 0.1, 7)];
const W = 66, H = W * CARD;
const CONF = JSON.stringify({ OTHERS, ROOM, HUB: [HUB.x, HUB.y] });

export default {
  id: "18",
  css: `
${worldCss(s)}
${s} #s18-web { position: absolute; ${box(MOUNT)}; color: var(--ink); }
${s} #s18-web .solid { fill: var(--bg); }
${s} #s18-web .K-radials, ${s} #s18-web .K-hub, ${s} #s18-web .K-spiral { color: var(--ink2); }
${s} #s18-web .K-drops { color: var(--link); }
${s} #s18-web .drop { fill: var(--bg); }
${s} #s18-f .L-main, ${s} #s18-f .L-det, ${s} #s18-f .L-con { display: none; }
${s} #s18-m { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; -webkit-mask-image: linear-gradient(#000 540px, transparent 664px); mask-image: linear-gradient(#000 540px, transparent 664px); }
${s} #s18-lit { position: absolute; left: ${LIT.x}px; top: ${LIT.y}px; width: ${LIT.w}px; height: ${LIT.h}px; background: var(--link); }
${s} #s18-slot { position: absolute; left: ${SLOT.x}px; top: ${SLOT.y}px; width: ${SLOT.w}px; height: 155px; }
${s} #s18-slot svg { position: absolute; inset: 0; overflow: visible; fill: var(--bg); stroke: var(--link); stroke-width: 3; }
${s} #s18-q { position: absolute; inset: 0; display: grid; place-items: center; font: var(--display-w) 138px/1 var(--display); color: var(--link); }
${s} .cd.blank { border-color: var(--ink2); }
${s} #s18-name { left: 616px; top: 212px; font-size: 132px; color: var(--link); }
${s} .ln { position: absolute; left: 622px; font: italic var(--serif-w) 40px/1 var(--serif); color: var(--ink); white-space: nowrap; }
${s} .ln b { font-weight: inherit; color: var(--link); }
${closeCss(s)}`,
  html(ctx) {
    return `${ctx.fig(15, "THE WORD AND THE COUNT ARE FROM THE PAPER, JULY 2026 · CLAUDE SONNET 4.5")}
<div id="s18-web">${ctx.plate("web")}</div>
<div id="s18-slot"><svg viewBox="0 0 264 155"><rect class="nodraw" x="1.5" y="1.5" width="261" height="152" rx="10" stroke-dasharray="11 9"/></svg><div id="s18-q">?</div></div>
<div id="s18-m"><div class="pl tw lit">${ctx.plate("tower")}</div></div>
${tower(ctx, { id: "s18-t", cls: "lit" })}
<div class="pl tw" id="s18-f">${ctx.plate("facade")}</div>
<div id="s18-lit"></div>
${OTHERS.map((c, i) => card({ id: `s18-o${i}`, x: c.x - W / 2, y: c.y - H / 2, w: W, word: "", cls: "blank" })).join("")}
${card({ id: "s18-sp", x: SLOT.x, y: SLOT.y, w: SLOT.w, word: "spider" })}
${ov("s18-ld", `<path class="a" d="M490,424H606" stroke-width="3.4"/>`)}
<div class="dis" id="s18-name">The J-space</div>
<div class="ln" id="s18-l0" style="top:386px">about twenty-five words</div>
<div class="ln" id="s18-l1" style="top:436px">at once, in a small space</div>
<div class="ln" id="s18-l2" style="top:486px">you can <span id="s18-rd"><b>read</b>,</span></div>
<div class="ln" id="s18-l3" style="top:536px">and even <b id="s18-wr">write to</b></div>
${closeHtml("s18")}`;
  },
  motion: act(`(a, tl, S, T, k, seg) => {
    const C = ${CONF}, { $, $$, w, draw, to, then, show, hide } = a;
    show(".fig", S + 0.2, 0.5);
    // the web again, and its empty place
    k.drawPlate($("#s18-web .plate-svg"), S - 0.1, 1.8, { mainSpread: 0.26, detSpread: 0.26 });
    draw("#s18-web .K-frame", S + 0.1, 0.6, 0.5);
    draw("#s18-web .K-radials", S + 0.4, 0.4, 0.6, "power2.out");
    draw("#s18-web .K-hub", S + 0.6, 0.5, 0.2);
    draw("#s18-web .K-spiral", S + 0.8, 0.6, 0.9, "power1.inOut");
    show("#s18-web .drop", S + 2.0, 0.3, 0.01);
    show("#s18-slot", S + 0.7, 0.4);
    // what is it thinking about? The front opens
    const o = w("thinking") - 0.1;
    to("#s18-f .K", { scaleX: 1, skewY: 0, opacity: 1 }, { scaleX: 0.02, skewY: -7 }, o, 0.95, "power2.inOut", { svgOrigin: "-30 450" });
    then("#s18-f .K", { opacity: 1 }, { opacity: 0 }, o + 0.85, 0.12, "none");
    hide("#s18-lit", o + 0.3, 0.2);
    then("#s18-q", { scale: 1 }, { scale: 1.1 }, w("answers") - 0.1, 0.35, "power2.out", { yoyo: true, repeat: 1 });
    // this time, a spider
    const p = w("spider");
    to("#s18-sp", { x: C.ROOM[0] - C.HUB[0], y: C.ROOM[1] - C.HUB[1], scale: 0.05, opacity: 0 }, { x: 0, y: 0, scale: 1, opacity: 1 }, p - 0.62, 0.78, "power3.inOut");
    hide("#s18-q", p - 0.2, 0.2);
    k.pulseMeter(p, 2.0);
    // usually about twenty-five at once
    const t0 = w("Usually"), t1 = w("twenty-five") + 0.55;
    C.OTHERS.forEach((c, i) => to("#s18-o" + i, { opacity: 0, scale: 0.4, rotation: c.r * 2.5 }, { opacity: 1, scale: 1, rotation: c.r }, t0 + ((t1 - t0) * i) / 23, 0.35, "back.out(1.7)"));
    // in a small space
    const g = w("in") - 0.05;
    C.OTHERS.forEach((c, i) => {
      const at = g + 0.018 * i;
      then("#s18-o" + i, { x: 0, y: 0, scale: 1 }, { x: C.ROOM[0] - c.x, y: C.ROOM[1] - c.y, scale: 0.1 }, at, 0.62, "power2.in");
      then("#s18-o" + i, { opacity: 1 }, { opacity: 0 }, at + 0.54, 0.08, "none");
    });
    then("#s18-web", { opacity: 1 }, { opacity: 0.2 }, g, 0.9, "power1.inOut");
    hide("#s18-slot", g, 0.4);
    to("#s18-name", { opacity: 0, y: 22 }, { opacity: 1, y: 0 }, w("small") + 0.1, 0.6, "power3.out");
    draw("#s18-ld", w("space") - 0.1, 0.35, 0);
    show("#s18-l0", w("small") + 0.35, 0.35);
    show("#s18-l1", w("space") + 0.1, 0.35);
    show("#s18-l2", w("you") - 0.05, 0.3);
    show("#s18-rd", w("read") - 0.08, 0.3);
    show("#s18-l3", w("and") - 0.05, 0.3);
    show("#s18-wr", w("write") - 0.08, 0.3);
    // and then only where to read more
    const end = seg.voStart + seg.vo.duration;
    then("#s18-t", { opacity: 1 }, { opacity: 0 }, end - 0.5, 0.9, "power1.inOut");
    k.rise($("#s18-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s18-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s18-credit"), end + 0.8, { y: 12, dur: 0.8 });
  }`),
  sfx: (ctx) => [
    { name: "page", at: ctx.word("thinking"), vol: 0.24 },
    { name: "seal", at: ctx.word("spider") + 0.12, vol: 0.32 },
    { name: "keys", at: ctx.word("Usually"), vol: 0.14 },
    { name: "tick", at: ctx.word("small"), vol: 0.2 },
  ],
};
