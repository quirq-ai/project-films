// 02 · The list isn't confused: it's one small file. The book opens and the six jobs are written in it. Three
// lamps light up one by one, each with a line to its row. Then the only pen, on its chain, and at the
// other end of the chain the one app that holds it, with the two screens that it is on.
import { at, p } from "../../assets/plates/src/kit.mjs";
import { BENCH2, BIG, SIGN } from "../../assets/plates/src/book-geo.mjs";
import { pageRows, rowY } from "../../assets/plates/src/close.mjs";
import { withKit } from "./_motion.mjs";
import { BENCHES, fig, sheetCss, stage } from "./_sheet.mjs";

const NAMES = ["poster", "map", "letters"], x1 = BIG.x - 108 * BIG.sx * BIG.s;
// from a row of the list to the lamp of the agent who has that job
const ENDS = NAMES.map((n, i) => ({ y0: rowY(BIG, i) + 1, x: BENCH2.x + 74, y: BENCH2.y[n] - 118 }));
const read = ENDS.map((e) => `M${x1 - 8} ${e.y0}C${x1 - 70} ${e.y0} ${e.x + 80} ${e.y} ${e.x} ${e.y}`);

export default {
  id: "02",
  css: `${sheetCss("#s02")}
#s02 .rd { stroke: var(--ink); stroke-width: 1.8; }
#s02 .dot { fill: var(--ink); stroke: none; }
#s02 .head { font-size: 17px; letter-spacing: 1.5px; }
#s02 .ru { position: absolute; left: 1040px; top: 214px; }
#s02 .ru .sm, #s02 .ru .say { position: static; }
#s02 .ru .say { font-size: 34px; color: var(--ink); margin-top: 6px; }`,
  html(ctx) {
    const yh = BIG.y - 138 * BIG.s + 41;
    return `${fig(ctx, 1, "THE LIST ITSELF", false)}
<div class="ttl" id="s02-t">One small file</div>
<div class="ru"><div class="sm" id="s02-u1">XO SPACE'S RULE FOR AGENTS</div><div class="say" id="s02-u2">"Read it if useful; never edit it"</div></div>
${stage(ctx, "book", "s02-sh", [...NAMES.flatMap(BENCHES), "book", pageRows("s02", BIG, "dppddd", { size: 28, left: 8, right: 20, dy: 9 }).join(""),
    `<text class="mono head" id="s02-fn" x="${x1 + 42}" y="${yh}">todos.json</text><text class="mono head" id="s02-by" x="${BIG.x - 42}" y="${yh}" text-anchor="end" font-weight="600">2,613 BYTES</text>`,
    ...read.map((d, i) => `<path class="rd" id="s02-l${i}" d="${d}"/>`),
    ...ENDS.map((e, i) => p(at(), `M${e.x + 12} ${e.y - 7}L${e.x} ${e.y}L${e.x + 12} ${e.y + 7}`, 1.8, "ar").replace("<path", `<path id="s02-ar${i}"`)),
    ...NAMES.map((n, i) => `<g id="s02-d${i}" opacity="0"><path class="dot" d="M-6 0A6 6 0 1 1 6 0A6 6 0 1 1 -6 0Z"/></g>`),
    "chain", "pen", "sign", "joins", "laptop", "phone"])}
<div class="sm" id="s02-a0" style="left:118px;top:290px">THREE AGENTS</div>
<div class="say" id="s02-nn" style="left:${SIGN.laptop[0] - 60}px;width:120px;text-align:center;top:${SIGN.laptop[1] + 54}px;font-size:26px">Nina's</div>
<div class="say" id="s02-nt" style="left:${SIGN.phone[0] - 60}px;width:120px;text-align:center;top:${SIGN.phone[1] + 62}px;font-size:26px">Tom's</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const NAMES = ["poster", "map", "letters"], each = [w("all"), w("three"), w("agents")].map((t, i) => Math.max(t - 0.1, w("all") - 0.1 + i * 0.42));
    H.on(["book"], 0.02, 0.8, 0.5);
    [0, 1, 2, 3, 4, 5].forEach((i) => k.fade($("#s02-r" + i), S + 0.4 + i * 0.12, 0.3));
    NAMES.forEach((n, i) => {
      H.on(["desk-" + n, "sheet-" + n, "art-" + n, "lamp-" + n], 0.3 + i * 0.12, 0.6, 0.3);
      tl.set([$(".K-cone-" + n), $(".K-rays-" + n)], { opacity: 0 }, S);
    });
    H.say("#s02-a0", 0.9);
    // one small file
    H.say("#s02-t", w("one") - 0.15);
    k.fade($("#s02-fn"), S + w("one"), 0.3);
    k.fade($("#s02-by"), S + w("small"), 0.3);
    // all three agents go by it: a line from the row to the lamp, and the lamp goes on
    NAMES.forEach((n, i) => {
      k.draw([$("#s02-l" + i)], S + each[i], 0.5, 0);
      k.fade($("#s02-ar" + i), S + each[i] + 0.42, 0.12);
      k.fade([$(".K-cone-" + n), $(".K-rays-" + n)], S + each[i] + 0.55, 0.2);
    });
    H.run((t) => NAMES.forEach((n, i) => {
      const a = each[i] + 0.05, u = H.s01(t, a, a + 0.5), q = H.alongPath($("#s02-l" + i), u), d = $("#s02-d" + i);
      d.setAttribute("transform", "translate(" + q[0].toFixed(1) + " " + q[1].toFixed(1) + ")");
      d.setAttribute("opacity", (H.l01(t, a, a + 0.08) * (1 - H.l01(t, a + 0.5, a + 0.6))).toFixed(2));
    }));
    // the pen, and who holds it
    H.say("#s02-u1", w("Only") - 0.1);
    H.say("#s02-u2", w("Only") + 0.1);
    H.on(["pen"], w("holds") - 0.05, 0.75, 0.3);
    H.on(["sign"], w("XO") - 0.35, 0.5, 0.2);
    H.on(["chain"], w("pen") + 0.15, 0.7, 0.7);
    H.on(["laptop", "phone", "joins"], w("app") - 0.15, 0.6, 0.3);
    H.say("#s02-nn", w("app") + 0.15);
    H.say("#s02-nt", w("app") + 0.3);
  }),
  sfx(ctx) {
    return [{ name: "page", at: ctx.seg.start + 0.1, vol: 0.2 }, { name: "pencil", at: ctx.word("holds"), vol: 0.18 }];
  },
};
