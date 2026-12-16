// 01 · Four agents in a row, one app under them. The same question goes to all four, and at each
// agent it has to be put in another way: the shape of its mouth, in front of it. Then the question
// of the film, with the app in the middle of it.

import { withKit } from "./_motion.mjs";
import { KINDS } from "./_map.mjs";
import { agentsCss, agentX, eyesHtml, mouthsHtml, namesOnAgents } from "./_agents.mjs";

const PORT = { y: 690, r: 25 }, APP = { x: 800, y: 786, w: 320, h: 92 };
const from = (i) => 872 + i * 58.6;
const foot = [PORT.r + 1, PORT.r * 0.92 + 1, PORT.r * 0.86 + 1, PORT.r * 1.26 + 1]; // each shape's lower edge
const wire = (i) => `M${from(i)} ${APP.y}C${from(i)} ${APP.y - 34} ${agentX[i]} ${PORT.y + 84} ${agentX[i]} ${PORT.y + foot[i]}`;

export default {
  id: "01",
  css: `${agentsCss("#s01")}
#s01 .wires path { stroke: var(--con); stroke-width: 2.4; stroke-dasharray: 100 110; }
#s01 .wires .on path { stroke: var(--link); stroke-width: 3.4; }
#s01 .up path { stroke: var(--link); stroke-width: 3.4; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#s01 .port circle, #s01 .port rect, #s01 .port polygon { stroke: var(--ink); stroke-width: 2.6; stroke-linejoin: round; fill: var(--surface); stroke-dasharray: 100 110; }
#s01 .ask { position: absolute; width: 60px; height: 44px; margin: -22px 0 0 -30px; display: grid; place-items: center; background: var(--surface); border: 2px solid var(--ink); border-radius: 3px; box-sizing: border-box; font: italic var(--serif-w) 32px/1 var(--serif); color: var(--ink); }
#s01 .fit { position: absolute; width: 60px; height: 60px; margin: -30px 0 0 -30px; display: grid; place-items: center; font: italic var(--serif-w) 33px/1 var(--serif); color: var(--link); }
#s01 .app { position: absolute; left: ${APP.x}px; top: ${APP.y}px; width: ${APP.w}px; height: ${APP.h}px; background: var(--surface); border: 2.4px solid var(--ink); border-radius: 12px; box-sizing: border-box; }
#s01 .app .bar { position: absolute; left: 0; right: 0; top: 0; height: 22px; border-bottom: 1.6px solid var(--line); }
#s01 .app .bar i { position: absolute; top: 7px; width: 8px; height: 8px; border-radius: 50%; border: 1.4px solid var(--ink2); box-sizing: border-box; }
#s01 .app .t { position: absolute; left: 0; right: 0; top: 33px; text-align: center; font: var(--display-w) 46px/1 var(--display); color: var(--ink); }
#s01 .you { position: absolute; left: 860px; width: 200px; top: ${APP.y + 14}px; text-align: center; font: italic var(--serif-w) 62px/1 var(--serif); color: var(--ink); }
#s01 .how { position: absolute; left: ${APP.x + APP.w + 44}px; top: ${APP.y + 18}px; font: italic var(--serif-w) 44px/1 var(--serif); color: var(--link); white-space: nowrap; }`,
  html(ctx) {
    const four = [0, 1, 2, 3];
    return `<div class="row" id="s01-row">${ctx.plate("agents")}</div>
${namesOnAgents("s01")}
${eyesHtml("s01")}
${mouthsHtml("s01")}
<svg class="over wires">${four.map((i) => `<path id="s01-w${i}" d="${wire(i)}" pathLength="100"/>`).join("")}<g class="on">${four.map((i) => `<path id="s01-on${i}" d="${wire(i)}" pathLength="100"/>`).join("")}</g></svg>
<svg class="over port">${four.map((i) => `<g id="s01-port${i}">${KINDS[i](agentX[i], PORT.y, PORT.r)}</g>`).join("")}</svg>
<svg class="over up">${four.map((i) => `<path id="s01-up${i}" d="M${agentX[i]} ${PORT.y - 34}V${PORT.y - 62}M${agentX[i] - 9} ${PORT.y - 52}L${agentX[i]} ${PORT.y - 62}L${agentX[i] + 9} ${PORT.y - 52}" pathLength="100"/>`).join("")}</svg>
${four.map((i) => `<div class="ask" id="s01-ask${i}" data-layout-allow-overlap style="left:${agentX[i]}px;top:${PORT.y}px">?</div><div class="fit" id="s01-fit${i}" data-layout-allow-overlap style="left:${agentX[i]}px;top:${PORT.y + (i === 2 ? 5 : 1)}px">?</div>`).join("")}
<div class="you" id="s01-you">You</div>
<div class="app" id="s01-app"><div class="bar"><i style="left:10px"></i><i style="left:24px"></i><i style="left:38px"></i></div><div class="t">One app</div></div>
<div class="how" id="s01-how">How can it talk to all four?</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    // the agents, one after another
    k.drawPlate($("#s01-row"), S, 5, { mainSpread: 0.22, detSpread: 0.26, acc: false });
    tl.fromTo($("#s01-row"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, S);
    [0, 1, 2, 3].forEach((i) => k.fade($("#s01-an" + i), w("four") + i * 0.26, 0.4));
    [0, 1, 2, 3].forEach((i) => k.fade($("#s01-eyes" + i), w("four") + 0.1 + i * 0.26, 0.3));
    // one question, the same for all: it waits in front of each
    const ask = w("ask");
    [0, 1, 2, 3].forEach((i) => {
      const dx = (872 + i * 58.6) - [330, 750, 1170, 1590][i];
      tl.fromTo($("#s01-ask" + i), { opacity: 0, x: dx, y: 120, scale: 0.6 }, { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.75, ease: "power3.out" }, ask - 0.1 + i * 0.1);
    });
    k.rise($("#s01-you"), w("You") - 0.1, { y: 14, dur: 0.45 });
    tl.fromTo($("#s01-you"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w("But") + 0.02);
    // but there is an app, and four ways to ask
    const app = w("app");
    tl.fromTo($("#s01-app"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, app - 0.25);
    k.draw([0, 1, 2, 3].map((i) => $("#s01-w" + i)), app + 0.2, 0.6, 0.2);
    const own = [w("each"), w("one") + 0.02, w("its"), w("own") + 0.06];
    own.forEach((t, i) => {
      k.draw($("#s01-mouth" + i), t - 0.1, 0.5, 0);
      k.draw($("#s01-port" + i), t + 0.1, 0.5, 0);
      k.fade($("#s01-port" + i), t + 0.1, 0.12);
      tl.fromTo($("#s01-ask" + i), { opacity: 1, scale: 1 }, { opacity: 0, scale: 0.55, duration: 0.3, ease: "power2.in", immediateRender: false }, t + 0.05);
      k.pop($("#s01-fit" + i), t + 0.3, { from: 0.4, dur: 0.4 });
      k.draw([$("#s01-up" + i)], t + 0.45, 0.4, 0);
    });
    // how can one app talk to all four?
    tl.fromTo($("#s01-app"), { scale: 1 }, { scale: 1.06, duration: 0.3, ease: "power2.out", immediateRender: false }, w("one", 1) - 0.05);
    tl.fromTo($("#s01-app"), { scale: 1.06 }, { scale: 1, duration: 0.5, ease: "power2.inOut", immediateRender: false }, w("one", 1) + 0.3);
    k.draw([0, 1, 2, 3].map((i) => $("#s01-on" + i)), w("talk", 0) - 0.05, 0.7, 0.35);
    k.rise($("#s01-how"), w("how") - 0.05, { y: 14, dur: 0.5 });
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("ask") - 0.05, vol: 0.2 },
      ...["each", "one", "its", "own"].map((x) => ({ name: "tick", at: ctx.word(x) + 0.3, vol: 0.16 })),
    ];
  },
};
