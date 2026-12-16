// 16 · A boat on the rocks. Fig. 10. That night, seen from the sea: no light in the tower, a small
// boat on the rocks, its skipper pointing at the lamp. Two accounts stand beside it, and they do not
// agree: what the skipper says, and what the three kept lines say. Boat and skipper are an EXAMPLE.

import { minute, paperCss, stub, ov, motion } from "./_paper.mjs";
import { EDGE } from "./_shore.mjs";
import { SEA, spots } from "../../assets/plates/src/tower-geo.mjs";

const L = spots(SEA.tower).lamp, [sx, sy] = SEA.skipper, hand = [sx - 60, sy - 104], X = 1206;

export default {
  id: "16",
  css: `${paperCss("#s16")}
#s16 .see { stroke: var(--link); stroke-width: 2.6; stroke-dasharray: 3 11; }
#s16 .ring { stroke: var(--link); stroke-width: 3.4; stroke-dasharray: 100 110; }
#s16 .ov text.hd { font-size: 21px; font-weight: 600; letter-spacing: 4px; fill: var(--muted); }
#s16 .ov text.say { font-family: var(--display); font-weight: var(--display-w); font-size: 104px; }
#s16 .wait { stroke: var(--ink2); stroke-width: 2; stroke-dasharray: 8 9; opacity: .5; }
#s16 .cut { stroke: var(--line); stroke-width: 2; }
#s16 .ne { stroke: var(--link); stroke-width: 8; stroke-dasharray: 100 110; }
#s16 .neb { fill: var(--bg); stroke: none; }
`,
  html(ctx) {
    return `${ctx.fig(10, "EXAMPLE: THE BOAT AND ITS SKIPPER ARE MADE UP")}
<div class="pw">${ctx.plate("sea")}
${ov(`<defs><clipPath id="s16-cp"><rect id="s16-cr" x="${hand[0]}" y="0" width="0" height="900"/></clipPath></defs>
<g clip-path="url(#s16-cp)"><path class="see" d="M${hand[0]} ${hand[1]}L${L[0] + 62} ${L[1] + 18}"/></g>
<path class="ring" id="s16-ri" pathLength="100" d="M${L[0] - 56} ${L[1]}a56 56 0 1 1 112 0a56 56 0 1 1 -112 0"/>
<text class="hd" id="s16-h1" x="${X}" y="176">THE SKIPPER SAYS</text>
<rect class="wait" id="s16-w1" x="${X}" y="204" width="488" height="214" rx="4"/>
<text class="say" id="s16-s1" data-layout-allow-overlap x="${X - 4}" y="296">“the lamp</text><text class="say" id="s16-s2" x="${X + 34}" y="396">was dark”</text>
<path class="cut" id="s16-cu" d="M${X} 476H1712"/>
<g id="s16-ng"><rect class="neb" x="${X + 190}" y="436" width="108" height="80"/><path class="ne" id="s16-n1" pathLength="100" d="M${X + 210} 462h68"/><path class="ne" id="s16-n2" pathLength="100" d="M${X + 210} 490h68"/><path class="ne" id="s16-n3" pathLength="100" d="M${X + 262} 440l-36 72"/></g>
<text class="hd" id="s16-h2" x="${X}" y="560">THE THREE LINES SAY</text>
${stub({ id: "s16-c", x: X, y: 634, s: 1.46, lines: minute("07:59"), edge: EDGE })}`)}</div>`;
  },
  motion: motion(function ($, w) {
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.drawPlate($(".plate-svg"), S - 0.55, 2.8, { mainSpread: 0.45, detSpread: 0.4 });
    k.fade([$("#s16-h1"), $("#s16-w1"), $("#s16-cu"), $("#s16-h2")], S + 0.15, 0.4);
    k.rise([$("#s16-c-m")], S + 0.15, { y: 24, dur: 0.5 });
    // what the skipper says, and where they look
    const at = (x, n) => w(x, n) - S, cr = $("#s16-cr"), go = at("lamp") - 0.25, x0 = +cr.getAttribute("x"), ring = at("dark") - 0.2;
    k.rise([$("#s16-s1")], w("lamp") - 0.15, { y: 18, dur: 0.45 });
    k.rise([$("#s16-s2")], w("was", 1) - 0.1, { y: 18, dur: 0.45 });
    tl.to($("#s16-w1"), { opacity: 0, duration: 0.3, ease: "none" }, w("lamp") - 0.2);
    const line = $("#s16-c-p0l0"), lit = at("lamp", 1) - 0.1;
    clock((t) => {
      const p = out(t, go, ring), W = 900 * p;
      cr.setAttribute("x", (x0 - W).toFixed(1));
      cr.setAttribute("width", W.toFixed(1));
      line.classList.toggle("on", t > lit);
    });
    k.draw([$("#s16-ri")], S + ring, 0.6, 0);
    // two accounts that cannot both be about the same moment
    k.draw([$("#s16-n1"), $("#s16-n2"), $("#s16-n3")], w("lit") + 0.1, 0.3, 0.1);
    k.fade([$("#s16-ng")], w("lit") + 0.05, 0.1);
  }),
  sfx(ctx) {
    return [
      { name: "whoosh", at: ctx.word("ran"), vol: 0.12 },
      { name: "lock", at: ctx.word("rocks") - 0.02, vol: 0.28 },
      { name: "tick", at: ctx.word("dark"), vol: 0.16 },
      { name: "seal", at: ctx.word("lit"), vol: 0.2 },
    ];
  },
};
