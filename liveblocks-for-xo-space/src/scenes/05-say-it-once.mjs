// 05 · First the wrong cure, at its true size: one screen that asks every second asks 600 times in ten quiet
// minutes, and hears nothing new 600 times. Then it's turned round. The 600 questions shrink to one arrow,
// from the file to a room, and when the file changes it is said once.
import { ME, at, dashD, dpoly, p, raw } from "../../assets/plates/src/kit.mjs";
import { book, laptop, mark, markAt, pawn, person, rows } from "../../assets/plates/src/parts.mjs";
import { sheet } from "./_board.mjs";
import { withKit } from "./_motion.mjs";
import { fig, sheetCss } from "./_sheet.mjs";

const K = (id, v, more = "") => `<g class="K" id="${id}"${more}>${v.flat(9).join("")}</g>`;
// the field: ten minutes, one under the other, sixty seconds wide
const F = { x: 452, y: 372, dx: 17.4, dy: 31, r: 5.2 };
const FL = 812, BK = [246, 704], ROOM = [958, 372, 842, 440];
const o = (x, y, r) => `M${(x - r).toFixed(1)} ${y}A${r} ${r} 0 1 1 ${(x + r).toFixed(1)} ${y}A${r} ${r} 0 1 1 ${(x - r).toFixed(1)} ${y}Z`;
const PEOPLE = [["", 1048], ["nina", 1188], ["", 1318], ["tom", 1448], ["", 1578], ["", 1708]];

export default {
  id: "05",
  css: `${sheetCss("#s05")}
#s05 .qs { stroke: var(--ink2); stroke-width: 1.3; }
#s05 .big { position: absolute; top: 706px; font: var(--display-w) 92px/1 var(--display); color: var(--ink); white-space: nowrap; font-variant-numeric: tabular-nums; }
#s05 .ar { stroke: var(--ink2); stroke-width: 1.6; }
#s05 .one { stroke: var(--link); }
#s05 .wave { stroke: var(--link); stroke-width: 3; }
#s05 .slip { fill: var(--surface); stroke: var(--link); stroke-width: 2; stroke-dasharray: none; }`,
  html(ctx) {
    const B = at(...BK, 1.18), [rx, ry, rw, rh] = ROOM;
    const field = Array.from({ length: 10 }, (_, m) => `<path class="qs" d="${Array.from({ length: 60 }, (_, s) => o(F.x + s * F.dx, F.y + m * F.dy, F.r)).join("")}"/>`).join("");
    const floorY = ry + rh;
    return `${fig(ctx, 3, "TEN QUIET MINUTES", false)}
<div class="ttl" id="s05-t1">Ask every second?</div><div class="ttl" id="s05-t2">Turn it round: say it once</div>
${sheet("s05-sh", `<defs><clipPath id="s05-cut"><path id="s05-cutp" d="M0 0H1V1H0Z"/></clipPath><clipPath id="s05-grow"><rect id="s05-growr" x="410" y="540" width="0" height="40"/></clipPath></defs>
${K("s05-bk", [book(B), rows(B), ..."pppddd".split("").map((c, i) => (i ? mark(B, ...markAt(i), 4.6, c) : []))])}
<g class="K" id="s05-m0">${mark(B, ...markAt(0), 4.6, "p").join("")}</g><g class="K" id="s05-m1" opacity="0">${mark(B, ...markAt(0), 4.6, "d").join("")}</g>
${K("s05-st", [p(ME, `M${BK[0] - 144} ${BK[1] + 10}L${BK[0] + 144} ${BK[1] + 10}L${BK[0] + 128} ${BK[1] + 28}L${BK[0] - 128} ${BK[1] + 28}Z`, 2, "bg"), p(ME, `M${BK[0] - 15} ${BK[1] + 28}L${BK[0] - 15} ${FL}M${BK[0] + 15} ${BK[1] + 28}L${BK[0] + 15} ${FL}M${BK[0] - 60} ${FL}L${BK[0] + 60} ${FL}`, 2)])}
${K("s05-lp", [laptop(at(1656, 640, 1.24), "pppddd")])}
<g id="s05-ask"><path class="ar" id="s05-a1" d="M1560 560C1530 530 1520 520 1498 512"/><path class="ar" id="s05-a2" d="M442 520C420 528 404 540 392 560M406 553L392 560L392 544"/></g>
<g id="s05-fld" clip-path="url(#s05-cut)">${field}</g>
<g class="pr" id="s05-room">${dpoly(ME, [[rx, ry], [rx + rw, ry], [rx + rw, floorY], [rx, floorY]], 2.8, "", true, 13, 7.5)}${dpoly(ME, [[rx + 12, floorY - 1], [rx + 12, ry + 12], [rx + rw - 12, ry + 12], [rx + rw - 12, floorY - 1]], 1.5, "", false, 9, 6)}</g>
${PEOPLE.map(([who, x], i) => `<g class="K${who ? "" : " pr"}" id="s05-p${i}">${(who ? person(at(x, FL, 1.28), who) : pawn(at(x, FL, 1.28))).join("")}</g>`).join("")}
<g id="s05-arrow" class="pr"><path class="no" id="s05-one" d="M416 560L936 560" stroke="none"/><g clip-path="url(#s05-grow)"><path class="one" stroke-width="3" d="${dashD([[416, 560], [934, 560]], 13, 8)}"/></g><path class="one" id="s05-tip" stroke-width="3" d="M918 546L940 560L918 574"/></g>
<g id="s05-slip" opacity="0"><path class="slip" d="M-17 -20L17 -20L17 20L-17 20Z"/><path class="slip" d="M-8 -8L8 -8M-8 0L8 0M-8 8L4 8"/></g>
<path class="wave" id="s05-w" d="${dashD([[rx + 34, ry + 46], [rx + rw - 34, ry + 46]], 13, 8)}" opacity="0"/>${raw(PEOPLE.map(([, x]) => `M${x} ${ry + 46}L${x} ${ry + 78}M${x - 8} ${ry + 69}L${x} ${ry + 78}L${x + 8} ${ry + 69}`).join(""), 2.4, "wave").replace("<path", '<path id="s05-wv" opacity="0"')}`)}
<div class="sm" id="s05-f1" style="left:${F.x - 6}px;top:322px">ONE SCREEN, ASKING EVERY SECOND. EACH ROW IS A MINUTE.</div>
<div class="big" id="s05-n" style="left:${F.x - 6}px"><span id="s05-c">0</span> questions</div>
<div class="big" id="s05-z" style="left:1010px">0 news</div>
<div class="say" id="s05-fl" style="left:${BK[0] - 80}px;width:160px;text-align:center;top:500px">the file</div>
<div class="say b" id="s05-rl" style="left:${rx}px;width:${rw}px;text-align:center;top:322px;font-size:34px">one room, for everyone who's watching</div>
<div class="say b" id="s05-once" style="left:560px;width:240px;text-align:center;top:494px;font-size:46px">once</div>
<div class="say" id="s05-when" style="left:430px;width:500px;text-align:center;top:590px">when the file changes</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const ask = w("every") - 0.1, full = w("nothing") - 0.1, turn = w("turn") - 0.1, F = G.F;
    H.on(["#s05-bk", "#s05-st", "#s05-m0"], 0.02, 0.7, 0.4);
    H.on(["#s05-lp"], 0.2, 0.6, 0.3);
    H.say("#s05-fl", 0.5);
    H.say("#s05-t1", w("ask") - 0.2);
    H.say("#s05-f1", 0.4);
    k.draw([$("#s05-a1"), $("#s05-a2")], S + 0.6, 0.5, 0.2);
    H.say("#s05-n", 0.5);
    H.say("#s05-z", 0.6);
    // the questions: slowly at first, so that one can be seen, then faster and faster
    const cut = $("#s05-cutp"), num = $("#s05-c"), fld = $("#s05-fld"), slip = $("#s05-slip"), one = $("#s05-one");
    const said = w("changes") + 0.1, there = w("once") - 0.05;
    H.run((t) => {
      const u = H.l01(t, ask, full), n = t >= full ? 600 : Math.floor(600 * Math.pow(u, 2.2)), m = Math.floor(n / 60), s = n % 60, x0 = F.x - F.dx / 2, W = 60 * F.dx, y0 = F.y - F.dy / 2;
      cut.setAttribute("d", "M" + x0 + " " + y0 + "H" + (x0 + W) + "V" + (y0 + m * F.dy) + "H" + x0 + "Z" + (s ? "M" + x0 + " " + (y0 + m * F.dy) + "h" + (s * F.dx) + "v" + F.dy + "h" + -(s * F.dx) + "Z" : ""));
      num.textContent = String(n);
      // turned round: the field folds into one line, where the arrow will be
      const q = H.s01(t, turn, turn + 0.6);
      fld.setAttribute("transform", "translate(0 " + (560 * q).toFixed(1) + ") scale(1 " + (1 - q * 0.985).toFixed(4) + ")");
      fld.setAttribute("opacity", (1 - H.l01(t, turn + 0.35, turn + 0.62)).toFixed(2));
      $("#s05-growr").setAttribute("width", (530 * H.s01(t, turn + 0.45, turn + 1)).toFixed(1));
      const a = H.s01(t, said, there), p = H.alongPath(one, a);
      slip.setAttribute("transform", "translate(" + p[0].toFixed(1) + " " + p[1].toFixed(1) + ")");
      slip.setAttribute("opacity", (H.l01(t, said, said + 0.1) * (1 - H.l01(t, there, there + 0.12))).toFixed(2));
    });
    // turn it round
    H.dim([$("#s05-t1"), $("#s05-f1"), $("#s05-n"), $("#s05-z"), $("#s05-ask")], 1, 0, turn - 0.05, 0.3);
    H.dim($("#s05-lp"), 1, 0, turn + 0.1, 0.3);
    H.say("#s05-t2", turn + 0.2);
    k.draw([$("#s05-tip")], S + turn + 0.95, 0.2, 0);
    // everyone who's watching, in one room
    [1, 3, 0, 2, 4, 5].forEach((i, j) => H.on(["#s05-p" + i], w("everyone") - 0.15 + j * 0.16, 0.5, 0.25));
    H.on(["#s05-room"], turn + 0.95, 0.75, 0.3);
    H.say("#s05-rl", w("one") - 0.1);
    // the file changes: it's said once, and everyone has it at the same moment
    H.say("#s05-when", w("when") - 0.1);
    tl.set($("#s05-m1"), { opacity: 1 }, S + w("changes"));
    tl.set($("#s05-m0"), { opacity: 0 }, S + w("changes"));
    H.say("#s05-once", w("say") - 0.05);
    k.fade([$("#s05-w")], S + there, 0.15);
    k.fade([$("#s05-wv")], S + there + 0.1, 0.15);
  }, { F }),
  sfx(ctx) {
    return [{ name: "keys", at: ctx.word("every") + 0.1, vol: 0.14 }, { name: "whoosh", at: ctx.word("turn"), vol: 0.14 }, { name: "bell", at: ctx.word("once") - 0.05, vol: 0.16 }];
  },
};
