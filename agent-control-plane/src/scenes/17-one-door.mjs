// 17 · Dawn. The whole picture once more, by day and in its place: one app, one door, and a room for
// each agent. "It doesn't." lands where the core stood, the door opens on its words, and every
// translator talks in its agent's own shape. Then the picture steps back for the closing row.

import { withKit } from "./_motion.mjs";
import { AGENT, STRIP, room } from "../../assets/plates/src/geo.mjs";
import { A } from "../../assets/plates/src/figures.mjs";
import { KINDS, boxesHtml, leafHtml, mapCss, platesHtml, railHtml, roomNames, routesHtml, slipCss, slipHtml } from "./_map.mjs";
import { ON_TABLE, panelCss } from "./_panel.mjs";
import { closeCss, closeHtml } from "./_close.mjs";

const ALL = [0, 1, 2, 3, 4], T0 = ON_TABLE;
const eye = (i) => A.eyes.map(([x, y]) => [AGENT.x + AGENT.s * x, room(i).floor - 314 * AGENT.s + AGENT.s * y]);
const MID = STRIP.x + STRIP.w / 2, Y = (i) => room(i).top + 84;
const times = (x, y, r) => `<path d="M${x - r * 0.8} ${y - r * 0.8}L${x + r * 0.8} ${y + r * 0.8}M${x + r * 0.8} ${y - r * 0.8}L${x - r * 0.8} ${y + r * 0.8}" pathLength="100"/>`;
const shape = (i) => (KINDS[i] ?? times)(MID, Y(i), 21);

export default {
  id: "17",
  css: `${mapCss("#s17")}${slipCss("#s17")}${panelCss("#s17")}
#s17 .world { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: 960px 160px; }
#s17 .eyes circle { fill: var(--link); }
#s17 .talk .ln { stroke: var(--ink2); stroke-width: 2; stroke-dasharray: 100 110; }
#s17 .talk g > * { stroke: var(--link); stroke-width: 4; stroke-linejoin: round; stroke-linecap: round; stroke-dasharray: 100 110; }
#s17 .ask { position: absolute; left: 30px; top: 30px; font: italic var(--serif-w) 45px/54px var(--serif); color: var(--ink2); white-space: nowrap; }
#s17 .no { position: absolute; left: 26px; top: 168px; font: var(--display-w) 126px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s17 .r2 { position: absolute; left: 30px; right: 30px; top: 322px; height: 3px; border-radius: 2px; background: var(--link); transform-origin: 0 50%; }
#s17 .so { position: absolute; left: 30px; font: italic var(--serif-w) 41px/1.2 var(--serif); color: var(--ink); white-space: nowrap; padding-right: 8px; }
${closeCss("#s17")}`,
  html(ctx) {
    return `<div class="world" id="s17-world">
<div class="map core">${ctx.plate("core")}</div>${boxesHtml("s17-boxes")}${railHtml("ONE APP", "s17-rail")}
<div class="map rooms" id="s17-rooms">${ctx.plate("rooms")}</div>
<svg class="over eyes">${ALL.slice(0, 4).map((i) => `<g id="s17-eyes${i}">${eye(i).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join("")}</g>`).join("")}</svg>
<svg class="over talk">${ALL.map((i) => `<path class="ln" id="s17-ln${i}" d="M${STRIP.x} ${Y(i)}H${MID - 40}M${MID + 40} ${Y(i)}H${STRIP.x + STRIP.w}" pathLength="100"/><g id="s17-k${i}">${shape(i)}</g>`).join("")}</svg>
${routesHtml("s17", ALL)}
<div class="map front">${ctx.plate("front")}</div>
${platesHtml("s17", 5)}${roomNames("s17", 4)}
${leafHtml("s17-leaf")}
<div class="pn" id="s17-pn" style="left:${T0.x}px;top:${T0.y}px;width:${T0.w}px;height:${T0.h}px">
<div class="ask" id="s17-ask">How can one app<br>talk to four agents?</div><div class="no" id="s17-no">It doesn't.</div><div class="r2" id="s17-r2"></div>
<div class="so" id="s17-a" style="top:346px">It knows one door,</div><div class="so" id="s17-b" style="top:395px">and behind it, every agent</div><div class="so" id="s17-c" style="top:444px">has its own translator.</div></div>
${slipHtml("s17", ["calculator"])}
</div>
${closeHtml("s17")}`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const all = [0, 1, 2, 3, 4], K = (n) => $$("#s17-rooms .K-" + n);
    tl.fromTo(K("fill4"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    tl.fromTo($("#s17-world"), { scale: 1.03 }, { scale: 1, duration: 1.1, ease: "power3.out" }, S);
    // so how can one app talk to four agents?
    tl.fromTo($("#s17-rail"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("one") - 0.1);
    [0, 1, 2, 3].forEach((i) => k.pop($("#s17-eyes" + i), w("four") - 0.1 + i * 0.12, { from: 0.4, dur: 0.35 }));
    // it doesn't
    const n = w("doesn't");
    tl.fromTo($("#s17-pn"), { opacity: 0, y: 44 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, w("It") - 0.4);
    tl.fromTo($("#s17-rail"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, w("It") - 0.35);
    k.rise($("#s17-no"), n - 0.14, { y: 22, dur: 0.45 });
    // it knows one door
    const d = w("one", 1);
    tl.fromTo($("#s17-r2"), { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "expo.inOut" }, w("knows") - 0.25);
    H.wipe($("#s17-a"), w("knows") - 0.1, 0.7);
    H.door($("#s17-leaf"), d - 0.1, 0);
    // and behind it, every agent has its own translator
    H.wipe($("#s17-b"), w("behind") - 0.15, 1.0); H.wipe($("#s17-c"), w("has") - 0.05, 1.0);
    all.forEach((i) => {
      H.route($("#s17-way" + i), w("behind") + (4 - i) * 0.1, 0.4);
      k.draw([$("#s17-ln" + i)], w("every") + 0.1 + i * 0.1, 0.4, 0);
      k.draw($$("#s17-k" + i + " > *"), w("has") + i * 0.12, 0.45, 0);
    });
    // the picture steps back, and the closing row
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s17-world"), { scale: 1 }, { scale: 0.7, duration: 1.15, ease: "power3.inOut", immediateRender: false }, end - 0.75);
    k.rise($("#s17-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s17-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s17-credit"), end + 0.8, { y: 12, dur: 0.8 });
  }),
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("doesn't") - 0.02, vol: 0.28 }, { name: "lock", at: ctx.word("one", 1) - 0.05, vol: 0.28 },
      { name: "pencil", at: ctx.word("behind"), vol: 0.18 }, { name: "whoosh", at: ctx.word("translator") + 0.35, vol: 0.12 },
    ];
  },
};
