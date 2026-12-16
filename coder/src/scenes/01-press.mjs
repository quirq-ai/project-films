// 01 · What happened in between? Close on a big button as it is pressed; then the camera pulls
// back along a wire, to a house with its front shut, and out of it to a workspace that lights up.
// The film is what goes on behind that front; frame 17 comes back here and opens it.

import { CLK, HX, HS, BX, WY, CON, HALL, GY } from "../../assets/plates/src/press-geo.mjs";
import { hands, at } from "./_world.mjs";

/** The look of the press plate and its window, for the two scenes that use it. */
export const pressCss = (sc) => `
${sc} .wv { position: absolute; left: 110px; top: 192px; width: 1700px; height: 694px; overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 12px, #000 calc(100% - 12px), transparent 100%); mask-image: linear-gradient(90deg, transparent 0, #000 12px, #000 calc(100% - 12px), transparent 100%); }
${sc} .world { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; transform-origin: 0 0; }
${sc} .plate-svg .K { color: var(--ink); }
${sc} .plate-svg .K text { fill: currentColor; }
${sc} .plate-svg :is(.K-groundd, .K-consoled, .K-capd, .K-housed, .K-diald, .K-frontd, .K-shutd1, .K-shutd2, .K-shutd3, .K-crewd1, .K-crewd2, .K-crewd3, .K-boxd) { color: var(--ink2); }
${sc} .plate-svg .K-wires { color: var(--con); }
${sc} .plate-svg .K-n-box { color: var(--muted); }
${sc} .plate-svg :is(.K-winfill, .K-prompt, .K-cone1, .K-cone2, .K-cone3, .K-bulb1, .K-bulb2, .K-bulb3) { color: var(--link); }
${sc} .tint { opacity: 0.2; } ${sc} .cone { opacity: 0.13; }
${sc} .over { color: var(--ink); }
${sc} .acc { color: var(--link); }
${sc} .over .qm { fill: var(--link); stroke: var(--bg); stroke-width: 16px; paint-order: stroke; font: var(--display-w) 176px var(--display); }
`;
/** The sheet, with what the scenes move on it: the hands, the pulses on the wires, the question mark. */
export const press = (ctx, id, extra = "") => {
  const [h, m] = at(9, 0), y0 = CON.top - 26;
  // the click, heard on both sides of the button
  const r = (a, side) => { const p = (deg) => `${(CON.cx + side * a * Math.cos((deg * Math.PI) / 180)).toFixed(1)},${(y0 - a * Math.sin((deg * Math.PI) / 180)).toFixed(1)}`; return `M${p(4)}A${a},${a} 0 0 ${side > 0 ? 0 : 1} ${p(34)}`; };
  const rings = [112, 136, 160].flatMap((a) => [-1, 1].map((sd) => `<path class="ring" pathLength="100" d="${r(a, sd)}"/>`)).join("");
  const over = `
<g class="hands">${hands(id, h, m, CLK.x, CLK.y, CLK.r)}</g>
<rect class="acc" id="${id}-band" x="${CON.cx - 133}" y="${CON.top + 49}" width="266" height="54" rx="3" fill="currentColor" fill-opacity="0.18" stroke="none"/>
<g class="acc" stroke-width="3">${rings}</g>
<g class="acc" stroke-width="5"><path id="${id}-p1" pathLength="100" d="M${CON.x + CON.w},${WY}H${HX}"/><path id="${id}-p2" pathLength="100" d="M${HX + 900 * HS},${WY}H${BX}"/></g>
<text class="qm" id="${id}-qm" x="${(HALL[0] + HALL[1]) / 2}" y="${GY - 9}" text-anchor="middle">?</text>`;
  return `<div class="wv" id="${id}-wv"><div class="world" id="${id}-w">${ctx.plate("press").replace(/<\/svg>\s*$/, `<g class="over" id="${id}-over" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${over}</g></svg>`)}${extra}</div></div>`;
};

export default {
  id: "01",
  css: `${pressCss("#s01")}
#s01 .ask { position: absolute; left: 116px; top: 218px; font: var(--display-w) 132px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s01 .ask span { display: inline-block; white-space: pre; }
#s01 .ask span:last-child { color: var(--link); }
`,
  html(ctx) {
    return `${press(ctx, "s01")}
<div class="ask" id="s01-ask"><span>What </span><span>happened </span><span>in </span><span>between?</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg");
    const g = (key) => svg.querySelector(".K-" + key);
    const on = (key, at, dur = 0.6, spread = 0.4) => {
      const els = Array.from(g(key).querySelectorAll("path,rect,circle,line,ellipse"));
      tl.fromTo(g(key), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, at);
      k.draw(els, at, dur, spread);
      const tx = Array.from(g(key).querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, at + dur * 0.4);
    };
    // what is behind the front stays behind it in this frame
    tl.fromTo("desk crew1 crew2 crew3 crewd1 crewd2 crewd3 head1 head2 head3 cone1 cone2 cone3 bulb1 bulb2 bulb3".split(" ").map(g), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);

    // ------------------------------------------------------------ the button, close
    const cam = $("#s01-w"), A = { x: 420, y: -575, scale: 2.08 }, B = { x: 0, y: -126, scale: 1 }, C = { x: 0, y: 0, scale: 1 };
    const back = w("and") - 0.75;
    tl.fromTo(cam, { x: 396, y: -628, scale: 2.2 }, { ...A, duration: 0.9, ease: "expo.out" }, S);
    tl.fromTo(cam, A, { ...B, duration: 1.6, ease: "power3.inOut", immediateRender: false }, back);
    on("ground", S, 0.5, 0); on("console", S, 0.5, 0.1); on("cap", S + 0.05, 0.45, 0); on("consoled", S + 0.2, 0.4, 0.1); on("capd", S + 0.25, 0.35, 0.1); on("groundd", S + 0.2, 0.6, 0);
    tl.fromTo(g("plaque"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.22);
    const cap = [g("cap"), g("capd")], p = w("press") + 0.02;
    tl.fromTo(cap, { y: 0 }, { y: 24, duration: 0.1, ease: "power2.in" }, p);
    tl.fromTo(cap, { y: 24 }, { y: 0, duration: 0.3, ease: "back.out(2)", immediateRender: false }, p + 0.36);
    k.draw($$(".ring"), p + 0.08, 0.3, 0.24, "power2.out");
    tl.fromTo($$(".ring"), { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, p + 0.6);
    tl.fromTo($("#s01-band"), { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 0.5, ease: "power2.out" }, w("create") - 0.05);

    // ------------------------------------------------------------ back along the wire
    const d = back + 0.1;
    on("wires", d, 0.5, 0.2);
    on("house", d + 0.1, 0.8, 0.5); on("housed", d + 0.5, 0.6, 0.3); on("bell", d + 0.5, 0.4, 0.1); on("dial", d + 0.5, 0.4, 0.1); on("diald", d + 0.7, 0.3, 0);
    k.fade($(".hands"), d + 0.8, 0.25);
    on("front", d + 0.3, 0.6, 0.2); on("frontd", d + 0.6, 0.5, 0);
    [1, 2, 3].forEach((n) => { on("shut" + n, d + 0.3 + n * 0.08, 0.5, 0); on("shutd" + n, d + 0.6 + n * 0.08, 0.5, 0.1); });
    on("box", d + 0.8, 0.8, 0.3); on("boxd", d + 1.1, 0.6, 0.2); on("win", d + 1.1, 0.4, 0.1); on("eye", d + 1.2, 0.3, 0.1);
    tl.fromTo([g("winfill"), g("prompt")], { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    const pulse = (id, t, dur) => {
      k.draw([$(id)], t, dur, 0, "power1.inOut");
      tl.fromTo($(id), { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, t + dur + 0.25);
    };
    pulse("#s01-p1", w("little") - 0.1, 0.4);
    // a little later: one minute on the clock
    const o = `${CLKX()} ${CLKY()}`;
    tl.fromTo($("#s01-m"), { rotation: -6, svgOrigin: o }, { rotation: 0, svgOrigin: o, duration: 0.16, ease: "back.out(3)" }, w("later") + 0.12);
    pulse("#s01-p2", w("computer") - 0.2, 0.45);
    k.fade(g("n-box"), w("computer") + 0.1, 0.35);
    tl.fromTo([g("winfill"), g("prompt")], { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", immediateRender: false }, w("ready") - 0.02);
    tl.fromTo(g("prompt"), { opacity: 1 }, { opacity: 0.25, duration: 0.2, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, w("your") - 0.05);

    // ------------------------------------------------------------ what happened in between?
    const q = w("what");
    tl.fromTo("console consoled cap capd plaque box boxd win eye winfill n-box".split(" ").map(g).concat([$("#s01-band")]), { opacity: 1 }, { opacity: 0.5, duration: 0.6, ease: "none", immediateRender: false }, q - 0.15);
    tl.fromTo(g("prompt"), { opacity: 1 }, { opacity: 0.5, duration: 0.6, ease: "none", immediateRender: false }, q - 0.15);
    $$("#s01-ask span").forEach((e, i) => k.rise(e, w(["what", "happened", "in", "between"][i]) - 0.1, { y: 34, dur: 0.5 }));
    k.pop($("#s01-qm"), w("between") + 0.02, { from: 0.4 });
    tl.fromTo(cam, B, { ...C, duration: 0.9, ease: "power3.inOut", immediateRender: false }, q - 0.45);
    tl.fromTo(cam, C, { x: -18, y: -8, scale: 1.02, duration: S + T - q - 0.45, ease: "none", immediateRender: false }, q + 0.45);
    function CLKX() { return $("#s01-m").getAttribute("transform").match(/\(\S+ (\S+) (\S+)\)/)[1]; }
    function CLKY() { return $("#s01-m").getAttribute("transform").match(/\(\S+ (\S+) (\S+)\)/)[2]; }
  },
  sfx(ctx) {
    return [
      { name: "lock", at: ctx.word("press") + 0.06, vol: 0.34 },
      { name: "whoosh", at: ctx.word("and") - 0.4, vol: 0.14 },
      { name: "tick", at: ctx.word("later") + 0.15, vol: 0.2 },
      { name: "tick", at: ctx.word("ready"), vol: 0.24 },
    ];
  },
};
