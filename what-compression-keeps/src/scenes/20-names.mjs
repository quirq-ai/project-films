// 20 · When the names mislead. Fig. 13. Each name stands with its drawing, the fold and the tear, and
// with what it promised. Then each breaks it: the photograph loses its finest lines for good, so its
// fold turns into a tear, and the chat's summary leaves out the one line that still mattered.

import { P, paperCss, pack, stub, rag, clear, ov, motion } from "./_paper.mjs";

const XR = 872, EM = 0.34, EW = P.w * EM, edge = clear(rag(P.w, { seed: 5, amp: 14 }), 4);
const rule = [null, null, null];
// the chat, an invented one: who, what it says, where it stands
const chat = [["you", "fix the lamp page"], ["ai", 2], ["you", "never delete old logs"], ["ai", 3], ["you", "now tidy the server"]];
const CW = 396, ch = 58, CY = 276;
const bubbles = chat.map(((y) => ([who, t]) => { const h = who === "you" ? ch : 18 + t * 18, at = y; y += h + 15; return { who, t, y: at, h }; })(CY + 46));
const need = bubbles[2], SX = 1352, SW = 360, SY = 322;

export default {
  id: "20",
  css: `${paperCss("#s20")}
#s20 .ov text.nm { font-family: var(--display); font-weight: var(--display-w); font-size: 92px; }
#s20 .ov text.pr { font-family: var(--serif); font-style: italic; font-weight: var(--serif-w); font-size: 40px; fill: var(--ink2); }
#s20 .st { stroke: var(--link); stroke-width: 4; stroke-dasharray: 100 110; }
#s20 .mid { stroke: var(--line); stroke-width: 2; }
#s20 .ov text.hd { font-size: 20px; font-weight: 600; letter-spacing: 3.4px; fill: var(--muted); }
#s20 .ov text.hd.k { fill: var(--link); }
#s20 .ov text.sm { font-size: 19px; font-weight: 500; letter-spacing: 1.2px; fill: var(--ink2); }
#s20 .bub { fill: var(--surface); stroke: var(--ink2); stroke-width: 1.9; }
#s20 .bub.you { stroke: var(--ink); }
#s20 .wl { stroke: var(--ink2); stroke-width: 2.6; opacity: .6; }
#s20 .ov text.bt { font-size: 25px; font-weight: 500; }
#s20 .hot .bub { stroke: var(--link); stroke-width: 3; } #s20 .hot text.bt { fill: var(--link); font-weight: 700; }
#s20 .sum { fill: var(--surface); stroke: var(--ink); stroke-width: 2.6; }
#s20 .wait { stroke: var(--ink2); stroke-width: 2; stroke-dasharray: 8 9; opacity: .5; }
#s20 .ov text.st2 { font-family: var(--serif); font-weight: var(--serif-w); font-size: 34px; }
#s20 .ar { stroke: var(--ink); stroke-width: 3; stroke-dasharray: 100 110; } #s20 .ar.k { stroke: var(--link); stroke-width: 3.4; }
#s20 .hole { stroke: var(--link); stroke-width: 3; stroke-dasharray: 9 8; fill: color-mix(in oklab, var(--link) 10%, transparent); }
#s20 .ov text.hl { font-family: var(--serif); font-style: italic; font-weight: var(--serif-w); font-size: 36px; fill: var(--link); }
`,
  html(ctx) {
    const tear = (id, x) => stub({ id, x, y: 196 - P.h * EM, s: EM, lines: rule, holes: false, edge });
    const mx = XR + CW + 14;
    return `${ctx.fig(13, "TWO NAMES, AND WHAT THEY PROMISE")}
<div class="pw">${ctx.plate("names")}
${ov(`
<g id="s20-e1">${pack({ id: "s20-pk", x: -88, y: 196, h: 40, s: EM })}</g><g id="s20-e2">${tear("s20-t1", -88)}</g>
<text class="nm" id="s20-n1" x="${-88 + EW + 34}" y="194">compression</text><text class="pr" id="s20-p1" x="-88" y="250">promise: nothing is lost</text><path class="st" id="s20-x1" pathLength="100" d="M58 238H284"/>
<path class="mid" id="s20-mid" d="M800 120V786"/>
${tear("s20-t2", XR)}<text class="nm" id="s20-n2" x="${XR + EW + 34}" y="194">compaction</text><text class="pr" id="s20-p2" x="${XR}" y="250">promise: the newest is kept</text><path class="st" id="s20-x2" pathLength="100" d="M${XR + 144} 238H${XR + 426}"/>
<text class="hd k" id="s20-l1" x="-88" y="752">LOSSY: THE FINEST LINES ARE GONE</text>
<text class="hd" id="s20-h1" x="${XR}" y="${CY + 22}">EXAMPLE: A LONG CHAT</text><text class="hd" id="s20-h2" x="${SX}" y="${CY + 22}">ITS SUMMARY</text>
${bubbles.map((b, i) => `<g id="s20-b${i}"><rect class="bub ${b.who}" x="${b.who === "you" ? XR + 34 : XR}" y="${b.y}" width="${b.who === "you" ? CW - 34 : CW - 90}" height="${b.h}" rx="12"/>${b.who === "you" ? `<text class="bt" x="${XR + 54}" y="${b.y + 37}">${b.t}</text>` : Array.from({ length: b.t }, (_, j) => `<path class="wl" d="M${XR + 20} ${b.y + 18 + j * 18}h${[250, 214, 160][j]}"/>`).join("")}</g>`).join("")}
<g class="hot" id="s20-hot"><rect class="bub you" x="${XR + 34}" y="${need.y}" width="${CW - 34}" height="${need.h}" rx="12"/><text data-layout-allow-overlap class="bt" x="${XR + 54}" y="${need.y + 37}">${need.t}</text></g>
<rect class="wait" id="s20-w" x="${SX}" y="${SY}" width="${SW}" height="234" rx="12"/>
<path class="ar" id="s20-ar" pathLength="100" d="M${mx} ${SY + 40}H${SX - 14}m-16 -11l16 11l-16 11"/>
<g id="s20-sum"><rect class="sum" x="${SX}" y="${SY}" width="${SW}" height="234" rx="12"/><text class="st2" x="${SX + 26}" y="${SY + 58}">Fixed the lamp page.</text><text class="st2" x="${SX + 26}" y="${SY + 108}">Next: tidy the server.</text></g>
<rect class="hole" id="s20-ho" x="${SX + 20}" y="${SY + 140}" width="${SW - 40}" height="66" rx="6"/><text class="hl" id="s20-hl" x="${SX + SW / 2}" y="${SY + 184}" text-anchor="middle">old logs? not a word</text>
<path class="ar k" id="s20-a2" pathLength="100" d="M${mx} ${need.y + 29}H${SX + 17}"/>
<text class="sm" id="s20-s1" x="${SX}" y="${SY + 284}"><tspan>CLAUDE CODE </tspan><tspan letter-spacing="0.5">/compact</tspan></text><text class="sm" id="s20-s2" x="${SX}" y="${SY + 314}"><tspan>GEMINI CLI </tspan><tspan letter-spacing="0.5">/compress</tspan></text><text class="sm" id="s20-s3" x="${SX}" y="${SY + 344}">BOTH WRITE A SUMMARY</text>
<text class="sm" id="s20-s4" x="-88" y="834">A COMPUTER'S MEMORY IS COMPACTED TOO, BY MOVING THINGS TOGETHER: THERE, NOTHING IS DROPPED.</text>`)}</div>`;
  },
  motion: motion(function ($, w) {
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    const fine = [$(".K-fine"), $(".K-gfine")], glass = $(".K-glass");
    k.drawPlate($(".plate-svg"), S - 0.2, 1.8, { mainSpread: 0.35, detSpread: 0.35 });
    // the two names with their drawings, and what they promise
    k.rise([$("#s20-e1"), $("#s20-t2-m")], S + 0.1, { y: 12, dur: 0.4 });
    k.rise([$("#s20-n1"), $("#s20-n2")], w("names") - 0.25, { y: 18, dur: 0.45 });
    k.fade([$("#s20-mid")], S + 0.4, 0.4);
    k.rise([$("#s20-p1"), $("#s20-p2")], w("keep") - 0.2, { y: 10, dur: 0.4 });
    k.fade([$("#s20-h1"), $("#s20-h2"), $("#s20-w")], S + 0.5, 0.4);
    k.rise(bub().concat([]), S + 0.5, { y: 12, dur: 0.4, stagger: 0.07 });
    k.fade([$("#s20-s4")], w("promise") + 0.2, 0.5);
    // the photograph: what goes is small, and gone
    const at = (x, n) => w(x, n) - S, dr = at("dropping") - 0.1;
    clock((t) => {
      const on = ramp(t, 0.5, 1.2), off = 1 - ramp(t, dr, dr + 0.9);
      glass.style.opacity = on.toFixed(3);
      fine.forEach((e) => (e.style.opacity = (on * off).toFixed(3)));
      $("#s20-e1").style.visibility = t > dr + 0.35 ? "hidden" : "visible";
      $("#s20-e2").style.opacity = ramp(t, dr + 0.25, dr + 0.5).toFixed(3);
    });
    k.draw([$("#s20-x1")], w("dropping") + 0.1, 0.5, 0);
    k.rise([$("#s20-l1")], w("what") - 0.1, { y: 8, dur: 0.4 });
    // the chat: what goes may be the thing you need
    k.draw([$("#s20-ar")], w("compacts") - 0.1, 0.5, 0);
    k.rise([$("#s20-sum")], w("into") - 0.1, { y: 14, dur: 0.45 });
    k.rise([$("#s20-s1"), $("#s20-s2"), $("#s20-s3")], w("AI") - 0.1, { y: 8, dur: 0.4, stagger: 0.08 });
    k.fade([$("#s20-hot")], w("lose") - 0.15, 0.25);
    k.draw([$("#s20-a2")], w("lose") - 0.1, 0.5, 0);
    k.pop([$("#s20-ho")], w("lose") + 0.2, { from: 0.92, dur: 0.35 });
    k.rise([$("#s20-hl")], w("lose") + 0.3, { y: 8, dur: 0.35 });
    k.draw([$("#s20-x2")], w("lose") + 0.1, 0.5, 0);
    function bub() { return [0, 1, 2, 3, 4].map((i) => $("#s20-b" + i)); }
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("dropping"), vol: 0.26 },
      { name: "whoosh", at: ctx.word("into"), vol: 0.14 },
      { name: "tick", at: ctx.word("lose"), vol: 0.2 },
    ];
  },
};
