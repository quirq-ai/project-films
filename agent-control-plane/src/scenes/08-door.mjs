// 08 · The core can't call a translator by name either. So the name goes with the question, as a
// label on a string. The front of the house is drawn, with its one door. The core brings the slip
// to it, the door opens, and the way leads up to the translator that fits.

import { withKit } from "./_motion.mjs";
import { PLATES, room } from "../../assets/plates/src/geo.mjs";
import { boxesHtml, FOLDERS, leafHtml, mapCss, minisHtml, platesHtml, railHtml, roomKinds, roomNames, routesHtml, slipCss, slipHtml } from "./_map.mjs";

const F = room(4).top;

export default {
  id: "08",
  css: `${mapCss("#s08")}${slipCss("#s08")}
#s08 .rooms .K-t4, #s08 .rooms .K-t4d, #s08 .rooms .K-a4, #s08 .rooms .K-a4d, #s08 .rooms .K-a4c { display: none; }
#s08 .rk { letter-spacing: 0.4px; font-size: 18px; font-weight: 600; color: var(--ink); }
#s08 .call path { stroke: var(--ink); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 100 110; }
#s08 .call .no { stroke: var(--link); stroke-width: 5; }
#s08 .shout { position: absolute; left: 612px; width: 200px; top: 694px; text-align: center; font: italic var(--serif-w) 37px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s08 .lit { position: absolute; left: 800px; top: ${room(0).top}px; width: 998px; height: ${room(0).floor - room(0).top}px; background: color-mix(in oklab, var(--link) 13%, transparent); }
#s08 .ring { position: absolute; left: ${PLATES[0].x - 5}px; top: ${PLATES[0].y - 5}px; width: ${PLATES[0].w + 10}px; height: ${PLATES[0].h + 10}px; border: 3.4px solid var(--link); border-radius: 9px; box-sizing: border-box; }
#s08 .ck { position: absolute; left: 836px; top: ${F + 14}px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
#s08 .cl { position: absolute; left: 836px; font: 500 23px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s08 .cl b { font-weight: 700; color: var(--link); }`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "ONE DOOR")}
<div class="lit" id="s08-lit"></div>
<div class="map">${ctx.plate("core")}</div>${boxesHtml("s08-boxes")}${railHtml("THE CORE")}
<div class="map rooms" id="s08-rooms">${ctx.plate("rooms")}</div>
${routesHtml("s08", [0])}
<div class="map front" id="s08-front">${ctx.plate("front")}</div>
${leafHtml("s08-leaf")}
${platesHtml("s08")}<div class="ring" id="s08-ring"></div>
${roomNames("s08")}${roomKinds("s08", FOLDERS.slice(0, 4).map((f) => `adapters/${f}/`))}
<svg class="over call" id="s08-call"><path id="s08-arr" d="M606 668H806M792 658L807 668L792 678" pathLength="100"/><path class="no" id="s08-no" d="M676 648L716 688M716 648L676 688" pathLength="100"/></svg>
<div class="shout" id="s08-shout">OpenClaw!</div>
${minisHtml("s08", [0])}
<div class="ck" id="s08-ck">HOW THE DOOR FINDS IT: THE LABEL IS PART OF THE FOLDER'S NAME</div>
<div class="cl" id="s08-c1" style="top:${F + 48}px">services.cowork_agent.adapters.<b>{agent}</b>.{capability}</div>
<div class="cl" id="s08-c2" style="top:${F + 84}px">services.cowork_agent.adapters.<b>claude_code</b>.runtime</div>
${slipHtml("s08", ["claude_code"])}`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const slip = $("#s08-slip"), tag = $("#s08-tag-claude_code");
    tl.fromTo($("#s08-lit"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, w("fits") - 0.25);
    // the core calls a translator by its name. That is not allowed
    k.draw([$("#s08-arr")], S + 0.15, 0.6, 0);
    k.rise($("#s08-shout"), w("call") - 0.35, { y: 10, dur: 0.35 });
    k.draw([$("#s08-no")], w("by") - 0.05, 0.4, 0, "power2.out");
    tl.fromTo([$("#s08-call"), $("#s08-shout")], { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, w("So") - 0.15);
    // so the name comes off its plate and is tied to the question
    k.pop($("#s08-ring"), w("name", 1) - 0.1, { from: 1.12, dur: 0.35 });
    tl.fromTo($("#s08-ring"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, w("question"));
    const dx = G.PLATES[0].x + 72 - (G.SLIP.x + G.SLIP.tag[0] + G.SLIP.tag[2] / 2), dy = G.PLATES[0].y + 29 - (G.SLIP.y + G.SLIP.tag[1] + 21);
    tl.fromTo(tag, { opacity: 0, x: dx, y: dy, scale: 0.9 }, { opacity: 1, x: dx, y: dy, scale: 0.9, duration: 0.2, ease: "none" }, w("name", 1));
    tl.fromTo(tag, { x: dx, y: dy, scale: 0.9, rotation: 0 }, { x: 0, y: 0, scale: 1, rotation: 0, duration: 1.35, ease: "power2.inOut", immediateRender: false }, w("travels") + 0.05);
    k.draw([$("#s08-string")], w("as") - 0.05, 0.4, 0);
    tl.fromTo(tag, { rotation: 0 }, { rotation: 9, duration: 0.16, ease: "power2.out", immediateRender: false }, w("label") - 0.1);
    tl.fromTo(tag, { rotation: 9 }, { rotation: 0, duration: 0.7, ease: "elastic.out(1, 0.4)", immediateRender: false }, w("label") + 0.06);
    // the front of the house, with one door in it
    H.on(["front"], w("the", 3) - 0.1, 0.6, 0.3); H.on(["frontd"], w("core", 1) - 0.1, 0.5, 0.8);
    H.on(["case", "cased"], w("takes") - 0.1, 0.5, 0.3);
    k.fade($$("#s08-front .K-way"), w("one") - 0.1, 0.2);
    tl.fromTo($("#s08-leaf"), { opacity: 0, scale: 1.1 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)" }, w("one") - 0.12);
    // both go to it, and it opens on the translator that fits
    H.goIn(slip, w("door") + 0.1, 0.75, true);
    H.door($("#s08-leaf"), w("it") - 0.1, 0);
    H.route($("#s08-way0"), w("opens") + 0.25, 0.55);
    H.land($("#s08-mini0"), w("translator", 1) - 0.1);
    k.rise($("#s08-ck"), w("it") - 0.1, { y: 8, dur: 0.4 });
    H.wipe($("#s08-c1"), w("opens") - 0.05, 0.5);
    H.wipe($("#s08-c2"), w("translator", 1), 0.5);
  }),
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("by"), vol: 0.2 },
      { name: "page", at: ctx.word("travels"), vol: 0.16 }, { name: "seal", at: ctx.word("label") - 0.1, vol: 0.22 },
      { name: "pencil", at: ctx.word("the", 3), vol: 0.2 },
      { name: "lock", at: ctx.word("it") + 0.05, vol: 0.26 }, { name: "whoosh", at: ctx.word("opens") + 0.2, vol: 0.12 }, { name: "seal", at: ctx.word("translator", 1) + 0.25, vol: 0.18 },
    ];
  },
};
