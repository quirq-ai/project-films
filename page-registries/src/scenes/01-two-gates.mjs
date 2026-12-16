// 01 · Two gates by one shore. First the two of them as a visitor sees them, then the same two on
// the public map as it was on 16 December 2026: one is a small sign of a gate, the famous one is a
// plain shape. The landscape is a drawing and not to scale; the map is the real thing.

import { gateCss } from "./_gate.mjs";
import { kitCss } from "./_kit.mjs";
import { GATE, LAND, spot } from "../../assets/plates/src/gates-geo.mjs";

const L = { x: 110, y: 204 };
const at = (id) => { const [x, y] = spot(id); return `left:${L.x + x}px;top:${L.y + y}px;width:${GATE[id].w}px;height:${GATE[id].h}px`; };
// the map's picture: 2 screen pixels for one of its own, its corner at 800, 294 of the capture
const M = { x: 110, y: 204, w: 1700, h: 620 };
const on = (x, y) => [M.x + (x - 800) * 2, M.y + (y - 294) * 2];
const SIGN = on(1613, 364.6), SHAPE = on(883, 531), LENS = [1560, 640, 118];
const CARD = { famous: [156, 232], road: [1120, 232] };

export default {
  id: "01",
  css: `${gateCss("#s01")}${kitCss("#s01")}
#s01 .land { position: absolute; left: ${L.x}px; top: ${L.y}px; width: ${LAND.w}px; height: ${LAND.h}px; }
#s01 .g { position: absolute; transform-origin: 0 0; }
#s01 .nm { position: absolute; font: 500 21px/1 "JetBrains Mono", monospace; letter-spacing: 3.4px; color: var(--ink); white-space: nowrap; transform: translateX(-50%); }
#s01 .ap { position: absolute; left: 1010px; top: 306px; transform: translateX(-50%); text-align: center; font: 400 18px/1.5 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s01 .mount { left: ${M.x}px; top: ${M.y}px; width: ${M.w}px; height: ${M.h}px; }
#s01 .cd { position: absolute; width: 264px; height: 214px; background: var(--surface); border: 2px solid var(--ink); }
#s01 .cd b { position: absolute; left: 0; right: 0; bottom: 12px; text-align: center; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 1.2px; color: var(--ink); white-space: nowrap; }
#s01 .lens { position: absolute; left: ${LENS[0] - LENS[2]}px; top: ${LENS[1] - LENS[2]}px; width: ${LENS[2] * 2}px; height: ${LENS[2] * 2}px; border-radius: 50%; overflow: hidden; border: 4px solid var(--link); background: var(--surface); }
#s01 .lens img { position: absolute; left: -36px; top: -41px; width: 300px; height: 300px; display: block; }
#s01 .lk { stroke: var(--ink); stroke-width: 2; }
#s01 .cr { stroke: var(--link); stroke-width: 4; }
#s01 .chip { position: absolute; height: 42px; padding: 0 16px; display: flex; align-items: center; background: var(--surface); border: 2px solid var(--link); border-radius: 0; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--link); white-space: nowrap; }
#s01 .q { position: absolute; left: 640px; width: 260px; top: 250px; text-align: center; font: var(--display-w) 330px/1 var(--display); color: var(--ink); }
#s01 .src { position: absolute; top: 848px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const p = (d, cls, id) => `<path pathLength="100" class="${cls} dr" id="${id}" d="${d}"/>`;
    const circle = ([x, y], r) => `M${x - r},${y}A${r},${r} 0 1 1 ${x + r},${y}A${r},${r} 0 1 1 ${x - r},${y}`;
    const c = (id, x) => [CARD[id][0] + x, CARD[id][1] + 216];
    return `<div id="s01-map"><div class="mount" id="s01-mount"><div class="shot"><img src="${ctx.capture("map-two-gates.png")}" alt="" style="width:1700px;height:640px"></div></div>
<div class="src" id="s01-src" style="left:110px">OPENSTREETMAP, THE STANDARD MAP, 16 DEC 2026</div><div class="src" id="s01-cred" style="right:110px;letter-spacing:.6px">© OpenStreetMap contributors</div></div>
<div class="land" id="s01-land">${ctx.plate("gates-land")}</div>
<div class="ap" id="s01-ap">185 M APART<br>NOT TO SCALE</div>
<div class="cd" id="s01-c1" style="left:${CARD.famous[0]}px;top:${CARD.famous[1]}px"><b>THE FAMOUS GATE</b></div>
<div class="cd" id="s01-c2" style="left:${CARD.road[0]}px;top:${CARD.road[1]}px"><b>THE GATE ON THE ROAD</b></div>
<div class="g" id="s01-g1" style="${at("famous")}">${ctx.plate("gate-famous")}</div>
<div class="g" id="s01-g2" style="${at("road")}">${ctx.plate("gate-road")}</div>
<div class="nm" id="s01-n1" style="left:${L.x + LAND.famous[0]}px;top:244px">THE FAMOUS GATE</div>
<div class="nm" id="s01-n2" style="left:${L.x + LAND.road[0]}px;top:384px">THE GATE ON THE ROAD</div>
<svg class="over" viewBox="0 0 1920 1080">
${p(`M${c("famous", 132).join(",")}L${SHAPE[0] + 8},${SHAPE[1] - 104}`, "lk", "s01-l1")}
${p(`M${CARD.road[0] + 266},${CARD.road[1] + 108}L${SIGN[0] - 38},${SIGN[1] - 2}`, "lk", "s01-l2")}
${p(circle(SIGN, 34), "cr", "s01-r2")}${p(circle(SHAPE, 98), "cr", "s01-r1")}
${p(`M${SIGN[0] - 14},${SIGN[1] + 31}L${LENS[0] + LENS[2] * 0.72},${LENS[1] - LENS[2] * 0.72}`, "cr", "s01-l3")}
</svg>
<div class="lens" id="s01-lens"><img src="${ctx.capture("map-gate-sign.png")}" alt=""></div>
<div class="chip" id="s01-t2" style="right:${1920 - LENS[0] + LENS[2] + 16}px;top:${LENS[1] - 21}px">A SIGN FOR A GATE</div>
<div class="chip" id="s01-t1" style="left:${SHAPE[0] + 114}px;top:${SHAPE[1] - 21}px">A PLAIN SHAPE</div>
<div class="q" id="s01-q">?</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const land = $("#s01-land"), P = (s) => Array.from(land.querySelectorAll(s)).flatMap((g) => (/^(path|circle)$/i.test(g.tagName) ? [g] : Array.from(g.querySelectorAll("path,circle"))));
    // the two gates first, then what is round them, each on its word
    for (const [id, t, n] of [["#s01-g1", S + 0.1, 2.0], ["#s01-g2", S + 0.45, 1.6]]) {
      const g = $(id);
      k.draw(Array.from(g.querySelectorAll(".L-main path")), t, 0.8, n * 0.5);
      k.draw(Array.from(g.querySelectorAll(".L-det path")), t + 0.6, 0.7, n * 0.7, "power1.out");
    }
    k.draw(P(".h1, .h3"), S + 0.15, 1.1, 0.6);
    k.draw(P(".h2, .h4"), S + 0.9, 0.7, 1.5, "power1.out");
    k.draw(P(".L-main > path, .qw"), w("shore") - 0.75, 0.9, 0.5);
    k.draw(P(".pn, .nd"), w("shore") - 0.25, 0.6, 1.1, "power1.out");
    k.draw(P(".ro"), w("road") - 0.6, 0.8, 0.2);
    k.draw(P(".gd"), w("road") - 0.2, 0.6, 0.8, "power1.out");
    k.draw(P(".ln"), w("road") - 0.1, 0.7, 0.3);
    k.draw(P(".rg, .mi"), w("famous") + 0.1, 0.5, 1.0, "power1.out");
    k.draw(P(".se"), w("famous") + 0.3, 0.6, 1.0, "power1.out");
    k.rise($("#s01-ap"), w("same") - 0.1, { y: 10, dur: 0.5 });
    const out = w("We") - 0.12;
    // names: transform is used for the centring, so fade them only
    k.fade($("#s01-n2"), w("road") - 0.15, 0.4);
    k.fade($("#s01-n1"), w("famous") - 0.2, 0.35);
    // the same two on the public map
    tl.fromTo([$("#s01-n1"), $("#s01-n2"), $("#s01-ap")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, out);
    tl.fromTo(land, { opacity: 1 }, { opacity: 0, duration: 0.6, ease: "power1.inOut" }, out);
    tl.fromTo($("#s01-map"), { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power1.inOut" }, out + 0.1);
    tl.fromTo($("#s01-mount"), { scale: 1.03 }, { scale: 1, duration: 1.2, ease: "expo.out" }, out + 0.1);
    k.fade([$("#s01-c1"), $("#s01-c2")], out + 0.45, 0.35);
    tl.fromTo($("#s01-g1"), { x: 0, y: 0, scale: 1 }, { x: 156 + 14 - 272, y: 232 + 4 - 278, scale: 0.406, duration: 1.0, ease: "power3.inOut" }, out);
    tl.fromTo($("#s01-g2"), { x: 0, y: 0, scale: 1 }, { x: 1120 + 34 - 1265, y: 232 + 18 - 414, scale: 0.545, duration: 1.0, ease: "power3.inOut" }, out);
    k.draw([$("#s01-l1")], w("both") + 0.5, 0.5, 0);
    k.draw([$("#s01-l2")], w("both") + 0.75, 0.5, 0);
    // what the map drew
    k.draw([$("#s01-r2")], w("first") - 0.05, 0.5, 0);
    k.draw([$("#s01-l3")], w("drawn") - 0.15, 0.35, 0);
    tl.fromTo($("#s01-lens"), { opacity: 0, scale: 0.2, transformOrigin: "80% 10%" }, { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.4)" }, w("drawn") + 0.1);
    k.counter(w("drawn") + 0.1, "DRAWN AS A GATE, OF 2", 1, 0.6);
    k.rise($("#s01-t2"), w("gate") - 0.1, { y: 8, dur: 0.4 });
    k.draw([$("#s01-r1")], w("famous", 1), 0.7, 0);
    k.rise($("#s01-t1"), w("building") - 0.15, { y: 8, dur: 0.4 });
    tl.fromTo($("#s01-q"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, w("know") - 0.05);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.seg.start + 0.15, vol: 0.16 }, { name: "page", at: ctx.word("We") - 0.1, vol: 0.2 }, { name: "seal", at: ctx.word("drawn") + 0.1, vol: 0.2 }];
  },
};
