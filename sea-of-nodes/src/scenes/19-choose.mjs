// 19 · Nobody. Dawn. The question of frame 01 in the same type, and its answer. Under it the
// film in two halves: to the left the steps afloat with what each one needs; to the right two
// empty rows of places ("there wasn't one yet"), which fill only at the end, each in an order
// that is right. Then where to read more, and the credit.

import { act, between, cask, chain, chocks, float, layer, pl, place, thread, waves, worldCss } from "./_world.mjs";
import { closeCss, closeHtml } from "./_close.mjs";

const r = 29, P = { x: [372, 412, 19], y: [566, 412, 19], test: [246, 494, r], mul: [470, 494, r], add: [632, 506, r], ret: [786, 524, r] };
const AT = [1096, 1208, 1320, 1432], Y = [430, 540], ORDERS = [["test", "mul", "add", "ret"], ["mul", "test", "add", "ret"]];
const deck = Y.map((y) => `<path d="M${AT[0] - 62} ${y + r + 3}H${AT[3] + 62}" stroke-width="2.6"/><path d="M${AT[0] - 62} ${y + r + 10}H${AT[3] + 62}${Array.from({ length: 19 }, (_, i) => `M${AT[0] - 50 + i * 24.2} ${y + r + 3}v7`).join("")}" stroke-width="1.2"/>`).join("");

export default {
  id: "19",
  css: `${worldCss("#s19")}
#s19 .ask { position: absolute; left: 0; right: 0; top: 196px; text-align: center; font: var(--display-w) 104px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s19 .ask span { display: inline-block; }
#s19 .ask #s19-no { margin-left: 34px; }
#s19 .yet { position: absolute; left: 0; right: 0; top: 316px; text-align: center; font: italic var(--serif-w) 42px/1 var(--serif); color: var(--ink); }
#s19 .th { position: absolute; width: 800px; top: 604px; text-align: center; font: var(--display-w) 52px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s19 .sea2 path { stroke-dasharray: none; opacity: .3; stroke-width: 1.3; }
#s19 .deck path { stroke-dasharray: 100 110; }
#s19 .one { position: absolute; left: ${AT[3] + 84}px; font: italic var(--serif-w) 30px/1 var(--serif); color: var(--ink); white-space: nowrap; }
${closeCss("#s19")}`,
  html(ctx) {
    const row = (i) => ORDERS[i].map((k, j) => cask(`s19-o${i}${j}`, k, AT[j], Y[i], { r, chock: true })).join("");
    const empty = (i) => `<div id="s19-e${i}">${AT.map((x) => `<div class="b" style="left:${x}px;top:${Y[i]}px"><svg>${pl(place(r))}</svg></div>`).join("")}</div>`;
    return `<div class="ask"><span id="s19-ask">Who changed the order?</span><span id="s19-no">Nobody.</span></div>
<div class="yet" id="s19-yet">There wasn't one yet.</div>
<svg class="ly sea2" id="s19-sea" viewBox="0 0 1920 1080">${waves(150, 880, 404, 574, { seed: 8, hy: 250, dense: 0.75 }).join("")}</svg>
<div id="s19-needs">${layer(thread("s19-t1", P.add, P.mul, -3) + thread("s19-t2", P.mul, P.x, 0) + thread("s19-t3", P.mul, P.y, 0) + thread("s19-t4", P.test, P.x, 0) + thread("s19-t5", P.ret, P.add, 3) + chain("s19-k1", between(P.test, P.ret, { c1: [330, 600], c2: [640, 606], gap: 4 }), { size: 0.62 }))}
${float("s19-x", "x", ...P.x)}${float("s19-y", "y", ...P.y)}${["test", "mul", "add", "ret"].map((k) => cask("s19-" + k, k, ...P[k].slice(0, 2), { r, water: true })).join("")}</div>
${layer(deck, "s19-deck", "deck")}
${[0, 1].map((i) => empty(i) + row(i)).join("")}
<div class="one" id="s19-l0" style="top:${Y[0] - 14}px">one order</div><div class="one" id="s19-l1" style="top:${Y[1] - 14}px">another, as good</div>
<div class="th" id="s19-a" style="left:${516 - 400}px">Keep only what each step needs.</div>
<div class="th" id="s19-b" style="left:${1342 - 400}px">Choose the order at the end.</div>
${closeHtml("s19")}`;
  },
  motion: act((tl, S, T, k, seg, el, h) => {
    const { $, w } = h;
    // the steps afloat, and the empty rows, are there from the first second
    k.fade($("#s19-sea"), S + 0.05, 0.6);
    k.fade($("#s19-needs"), S + 0.1, 0.6);
    k.draw(Array.from(el.querySelectorAll("#s19-deck path")), S + 0.1, 0.7, 0.2, "power2.inOut");
    k.fade([$("#s19-e0"), $("#s19-e1")], S + 0.45, 0.5);
    h.bob(["test", "mul", "add", "ret", "x", "y"].map((id) => "#s19-" + id), 2.5);
    k.rise($("#s19-ask"), w("who") - 0.15, { y: 26, dur: 0.6 });
    k.rise($("#s19-no"), w("nobody") - 0.08, { y: 26, dur: 0.55 });
    k.rise($("#s19-yet"), w("there") - 0.05, { y: 12, dur: 0.5 });
    h.nudge([$("#s19-e0"), $("#s19-e1")], w("one") - 0.1, 1.02, 0.8);
    // keep only what each step needs
    k.rise($("#s19-a"), w("keep") - 0.1, { y: 16, dur: 0.5 });
    h.nudge(["t2", "t3", "t4", "t1", "t5"].map((id) => $("#s19-" + id)), w("needs") - 0.15, 1, 0.8);
    ["mul", "test", "add", "ret"].forEach((id, i) => h.nudge([$("#s19-" + id)], w("each") + i * 0.16, 1.14, 0.6));
    // the order is chosen last
    const drop = (i, at) => [0, 1, 2, 3].forEach((j) => tl.fromTo($(`#s19-o${i}${j}`), { opacity: 0, y: -34 }, { opacity: 1, y: 0, duration: 0.32, ease: "power3.in", force3D: false }, at + j * 0.13));
    [0, 1].forEach((i) => { const at = w(i ? "choose" : "order", i ? 0 : 1) - 0.1; drop(i, at); h.to([$("#s19-e" + i)], at + 0.3, 1, 0, 0.5); k.rise($("#s19-l" + i), at + 0.6, { y: 8, dur: 0.4 }); });
    k.rise($("#s19-b"), w("something") - 0.1, { y: 16, dur: 0.5 });
    k.counter(w("choose") + 0.2, "STEPS WITH NO PLACE", 0, 0.5);
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s19-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s19-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s19-credit"), end + 0.8, { y: 12, dur: 0.8 });
  }),
  sfx: (ctx) => [0, 1].flatMap((i) => [0, 1, 2, 3].map((j) => ({ name: "tick", at: ctx.word(i ? "choose" : "order", i ? 0 : 1) + 0.2 + j * 0.13, vol: 0.13 }))).concat([{ name: "seal", at: ctx.word("nobody") - 0.02, vol: 0.26 }]),
};
