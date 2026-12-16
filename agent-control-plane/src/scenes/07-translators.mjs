// 07 · A card can't hold a conversation. The cards shrink to name plates; behind them each agent
// stands in a room of its own and talks its own way. So at the near end of every room a translator
// sits down: code that can talk to that one agent.

import { withKit } from "./_motion.mjs";
import { PLATES, STRIP, room } from "../../assets/plates/src/geo.mjs";
import { boxesHtml, FOLDERS, mapCss, platesHtml, railHtml, roomKinds, roomNames, slipCss, slipHtml, stripCss } from "./_map.mjs";
import { CARD } from "./06-cards.mjs";

const TALK = [
  '{"type": "user", "message": {"role": "user", ...}}',
  '{"id":3,"method":"turn/start","params":{...}}',
  'POST /v1/chat/completions {"model": "hermes-agent", ...}',
  'POST /v1/chat/completions {"model": "openclaw/default", ...}',
];
const four = [0, 1, 2, 3];
const BIG = four.map((i) => [CARD.x, CARD.y + i * (CARD.h + CARD.gap), CARD.w, CARD.h]);
const MID = [136, 83, 94, 118]; // the middle of each name on its card in frame 06, from the card's edge

export default {
  id: "07",
  css: `${mapCss("#s07")}${slipCss("#s07")}${stripCss("#s07")}
#s07 .front .K:not([class*="K-p"]) { display: none; }
#s07 .rooms .K-t4, #s07 .rooms .K-t4d, #s07 .rooms .K-a4, #s07 .rooms .K-a4d, #s07 .rooms .K-a4c { display: none; }
#s07 .morph rect { stroke: var(--ink); stroke-width: 2; fill: var(--surface); }
#s07 .st { height: 46px; padding: 8px 13px 0; font-size: 18px; width: auto; min-width: 560px; }
#s07 .seat { stroke: color-mix(in oklab, var(--ink) 45%, transparent); stroke-width: 2; stroke-dasharray: 7 7; }
#s07 .arr path { stroke: var(--link); stroke-width: 3.4; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 100 110; }
#s07 .rk { letter-spacing: 0.4px; font-size: 18px; font-weight: 600; color: var(--ink); }
#s07 .np { z-index: 3; }`,
  html(ctx) {
    const y = (i) => room(i).top + 66;
    return `${ctx.fig(ctx.seg.fig, "A TRANSLATOR EACH")}
<div class="map">${ctx.plate("core")}</div>${boxesHtml("s07-boxes")}${railHtml("THE CORE")}
<div class="map rooms" id="s07-rooms">${ctx.plate("rooms")}</div>
<svg class="over morph">${four.map((i) => `<rect id="s07-m${i}" x="${PLATES[i].x}" y="${PLATES[i].y}" width="${PLATES[i].w}" height="${PLATES[i].h}" rx="6"/>`).join("")}</svg>
<div class="map front" id="s07-front">${ctx.plate("front")}</div>
${platesHtml("s07")}
<svg class="over">${four.map((i) => `<rect class="seat" id="s07-seat${i}" x="816" y="${room(i).top + 22}" width="128" height="${room(i).floor - room(i).top - 24}" rx="8"/>`).join("")}</svg>
${four.map((i) => `<div class="st" id="s07-st${i}" style="top:${y(i)}px">${ctx.esc(TALK[i])}</div>`).join("")}
${roomNames("s07")}${roomKinds("s07", FOLDERS.slice(0, 4).map((f) => `adapters/${f}/`))}
<svg class="over arr">${four.map((i) => { const b = room(i).top + 27; return `<path id="s07-go${i}" d="M1238 ${b}H1496M1486 ${b - 8}L1497 ${b}L1486 ${b + 8}" pathLength="100"/><path id="s07-ba${i}" d="M1496 ${b}H1238M1248 ${b - 8}L1237 ${b}L1248 ${b + 8}" pathLength="100"/>`; }).join("")}</svg>
${slipHtml("s07")}`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const four = [0, 1, 2, 3];
    // the cards shrink to name plates
    four.forEach((i) => {
      const r = $("#s07-m" + i), P = G.PLATES[i], B = G.BIG[i], o = { p: 0 }, to = [P.x, P.y, P.w, P.h];
      const set = () => ["x", "y", "width", "height"].forEach((n, j) => r.setAttribute(n, B[j] + (to[j] - B[j]) * o.p));
      set();
      tl.fromTo(o, { p: 0 }, { p: 1, duration: 0.75, ease: "power3.inOut", onUpdate: set }, S + 0.04 + i * 0.05);
      tl.fromTo($("#s07-np" + i), { x: B[0] + G.MID[i] - P.x - P.w / 2, y: B[1] + 58 - P.y - P.h / 2, scale: 2 }, { x: 0, y: 0, scale: 1, duration: 0.75, ease: "power3.inOut" }, S + 0.04 + i * 0.05);
    });
    tl.fromTo($("#s07-front"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, S + 0.95);
    // each agent in a room of its own, and the way it talks
    H.on(["shell"], S + 0.35, 0.6, 0.5); H.on(["shelld", "fill4"], S + 0.6, 0.5, 0.4);
    H.on(["a0", "a1", "a2", "a3"], S + 0.6, 0.5, 0.7); H.on(["a0d", "a1d", "a2d", "a3d"], S + 0.9, 0.4, 0.5);
    four.forEach((i) => {
      k.fade($("#s07-rn" + i), S + 0.9 + i * 0.08, 0.35);
      H.wipe($("#s07-st" + i), w("conversation") - 0.25 + i * 0.13, 0.5, true);
      k.fade($("#s07-seat" + i), w("though") - 0.05 + i * 0.07, 0.3);
      tl.fromTo($("#s07-seat" + i), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, w("translator") - 0.1 + i * 0.1);
    });
    // a translator sits down in each
    H.on(["t0", "t1", "t2", "t3"], w("also") + 0.1, 0.45, 0.6); H.on(["t0d", "t1d", "t2d", "t3d"], w("translator") - 0.15, 0.4, 0.4);
    four.forEach((i) => H.wipe($("#s07-rk" + i), w("code") - 0.1 + i * 0.1, 0.4));
    // that can talk to that one agent
    four.forEach((i) => { k.draw([$("#s07-go" + i)], w("talk") - 0.05 + i * 0.08, 0.35, 0); k.draw([$("#s07-ba" + i)], w("talk") + 0.4 + i * 0.08, 0.35, 0); });
  }, { BIG, MID }),
  sfx(ctx) {
    return [
      { name: "whoosh", at: ctx.seg.start + 0.05, vol: 0.14 },
      { name: "keys", at: ctx.word("conversation") - 0.15, vol: 0.18 },
      { name: "pencil", at: ctx.word("translator") - 0.3, vol: 0.2 },
      { name: "keys", at: ctx.word("code") - 0.05, vol: 0.14 }, { name: "tick", at: ctx.word("talk"), vol: 0.16 }, { name: "tick", at: ctx.word("talk") + 0.42, vol: 0.16 },
    ];
  },
};
