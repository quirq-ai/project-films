// 01 · Three agents at their benches, each one a lamp over its work. Then two people, seen from behind, in
// front of their own screens: two real windows on XO Space's own page, pictured in the same second. Tom's
// says the poster is done, Nina's says it isn't. The five of them get a number each, and the question.
import { at, p, rbox } from "../../assets/plates/src/kit.mjs";
import { cone, desk, lamp, person, rays, work } from "../../assets/plates/src/parts.mjs";
import { sheet } from "./_board.mjs";
import { withKit } from "./_motion.mjs";
import { sheetCss } from "./_sheet.mjs";

// the strip of benches, at its place at the top
const FL = 436, S1 = 0.93, XS = [["poster", 936], ["map", 1112], ["letters", 1288]];
// the two windows: where they hang, and which part of the real page they show (in the page's own pixels)
const Z = 1.6, N = { x: 120, y: 474, w: 790, h: 398, px: 70, py: 396, img: 1280 }, M = { x: 1070, y: 474, w: 624, h: 398, px: 0, py: 420, img: 390 };
const row = (V, y, x0, x1) => ({ x: V.x + (x0 - V.px) * Z, y: V.y + (y - V.py) * Z, w: (x1 - x0) * Z });
const RN = row(N, 458, 84, 273), RT = row(M, 589, 19, 207);
const shot = (id, V, src) => `<div class="win" id="${id}" style="left:${V.x}px;top:${V.y}px;width:${V.w}px;height:${V.h}px"><img src="${src}" style="width:${V.img * Z}px;left:${-V.px * Z}px;top:${-V.py * Z}px" alt=""></div>`;
const ringD = (R) => rbox(at(), R.x, R.y - 27, R.w, 54, 14, 3.4, "rg");
const num = (id, n, x, y) => `<g id="${id}"><g class="nu" transform="translate(${x} ${y})"><circle r="17" fill="currentColor" stroke="none"/><text y="6.4" text-anchor="middle" font-size="19" class="mono" font-weight="600">${n}</text></g></g>`;

export default {
  id: "01",
  css: `${sheetCss("#s01")}
#s01 .win { position: absolute; overflow: hidden; border: 2.4px solid var(--ink); border-radius: 12px; background: var(--surface); box-shadow: 0 30px 60px -34px rgba(28,27,24,.5); }
#s01 .win img { position: absolute; display: block; }
#s01 .who { font-size: 36px; color: var(--ink); padding: 0 10px; background: color-mix(in oklab, var(--bg) 88%, transparent); border-radius: 8px; }
#s01 .ans { position: absolute; font: var(--display-w) 66px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s01 .rg { stroke: var(--ink); }
#s01 .own .ld { stroke: var(--ink); }
#s01 .nu text { fill: var(--bg); }
#s01 .ttl { line-height: 1.02; }
#s01 .sm { font-size: 17px; line-height: 1.45; }`,
  html(ctx) {
    const b = XS.map(([n, x]) => { const f = at(x, FL, S1), wk = work[n](f), g = (c, v) => `<g class="K ${c}">${v.flat(9).join("")}</g>`; return `<g id="s01-b-${n}">${g("cn", [cone(f)])}${g("ry", [rays(f)])}${g("dk", desk(f, `${n}-agent`, 16))}${g("sh", wk.sheet)}${g("ar", wk.art)}${g("lm", lamp(f))}</g>`; }).join("");
    const head = (who, x) => `<g class="K" id="s01-${who}">${person(at(x, 962, 1.56), who).join("")}</g>`;
    return `${`<div class="fig"><span>LOCAL RUN</span><i></i><span>THE MARKET AND THE NAMES ARE MADE UP</span></div>`}
<div class="ttl" id="s01-t1">Getting a night market ready</div>
<div class="ttl" id="s01-t2">How do you keep all five<br>on the same page?</div>
<div class="sm" id="s01-f" style="left:120px;top:352px">XO SPACE IS MADE FOR ONE PERSON ON ONE COMPUTER.<br>TWO WINDOWS STAND IN FOR TWO PEOPLE.</div>
${sheet("s01-ws", `<g id="s01-strip"><path class="K" stroke-width="2" d="M${XS[0][1] - 100} ${FL}L${XS[2][1] + 100} ${FL}" id="s01-fl"/>${b}</g>`)}
<div id="s01-wn">${shot("s01-win-n", N, ctx.capture("nina-laptop.png"))}</div>
<div id="s01-wt">${shot("s01-win-t", M, ctx.capture("tom-phone.png"))}</div>
${sheet("s01-pp", `<defs><clipPath id="s01-cut"><path d="M0 0H1920V871H0Z"/></clipPath></defs><g clip-path="url(#s01-cut)">${head("nina", 734)}${head("tom", 1608)}</g>${ringD(RN).replace("<path", '<path id="s01-rn"')}${ringD(RT).replace("<path", '<path id="s01-rt"')}
<path class="ld" id="s01-same" stroke-width="1.8" d="M${N.x + N.w + 12} 672L${M.x - 12} 672M${N.x + N.w + 22} 665L${N.x + N.w + 12} 672L${N.x + N.w + 22} 679M${M.x - 22} 665L${M.x - 12} 672L${M.x - 22} 679"/>
${num("s01-n1", 1, XS[0][1] + 20, FL - 274)}${num("s01-n2", 2, XS[1][1] + 20, FL - 274)}${num("s01-n3", 3, XS[2][1] + 20, FL - 274)}${num("s01-n4", 4, 798, 706)}${num("s01-n5", 5, 1660, 706)}`)}
<div class="say who" id="s01-nn" style="left:802px;top:812px">Nina</div><div class="say who" id="s01-nt" style="left:1456px;top:812px">Tom</div>
<div class="ans" id="s01-done" style="left:${RT.x + RT.w + 34}px;top:${RT.y - 41}px">done</div>
<div class="ans" id="s01-not" style="left:${RN.x + RN.w + 34}px;top:${RN.y - 41}px">not done</div>
<div class="sm" id="s01-sec" style="left:${N.x + N.w}px;width:${M.x - N.x - N.w}px;top:610px;text-align:center">THE SAME<br>SECOND</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const two = w("Two") - 0.15, strip = $("#s01-strip");
    // the benches, close by. Each lamp goes on as it is counted, and its work gets drawn in its light
    H.on(["#s01-fl"], 0.02, 0.5, 0);
    ["poster", "map", "letters"].forEach((n, i) => {
      const q = "#s01-b-" + n + " ", lit = w("Three") + i * 0.42;
      H.on([q + ".dk", q + ".lm", q + ".sh"], 0.04 + i * 0.1, 0.5, 0.25);
      k.fade([$(q + ".cn"), $(q + ".ry")], S + lit, 0.22);
      k.draw($$(q + ".ar path"), S + lit + 0.15, 0.7, 1.5);
    });
    H.say("#s01-t1", w("getting") - 0.35);
    // they step back, and the two people come in with a screen each
    H.run((t) => {
      const b = H.s01(t, two, two + 0.95), z = (1.72 + 0.04 * H.l01(t, 0, two)) * (1 - b) + b, x = -152 * (1 - b), y = (352 - 8 * H.l01(t, 0, two)) * (1 - b);
      strip.setAttribute("transform", "translate(" + (1112 + x).toFixed(2) + " " + (436 + y).toFixed(2) + ") scale(" + z.toFixed(4) + ") translate(-1112 -436)");
    });
    const inn = (els, at) => tl.fromTo(els, { opacity: 0, y: 70 }, { opacity: 1, y: 0, duration: 0.75, ease: "power3.out" }, S + at);
    inn([$("#s01-wn"), $("#s01-nina")], two + 0.4);
    inn([$("#s01-wt"), $("#s01-tom")], two + 0.62);
    H.say("#s01-nn", two + 0.95);
    H.say("#s01-nt", two + 1.15);
    H.say("#s01-f", w("watching") + 0.35);
    // two answers
    k.draw([$("#s01-rt")], S + w("says") - 0.05, 0.6, 0);
    H.say("#s01-done", w("done") - 0.12);
    k.draw([$("#s01-rn")], S + w("Nina's") + 0.05, 0.6, 0);
    H.say("#s01-sec", w("same") - 0.15);
    k.draw([$("#s01-same")], S + w("same"), 0.5, 0);
    H.say("#s01-not", w("isn't") - 0.12);
    // the question
    H.dim($("#s01-t1"), 1, 0, w("How") - 0.3, 0.25);
    H.say("#s01-t2", w("How") - 0.05);
    [1, 2, 3, 4, 5].forEach((i) => tl.fromTo($("#s01-n" + i), { opacity: 0 }, { opacity: 1, duration: 0.18, ease: "none" }, S + w("all") + (i - 1) * 0.14));
  }),
  sfx(ctx) {
    const t = ctx.word("Three");
    return [{ name: "pencil", at: ctx.seg.start + 0.05, vol: 0.18 }, ...[0, 1, 2].map((i) => ({ name: "tick", at: t + i * 0.42, vol: 0.16 })), { name: "page", at: ctx.word("Two") + 0.2, vol: 0.18 }, { name: "pencil", at: ctx.word("says"), vol: 0.14 }, { name: "pencil", at: ctx.word("Nina's") + 0.05, vol: 0.14 }];
  },
};
