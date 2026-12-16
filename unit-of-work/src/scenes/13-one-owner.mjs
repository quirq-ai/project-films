// 13 · Who writes it? Not the agent. One owner does, before any work starts. The slip folds out:
// the owner signs, and says what the job is worth ($4.00, the whitepaper's example; the test sets
// no price). Then the thing has a name.

import { shopCss, typeCss, ink } from "./_shop.mjs";
import { slipCss, slipTop, slipEnd, pen, writeWith } from "./_slip.mjs";
import { pair, book } from "./_pair.mjs";
import { withKit, pl } from "./_motion.mjs";

const LINE = 752, AT = [800, 1262, 1716];
const small = (s) => { // the slip, small
  const x = AT[0] - 46, y = LINE - 136, w = 92, h = 114;
  const r = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  s.face(r); s.stroke("a", r, true, 2.2);
  s.add("a", [[[x + 12, y + 16], [x + 62, y + 16]]], 2.2);
  for (const i of [0, 1, 2]) { const q = y + 34 + i * 25; s.stroke("b", [[x + 12, q], [x + 26, q], [x + 26, q + 14], [x + 12, q + 14]], true, 2.2); s.add("a", [[[x + 36, q + 8], [x + 78 - i * 8, q + 8]]], 1.8); }
};

export default {
  id: "13",
  css: `${shopCss("#s13")}${typeCss("#s13")}${slipCss("#s13")}
#s13 .ask { left: 730px; top: 210px; font-size: 92px; }
#s13 .wh { position: absolute; left: 732px; font: var(--display-w) 66px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s13 .wh u { position: absolute; left: -8px; right: -8px; top: 40px; height: 4px; background: var(--ink); transform-origin: 0 50%; }
#s13 .why { left: 1012px; font-size: 38px; white-space: nowrap; }
#s13 .name { position: absolute; left: 748px; top: 250px; font: var(--display-w) 190px/1 var(--display); color: var(--link); white-space: nowrap; }
#s13 .ghost { position: absolute; left: 130px; top: 580px; width: 520px; height: 272px; box-sizing: border-box; border: 2px dashed var(--con); border-top: 0; border-radius: 0 0 8px 8px; }
#s13 .brace path { stroke: var(--link); stroke-width: 4; }
#s13 .tl path { stroke: var(--ink); stroke-width: 2.6; }
#s13 .st { position: absolute; top: ${LINE + 24}px; width: 300px; text-align: center; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink); white-space: nowrap; }
#s13 .sm1 g:nth-child(1) { color: var(--link); }
#s13 .dotb { position: absolute; top: ${LINE - 11}px; width: 22px; height: 22px; border-radius: 50%; box-sizing: border-box; border: 3px solid var(--ink); background: var(--bg); }
#s13 .dotb.on { background: var(--link); border-color: var(--link); }`,
  html(ctx) {
    return `${ctx.fig(9, "THE OWNER SETS THE WORTH. THE TEST SETS NO PRICE: $4.00 IS OUR EXAMPLE")}
<div class="ghost" id="s13-gh"></div><div class="slip" id="s13-slip">${slipEnd("s13")}${slipTop("s13")}</div>
<div id="s13-talk"><div class="ttl ask" id="s13-ask">Who writes it?</div>
<div class="wh" id="s13-a" style="top:344px">the agent<u id="s13-u"></u></div><div class="note why" id="s13-a2" style="top:358px">it would be grading its own work</div>
<div class="wh" id="s13-o" style="top:446px;color:var(--link)">one owner</div><div class="note why" id="s13-o2" style="top:460px">here the shop: it wants the job, and pays</div></div>
<div class="name" id="s13-name" data-layout-allow-overlap>a unit of work</div>
<svg class="ink brace" viewBox="0 0 1920 1080"><path id="s13-br" pathLength="100" d="M668,208C690,208 692,222 692,246V318C692,342 700,352 720,352C700,352 692,362 692,386V812C692,838 690,850 668,850"/></svg>
<svg class="ink tl" viewBox="0 0 1920 1080"><path id="s13-l1" pathLength="100" d="M740,${LINE}H1796"/><path id="s13-l2" pathLength="100" d="M1784,${LINE - 9}L1797,${LINE}L1784,${LINE + 9}"/></svg>
<svg class="ink" viewBox="0 0 1920 1080" id="s13-i1">${ink(small)}</svg>
<svg class="ink" viewBox="0 0 1920 1080" id="s13-i2">${ink((s) => pair(s, AT[1] - 152, LINE - 26, 0.27, false, false))}</svg>
<svg class="ink" viewBox="0 0 1920 1080" id="s13-i3">${ink((s) => book(s, AT[2] - 84, LINE - 26, 0.56))}</svg>
${AT.map((x, i) => `<div class="dotb${i ? "" : " on"}" id="s13-d${i}" style="left:${x - 11}px"></div><div class="st" id="s13-t${i}" style="left:${x - 150}px${i ? "" : ";color:var(--link)"}">${["WRITTEN", "WORK STARTS", "CHECKED"][i]}</div>`).join("")}
${pen("s13-pen")}`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.fade($(".fig"), S + 0.1, 0.5);
    // the slip stays from frame 12; its empty lower half waits until the owner comes
    k.rise($("#s13-ask"), S + 0.15, { y: 24, dur: 0.6 });
    // the line of time waits from the start
    k.draw([$("#s13-l1")], S + 0.4, 1.1, 0); k.draw([$("#s13-l2")], S + 1.4, 0.3, 0);
    k.fade([$("#s13-d0"), $("#s13-d1"), $("#s13-d2")], S + 0.9, 0.4);
    k.fade([$("#s13-t1"), $("#s13-t2")], S + 1.1, 0.4);
    k.draw($$("#s13-i2 path"), S + 0.8, 0.5, 0.5); k.draw($$("#s13-i3 path"), S + 1.1, 0.5, 0.5);
    // not the agent
    k.rise($("#s13-a"), w("Not") - 0.1, { y: 14, dur: 0.4 });
    k.strike($("#s13-u"), w("agent") + 0.2, 0.3);
    k.rise($("#s13-a2"), w("would") - 0.2, { y: 12, dur: 0.5 });
    // one owner
    k.rise($("#s13-o"), w("One") - 0.1, { y: 14, dur: 0.4 });
    k.rise($("#s13-o2"), w("does") - 0.25, { y: 12, dur: 0.5 });
    tl.fromTo($("#s13-h2"), { y: -274, clipPath: "inset(274px -60px -90px -60px)" }, { y: 0, clipPath: "inset(0px -60px -90px -60px)", duration: 0.55, ease: "power3.out" }, w("One") - 0.25);
    tl.fromTo($("#s13-gh"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none" }, w("One") + 0.15);
    k.draw($$("#s13-i1 path"), w("before") - 0.15, 0.5, 0.3);
    k.fade($("#s13-t0"), w("before") + 0.05, 0.3);
    H.writeWith(tl, $("#s13-pen"), [{ el: $("#s13-ow"), at: w("owner") + 0.1, dur: 0.6 }, { el: $("#s13-wo"), at: w("job") - 0.1, dur: 0.65 }], k);
    k.fade($("#s13-eg"), w("worth") - 0.1, 0.3); k.fade($("#s13-on"), w("worth") + 0.05, 0.3);
    // and now it has a name
    const n = w("what", 1) - 0.2;
    tl.fromTo($("#s13-talk"), { opacity: 1, y: 0 }, { opacity: 0, y: -18, duration: 0.3, ease: "power2.in" }, n);
    k.draw([$("#s13-br")], w("what", 1) - 0.1, 0.65, 0);
    k.rise($("#s13-name"), w("makes") - 0.05, { y: 30, dur: 0.6 });
  }, { writeWith }),
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("agent") + 0.2, vol: 0.2 },
      { name: "page", at: ctx.word("One") - 0.2, vol: 0.22 },
      { name: "pencil", at: ctx.word("owner") + 0.1, vol: 0.26 }, { name: "pencil", at: ctx.word("job") - 0.1, vol: 0.24 },
      { name: "seal", at: ctx.word("unit"), vol: 0.22 },
    ];
  },
};
