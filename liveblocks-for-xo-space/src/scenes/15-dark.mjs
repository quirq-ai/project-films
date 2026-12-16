// 15 · The free minutes are over and the room goes dark. The lamps over the book and in the workshop stay lit,
// two jobs get done meanwhile, and the screens go back to asking by their own clocks. Then a new room, with an
// empty board, and the six rows come out of the book again, one by one (lab/out.txt, 6).
import { ME, at, dbox, dpoly, mono, p, r1 } from "../../assets/plates/src/kit.mjs";
import { markAt } from "../../assets/plates/src/parts.mjs";
import { BOOK, SCREENS } from "../../assets/plates/src/market-geo.mjs";
import { withKit } from "./_motion.mjs";
import { OFFICE, bookMarks, fig, partsOf, sheetCss, stage } from "./_sheet.mjs";
import { WA, WB, laterMark, noteBox, wideBoard, wideCss, wideWire } from "./_wide.mjs";
import { ASK } from "./06-a-proposal.mjs";

const [nx, ny] = SCREENS.clock.nina, [tx, ty] = SCREENS.clock.tom, B = at(BOOK.x, BOOK.y);
const sign = (id, words, w, x) => `<g class="pr" id="${id}"><path class="no bg" d="M${1398 - w / 2} 346H${1398 + w / 2}V384H${1398 - w / 2}Z"/>${dpoly(ME, [[1398 - w / 2 + 26, 331], [1398 - w / 2 + 26, 346]], 1.6, "", false, 5, 4)}${dpoly(ME, [[1398 + w / 2 - 26, 331], [1398 + w / 2 - 26, 346]], 1.6, "", false, 5, 4)}${dbox(ME, 1398 - w / 2, 346, w, 38, 2, "", 9, 5)}${mono(ME, 1398 + 0.8, 371, words, 18, { anchor: "middle", weight: 600, ls: 1.6 })}</g>`;
// the way of a row: up from its line in the book, and over to its place on the board
const FLY = Array.from({ length: 6 }, (_, i) => { const [, y] = B(...markAt(i)), q = WA.row(i); return `M${BOOK.x - 58} ${r1(y)}C${BOOK.x - 20} ${r1(y - 84)} 1010 ${r1(q - 34)} ${WB.x + 150} ${r1(q)}`; });
const hit = (id, i) => { const [x, y] = B(...markAt(i)); return `<path id="${id}" class="hit" stroke-width="3" d="M${r1(x - 88)} ${r1(y - 10)}L${r1(x + 12)} ${r1(y - 10)}L${r1(x + 12)} ${r1(y + 9)}L${r1(x - 88)} ${r1(y + 9)}Z"/>`; };
// the workshop in two sorts of parts: what can step back (fd), and the two lamps that stay lit, with their light
const FD = `<g class="fd">`, SHOP = [FD, "workshop", `</g>`, ...["poster", "map", "letters"].flatMap((n) => {
  const lamp = `lamp-${n}`, on = n !== "poster";
  return [`cone-${n}`, `rays-${n}`, FD, `desk-${n}`, `sheet-${n}`, `art-${n}`, on ? [] : lamp, `</g>`, on ? lamp : []];
})];

export default {
  id: "15",
  css: `${sheetCss("#s15")}${wideCss("#s15")}
#s15 .K-lamp-poster { --lit: 0; }
#s15 .ask { stroke: var(--ink2); stroke-width: 1.5; }
#s15 .dot { fill: var(--ink); stroke: none; }
#s15 .slip { fill: var(--surface); stroke: var(--ink); stroke-width: 1.6; }
#s15 .hit { stroke: var(--ink); }
#s15 .rowf .a { fill: var(--bg); stroke: var(--link); stroke-width: 1.6; stroke-dasharray: 6 4; }
#s15 .rowf .b { stroke: var(--link); stroke-width: 2; }
#s15 .rowf .c { fill: var(--link); stroke: none; }
#s15 #s15-cp span { padding: 2px 22px 6px; background: var(--bg); }
#s15 .sm { font-size: 17px; }`,
  html(ctx) {
    const h = partsOf(ctx, "market"), again = ["hall", "cords", "bulbs"].map((n) => h[n].replace(`class="K K-${n}"`, `class="K pr" id="s15-${n}2"`));
    return `${fig(ctx, 11, "THE FREE MINUTES ARE OVER")}
<div class="ttl" id="s15-t1">The room goes dark,</div><div class="ttl" id="s15-t2" style="top:262px">the work goes on</div>
${stage(ctx, "market", "s15-sh", ["floor", SHOP, OFFICE.slice(0, 4), "rows", bookMarks("s15-m", "dppddd"), laterMark("s15-d1", 1, "d"), laterMark("s15-d2", 2, "d"), hit("s15-x1", 1), hit("s15-x2", 2), "book-lamp", "chain", "pen",
    `<g id="s15-R1">`, "hall", "cords", "bulbs", wideBoard("s15", ["d", "p", "p", "d", "d", "d"]), wideWire("s15"), noteBox("s15"), sign("s15-sg", "0 MINUTES LEFT", 226), `</g>`,
    `<g id="s15-R2">`, ...again, wideBoard("s15n", ["d", "d", "d", "d", "d", "d"]), wideWire("s15n"), noteBox("s15n"), sign("s15-sg2", "A NEW ROOM", 176), `</g>`,
    `<g id="s15-SC">`, `<path class="ask" id="s15-an" d="${ASK.nina}"/><path class="ask" id="s15-at" d="${ASK.tom}"/>`, "screen-nina", "clock-nina", "screen-tom", "clock-tom",
    `<path class="hd" stroke-width="2.4" id="s15-hn" d="M${nx} ${ny}L${nx} ${ny - 19}"/><path class="hd" stroke-width="2.4" id="s15-ht" d="M${tx} ${ty}L${tx} ${ty - 19}"/>`,
    ["n", "t"].map((q) => `<g id="s15-o${q}" opacity="0"><path class="dot" d="M-6 0A6 6 0 1 1 6 0A6 6 0 1 1 -6 0Z"/></g><g id="s15-s${q}" opacity="0"><path class="slip" d="M-8 -10L8 -10L8 10L-8 10Z"/><path class="slip" d="M-4 -4L4 -4M-4 1L4 1"/></g>`).join(""), `</g>`, "sit-nina", "sit-tom",
    FLY.map((d, i) => `<path class="no" id="s15-w${i}" d="${d}" stroke="none"/><g class="rowf" id="s15-y${i}" opacity="0"><path class="a" d="M-44 -10L44 -10L44 10L-44 10Z"/><path class="b" d="M-34 0L16 0"/><path class="c" d="M24 0A6 6 0 1 1 36 0A6 6 0 1 1 24 0Z"/></g>`).join("")])}
<div class="say" id="s15-tr" style="left:701px;width:300px;top:262px;text-align:center;font-size:36px;color:var(--ink)">the truth</div>
<div class="say b" id="s15-cp" style="left:1094px;width:604px;top:508px;text-align:center;font-size:50px"><span>only a copy</span></div>
<div class="sm" id="s15-f1" style="left:120px;top:846px">TWO JOBS GET DONE MEANWHILE.</div>
<div class="sm b" id="s15-f2" style="left:1040px;top:846px;white-space:nowrap">WITHIN A SECOND, IN OUR OWN ROOM. LIVEBLOCKS WAS NOT RUN.</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const out = w("goes") - 0.1, dark = w("dark") - 0.05, both = w("both") - 0.25, neu = w("new") - 0.3, fill = w("fills") - 0.1, a1 = w("work") + 0.05, a2 = w("on") + 0.35;
    const seat = [$(".K-sit-nina"), $(".K-sit-tom")];
    // the whole sheet again, by night
    H.on(["floor", "workshop", "office", "hall"], 0.0, 0.6, 0.4);
    H.on(["desk-poster", "desk-map", "desk-letters", "stand", "book", "rows", "#s15-m", "book-lamp", "chain", "pen"], 0.1, 0.5, 0.25);
    H.on(["sheet-poster", "sheet-map", "sheet-letters", "art-poster", "art-map", "art-letters", "lamp-poster", "lamp-map", "lamp-letters", "cords", "bulbs"], 0.18, 0.5, 0.25);
    H.on(["#s15-b-fr"], 0.12, 0.5, 0.2);
    for (let i = 0; i < 6; i++) {
      H.on(["#s15-b-n" + i, "#s15-b-p" + i], 0.2 + i * 0.03, 0.35, 0.1);
      k.fade($("#s15-b-r" + i), S + 0.25 + i * 0.03, 0.3);
    }
    H.on(["sit-nina", "sit-tom", "#s15-w", "#s15-box", "#s15-sg"], 0.3, 0.45, 0.2);
    tl.set([$(".K-cone-poster"), $(".K-rays-poster")], { opacity: 0 }, S);
    k.fade([$(".K-cone-map"), $(".K-cone-letters"), $(".K-rays-map"), $(".K-rays-letters"), $(".K-cone-book")], S + 0.55, 0.35);
    H.say("#s15-t1", w("room") - 0.1);
    // dark: the lamps of the hall go out from left to right, and the hall is only an outline
    H.dim($("#s15-R1"), 1, 0.15, dark, 0.45, true);
    H.dim(seat, 1, 0.4, dark, 0.45);
    // the truth was never in there: the workshop steps back, but its lamps stay lit
    H.dim($$(".fd"), 1, 0.32, w("because"), 0.45, true);
    H.say("#s15-tr", w("truth") - 0.12);
    H.say("#s15-cp", w("never") - 0.1);
    H.dim($("#s15-cp"), 1, 0, both - 0.2, 0.25);
    // the agents work on
    H.dim($$(".fd"), 0.32, 1, w("agents") - 0.15, 0.35);
    H.say("#s15-t2", w("work") - 0.15);
    [["#s15-d1", "#s15-m1", "#s15-x1", a1], ["#s15-d2", "#s15-m2", "#s15-x2", a2]].forEach((q) => {
      tl.set($(q[0]), { opacity: 1 }, S + q[3]);
      tl.set($(q[1]), { opacity: 0 }, S + q[3]);
      k.draw([$(q[2])], S + q[3] - 0.1, 0.4, 0);
      H.dim($(q[2]), 1, 0, neu, 0.3);
    });
    H.say("#s15-f1", a1);
    // both screens go back to asking
    H.dim($("#s15-R1"), 0.15, 0, both, 0.3);
    H.dim(seat, 0.4, 1, both, 0.35);
    tl.fromTo($("#s15-SC"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, S + both);
    k.draw([$("#s15-at"), $("#s15-an")], S + both + 0.1, 0.55, 0.2);
    H.dim($("#s15-SC"), 1, 0, neu - 0.05, 0.25);
    // a new room, with an empty board
    H.on(["#s15-hall2"], neu, 0.7, 0.4);
    H.on(["#s15n-b-fr", "#s15-cords2", "#s15-bulbs2", "#s15-sg2", "#s15n-w", "#s15n-box"], neu + 0.2, 0.5, 0.25);
    for (let i = 0; i < 6; i++) H.on(["#s15n-b-p" + i], neu + 0.3 + i * 0.03, 0.3, 0.1);
    const bl = $$(".K-bulbs .lite"), b2 = $$("#s15-bulbs2 .lite"), D = 0.62, gap = 0.2;
    const asks = [["t", $("#s15-at"), w("go") - 0.1], ["n", $("#s15-an"), w("asking") - 0.35]].map((q) => ({ p: q[1], go: q[2], o: $("#s15-o" + q[0]), s: $("#s15-s" + q[0]) }));
    const fly = [0, 1, 2, 3, 4, 5].map((i) => ({ p: $("#s15-w" + i), f: $("#s15-y" + i), at: fill + i * gap }));
    fly.forEach((q, i) => {
      H.on(["#s15n-b-n" + i], q.at + D + 0.04, 0.2, 0);
      k.fade($("#s15n-b-r" + i), S + q.at + D - 0.05, 0.2);
    });
    H.run((t) => {
      bl.forEach((b, i) => b.style.setProperty("--bulbs", (1 - H.l01(t, out + i * 0.03, out + i * 0.03 + 0.12)).toFixed(2)));
      b2.forEach((b, i) => b.style.setProperty("--bulbs", H.l01(t, neu + 0.6 + i * 0.02, neu + 0.75 + i * 0.02).toFixed(2)));
      H.hand($("#s15-ht"), G.tx, G.ty, t - asks[0].go);
      H.hand($("#s15-hn"), G.nx, G.ny, t - asks[1].go);
      asks.forEach((q) => {
        const c = H.alongPath(q.p, H.s01(t, q.go, q.go + 0.45)), d = H.alongPath(q.p, 1 - H.s01(t, q.go + 0.5, q.go + 0.95));
        q.o.setAttribute("transform", "translate(" + c[0].toFixed(1) + " " + c[1].toFixed(1) + ")");
        q.o.setAttribute("opacity", (H.l01(t, q.go, q.go + 0.08) * (1 - H.l01(t, q.go + 0.42, q.go + 0.5))).toFixed(2));
        q.s.setAttribute("transform", "translate(" + d[0].toFixed(1) + " " + d[1].toFixed(1) + ")");
        q.s.setAttribute("opacity", (H.l01(t, q.go + 0.48, q.go + 0.56) * (1 - H.l01(t, q.go + 0.95, q.go + 1.05))).toFixed(2));
      });
      fly.forEach((q) => {
        const u = H.s01(t, q.at, q.at + D), c = H.alongPath(q.p, u);
        q.f.setAttribute("transform", "translate(" + c[0].toFixed(1) + " " + c[1].toFixed(1) + ") scale(" + (0.8 + 0.5 * u).toFixed(3) + ")");
        q.f.setAttribute("opacity", (H.l01(t, q.at, q.at + 0.12) * (1 - H.l01(t, q.at + D - 0.04, q.at + D + 0.1))).toFixed(2));
      });
    });
    H.say("#s15-f2", fill - 0.1);
  }, { nx, ny, tx, ty }),
  sfx(ctx) {
    return [{ name: "lock", at: ctx.word("dark"), vol: 0.16 }, { name: "pencil", at: ctx.word("work"), vol: 0.14 }, { name: "tick", at: ctx.word("go") - 0.1, vol: 0.14 }, { name: "tick", at: ctx.word("asking") - 0.35, vol: 0.14 }, { name: "page", at: ctx.word("fills"), vol: 0.14 }];
  },
};
