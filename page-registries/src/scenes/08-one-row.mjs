// 08 · One row, thirteen thousand gates. The empty row gets its label, then its drawing: the cell
// opens over the plan and the sign's five bars land one at a time. It goes back into the row, and the
// gate on the road is drawn. Then the shore shrinks to one dot among all the gates that had the label
// already: they wait in ink, and turn to the accent with nothing on their records changed.

import { KEY, keyCss, rowBox } from "./_key.mjs";
import { over, PLAN, shoreCss } from "./_shore.mjs";
import { dotsCss } from "./_dots.mjs";
import { benches, dashRing, fences, gateSign, kitCss, ROAD_AT, roadTag, S2, string, thingsCss, toilets } from "./_kit.mjs";
import { FIVE } from "../../assets/plates/src/signs.mjs";
import { DRAW_X } from "../../assets/plates/src/key-geo.mjs";
import { place } from "../../assets/plates/src/dots-geo.mjs";

const Q = 22, CARD = { x: 742, y: 452, w: 360, h: 390, gx: 26, gy: 56 }; // the drawing, 22 pixels a square
const DOT = S2(place(132.32009, 34.29767)).map((v) => +v.toFixed(1)); // the gate on the road, among them all

export default {
  id: "08",
  css: `${shoreCss("#s08")}${keyCss("#s08")}${kitCss("#s08")}${thingsCss("#s08")}${dotsCss("#s08")}
#s08 .gd { fill: var(--ink); }
#s08 .world { position: absolute; left: ${PLAN.x}px; top: ${PLAN.y}px; width: ${PLAN.w}px; height: ${PLAN.h}px; }
#s08 .shore { position: absolute; inset: 0; transform-origin: ${ROAD_AT[0]}px ${ROAD_AT[1]}px; }
#s08 .back { position: absolute; left: ${PLAN.x}px; top: ${PLAN.y}px; width: ${PLAN.w}px; height: ${PLAN.h}px; background: var(--surface); }
#s08 .since { right: ${1920 - 870}px; text-align: right; font-size: 16px; letter-spacing: 1.3px; color: var(--muted); }
#s08 .plate-key .K-l-cgate, #s08 .plate-key .K-d-cgate { color: var(--link); }
#s08 .plate-key .K-d-cgate .sg { color: var(--link); }
#s08 #s08-here { stroke: var(--ink); stroke-width: 2.6; }
#s08 .card { position: absolute; left: ${CARD.x}px; top: ${CARD.y}px; width: ${CARD.w}px; height: ${CARD.h}px; background: var(--surface); border: 2.5px solid var(--ink); box-sizing: border-box; box-shadow: 0 30px 56px -28px rgba(28,27,24,.6); }
#s08 .card b { position: absolute; left: ${CARD.gx - 2}px; top: 20px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--ink2); white-space: nowrap; }
#s08 .card svg { position: absolute; left: -2.5px; top: -2.5px; overflow: visible; }
#s08 .gr { fill: none; stroke: var(--ink); stroke-width: 1; opacity: .22; }
#s08 .bb { fill: var(--link); }
#s08 .num { position: absolute; left: 148px; top: 250px; font: var(--display-w) 72px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s08 .nt2 { font-size: 16px; letter-spacing: 1.3px; color: var(--ink2); left: 150px; }
#s08 .cred { right: ${1920 - PLAN.x - PLAN.w}px; top: 170px; font-size: 15px; letter-spacing: .4px; }
#s08 .me { position: absolute; left: ${PLAN.x + 458}px; top: ${PLAN.y + 415}px; width: 128px; font: 500 15px/1.35 "JetBrains Mono", monospace; letter-spacing: 1.2px; color: var(--ink); white-space: nowrap; }
`,
  html(ctx) {
    const t = roadTag("s08-t"), a = roadTag("s08-ta"), [rx, ry, rw, rh] = rowBox("cgate");
    const { gx, gy } = CARD, g = 14 * Q;
    const grid = Array.from({ length: 15 }, (_, i) => `M${gx + i * Q},${gy}v${g}M${gx},${gy + i * Q}h${g}`).join("");
    return `<div id="s08-fa">${ctx.fig(1, "THE SHORE OF THE TWO GATES, FROM ABOVE")}</div><div id="s08-fb">${ctx.fig(2, "EVERY GATE IN THE WORLD WITH THE LABEL")}</div>
<div class="sp cred" id="s08-cr">© OpenStreetMap contributors</div>
<div class="world" id="s08-w">${ctx.plate("dots")}</div>
<div class="num" id="s08-n1">13,321</div><div class="sp nt2" id="s08-n1t" style="top:332px">WAITING ON 11 SEP 2026</div>
<div class="sp nt2" id="s08-n2a" data-layout-allow-overlap style="top:229px">EVERY DOT IS A GATE</div><div class="num" id="s08-n2">14,028</div><div class="sp nt2" id="s08-n2b" style="top:332px">ON 7 DEC 2026</div>
<div class="shore" id="s08-s"><div class="back" id="s08-back"></div>
<div class="plan" id="s08-plan">${ctx.plate("shore")}</div>
<div class="sp since" id="s08-s1" style="top:223px">LABEL TIED ON 2 SEP 2025</div>
<div class="sp since" id="s08-s2" style="top:245px;color:var(--link)">A ROW SINCE 11 SEP 2026</div>
<svg class="over" viewBox="0 0 1920 1080">
${benches()}${toilets()}${fences()}
<circle class="clr" cx="${ROAD_AT[0]}" cy="${ROAD_AT[1]}" r="31"/>${dashRing(ROAD_AT, 27, "s08-ring", 14)}
${string(t.hole, [ROAD_AT[0] - 9, ROAD_AT[1] + 6], 8, "s08-str")}
${t.svg}<g class="acc" id="s08-acc">${over(a.svg)}</g>
${gateSign(ROAD_AT, "s08-sg", "hot", 42)}
</svg></div>
<svg class="over" viewBox="0 0 1920 1080">${dashRing(DOT, 15, "s08-here", 9)}<path class="nl" id="s08-hl" d="M${DOT[0] - 14},${PLAN.y + 459}L${DOT[0] - 4},${DOT[1] - 18}"/></svg>
<div class="me" id="s08-me">THE GATE<br>ON THE ROAD</div>
<div class="key" id="s08-key">${ctx.plate("key")}</div>
<div class="row" id="s08-r" style="left:${rx}px;top:${ry}px;width:${rw}px;height:${rh}px"></div>
<div class="card" id="s08-card"><b>THE DRAWING, 14 BY 14</b><svg width="${CARD.w}" height="${CARD.h}" viewBox="0 0 ${CARD.w} ${CARD.h}"><path class="gr" d="${grid}"/>${FIVE.map(([x, y, w, h]) => `<rect class="bb" x="${gx + x * Q}" y="${gy + y * Q}" width="${w * Q}" height="${h * Q}"/>`).join("")}</svg></div>
<i id="s08-v" hidden data-dx="${KEY.x + DRAW_X - CARD.x - CARD.w / 2}" data-dy="${ry + rh / 2 - CARD.y - CARD.h / 2}" data-sx="${(DOT[0] - ROAD_AT[0]).toFixed(1)}" data-sy="${(DOT[1] - ROAD_AT[1]).toFixed(1)}"></i>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const to = (e, a, b, at, dur, ease = "none") => tl.fromTo(e, a, { ...b, duration: dur, ease, immediateRender: false }, at);
    const v = $("#s08-v").dataset, dx = +v.dx, dy = +v.dy;
    for (const g of $$(".plate-shore .K-dots")) g.classList.add("off");
    // the row gets its label: the same one that hangs at the gate
    k.fade($("#s08-r"), w("added") - 0.1, 0.15);
    k.fade($("#s08-s2"), w("added") + 0.05, 0.35);
    to($$(".K-wait path:first-child"), { opacity: 1 }, { opacity: 0 }, w("for") - 0.1, 0.2);
    tl.fromTo($(".K-l-cgate"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.45, ease: "power2.out" }, w("for") + 0.02);
    k.fade($("#s08-acc"), w("ceremonial") - 0.05, 0.25);
    // its drawing: the cell opens, and five bars land
    const card = $("#s08-card"), open = w("gate") - 0.4;
    to($$(".K-wait path:last-child"), { opacity: 1 }, { opacity: 0 }, open, 0.2);
    tl.fromTo(card, { x: dx, y: dy, scale: 0.16, opacity: 0 }, { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.6, ease: "power3.inOut" }, open);
    const bars = $$(".bb"), on = [w("with") + 0.05, w("drawing"), w("made"), w("five"), w("strokes")];
    bars.forEach((b, i) => {
      const post = i < 2;
      tl.fromTo(b, { opacity: 0 }, { opacity: 1, duration: 0.01, ease: "none" }, on[i] - 0.06);
      tl.fromTo(b, post ? { scaleY: 0, transformOrigin: "50% 0%" } : { scaleX: 0, transformOrigin: "0% 50%" }, { ...(post ? { scaleY: 1 } : { scaleX: 1 }), duration: 0.3, ease: "power3.out" }, on[i] - 0.06);
    });
    // back into the row, and the gate on the road is drawn
    const shut = w("strokes") + 0.42, land = shut + 0.42;
    to(card, { x: 0, y: 0, scale: 1, opacity: 1 }, { x: dx, y: dy, scale: 0.13 }, shut, 0.5, "power3.in");
    to(card, { opacity: 1 }, { opacity: 0 }, shut + 0.42, 0.1);
    tl.fromTo($(".K-d-cgate"), { opacity: 0, scale: 1.5, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.8)" }, land);
    tl.fromTo($("#s08-sg"), { opacity: 0, scale: 0.3, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(1.9)" }, land + 0.12);
    to($("#s08-ring"), { opacity: 1 }, { opacity: 0 }, land + 0.12, 0.2);
    k.counter(land + 0.12, "DRAWN AS A GATE, OF 2", 1, 0.6);
    // the shore is one dot among all that were waiting
    const far = w("thirteen") - 0.12;
    k.fade($("#s08-back"), far - 0.05, 0.15);
    to($("#s08-s"), { x: 0, y: 0, scale: 1 }, { x: +v.sx, y: +v.sy, scale: 0.018 }, far, 0.85, "power3.inOut");
    to($("#s08-s"), { opacity: 1 }, { opacity: 0 }, far + 0.72, 0.13);
    to($("#s08-fa"), { opacity: 1 }, { opacity: 0 }, far, 0.25);
    k.fade([$("#s08-fb"), $("#s08-cr")], far + 0.3, 0.35);
    k.fade($("#s08-w"), far + 0.05, 0.25);
    const dots = (key, at, spread, dur) => {
      const big = $$(`.plate-dots .K-${key} .big path`), rest = $$(`.plate-dots .K-${key} .rest path`);
      tl.fromTo(big, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none", stagger: spread / big.length }, at);
      tl.fromTo(rest, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none", stagger: (spread * 0.6) / rest.length }, at + spread * 0.4);
    };
    dots("a", far + 0.45, 1.9, 0.3);
    k.rise($("#s08-n1"), w("thirteen") + 0.1, { y: 14, dur: 0.45 });
    k.fade($("#s08-n1t"), w("thousand") - 0.1, 0.3);
    tl.fromTo($("#s08-here"), { opacity: 0, scale: 2.2, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.45, ease: "power3.out" }, far + 0.85);
    k.fade([$("#s08-me"), $("#s08-hl")], far + 1.0, 0.35);
    // not one record changed, and every one of them is drawn
    dots("b", w("not") - 0.1, 1.5, 0.25);
    to([$("#s08-n1"), $("#s08-n1t")], { opacity: 1 }, { opacity: 0 }, w("and") - 0.12, 0.22);
    k.fade([$("#s08-n2a"), $("#s08-n2"), $("#s08-n2b")], w("and") + 0.12, 0.3);
  },
  sfx(ctx) {
    const w = (x, n) => ctx.word(x, n);
    return [{ name: "page", at: w("added") - 0.05, vol: 0.16 }, { name: "whoosh", at: w("gate") - 0.35, vol: 0.14 }, ...["with", "drawing", "made", "five", "strokes"].map((x) => ({ name: "tick", at: w(x) - 0.03, vol: 0.24 })), { name: "seal", at: w("strokes") + 0.95, vol: 0.3 }, { name: "whoosh", at: w("thirteen") - 0.1, vol: 0.18 }, { name: "bell", at: w("not"), vol: 0.1 }];
  },
};
