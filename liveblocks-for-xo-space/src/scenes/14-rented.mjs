// 14 · Night. The room would be rented, and a copy of the list would leave your computer. Then what it costs, true
// to scale: a string of lamps from Monday to Thursday, eight hours a day. One lamp is an hour for two people,
// 120 of the 3,000 free minutes. The twenty-fifth goes out on Thursday (Liveblocks' prices, 16 December 2026).
import { ME, at, dashC, dashD, dbox, dpoly, mono, p, points, r1, raw } from "../../assets/plates/src/kit.mjs";
import { person } from "../../assets/plates/src/parts.mjs";
import { sheet } from "./_board.mjs";
import { withKit } from "./_motion.mjs";
import { OFFICE, WORKSHOP, bookMarks, fig, sheetCss, stage } from "./_sheet.mjs";
import { noteBox, wideBoard, wideCss, wideWire } from "./_wide.mjs";

// the string: four days, eight sockets a day
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday"], X = 132, DW = 404, GAP = 12, TOP = 372, SAG = 62;
const span = (d) => { const x0 = X + d * (DW + GAP); return points(ME, `M${x0} ${TOP}Q${x0 + DW / 2} ${TOP + 2 * SAG} ${x0 + DW} ${TOP}`, 40); };
const bulb = (d, j) => { const x = X + d * (DW + GAP) + (DW / 8) * (j + 0.5), u = (j + 0.5) / 8; return [x, TOP + 4 * SAG * u * (1 - u)]; };
const COPY = "M792 640C850 560 930 636 980 630C1030 624 1051 610 1051 566";

export default {
  id: "14",
  css: `${sheetCss("#s14")}${wideCss("#s14")}
#s14 { --bulbs: 1; }
#s14 .yc { stroke: var(--ink2); stroke-width: 2; }
#s14 .yl { position: absolute; left: 132px; top: 283px; padding: 0 12px; background: var(--bg); font: 500 18px/1.5 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink); white-space: nowrap; }
#s14 .slip { fill: var(--surface); stroke: var(--link); stroke-width: 2; stroke-dasharray: 7 5; }
#s14 .sline { stroke: var(--link); stroke-width: 1.7; }
#s14 .cap { fill: var(--bg); }
#s14 .glow2 { fill: var(--link); opacity: .2; stroke: none; }
#s14 .on { fill: var(--link); stroke: none; }
#s14 .big { position: absolute; left: 114px; top: 207px; width: 240px; text-align: right; font: var(--display-w) 120px/1 var(--display); color: var(--ink); white-space: nowrap; font-variant-numeric: tabular-nums; }
#s14 .day { position: absolute; width: ${DW}px; text-align: center; top: 540px; font: italic var(--serif-w) 38px/1.16 var(--serif); color: var(--ink); white-space: nowrap; }
#s14 .sm { font-size: 17px; }`,
  html(ctx) {
    const lamps = DAYS.map((_, d) => Array.from({ length: 8 }, (_, j) => {
      const [x, y] = bulb(d, j), n = d * 8 + j, cap = p(ME, `M${r1(x - 5)} ${r1(y)}L${r1(x + 5)} ${r1(y)}L${r1(x + 6)} ${r1(y + 12)}L${r1(x - 6)} ${r1(y + 12)}Z`, 1.6, "cap");
      const ball = dashC(Array.from({ length: 49 }, (_, i) => [x + 15 * Math.cos((i / 48) * 2 * Math.PI), y + 27 + 15 * Math.sin((i / 48) * 2 * Math.PI)]), 6.4, 3.9);
      return `${cap}${raw(ball, 1.7)}${n < 25 ? `<g class="lt" id="s14-l${n}"><circle class="glow2" cx="${r1(x)}" cy="${r1(y + 27)}" r="27"/><circle class="on" cx="${r1(x)}" cy="${r1(y + 27)}" r="12"/></g>` : ""}`;
    }).join("")).join("");
    const cords = DAYS.map((_, d) => raw(dashC(span(d), 12, 6), 2.4) + p(ME, `M${X + d * (DW + GAP)} ${TOP}L${X + d * (DW + GAP)} ${TOP - 22}M${X + d * (DW + GAP) + DW} ${TOP}L${X + d * (DW + GAP) + DW} ${TOP - 22}`, 2)).join("");
    return `${fig(ctx, 10, "THE ROOM, RENTED")}
<div id="s14-A"><div class="ttl" id="s14-t">The room would be rented</div>
${stage(ctx, "market", "s14-sh", ["floor", WORKSHOP, OFFICE.slice(0, 4), "rows", bookMarks("s14-m", "dppddd"), "book-lamp", "chain", "pen", "hall", "cords", "bulbs",
    wideBoard("s14", ["d", "p", "p", "d", "d", "d"]), wideWire("s14"), noteBox("s14"), "sit-nina", "sit-tom",
    `<g class="pr" id="s14-sg"><path class="no bg" d="M1254 346L1542 346L1542 384L1254 384Z"/>${dpoly(ME, [[1280, 331], [1280, 346]], 1.6, "", false, 5, 4)}${dpoly(ME, [[1516, 331], [1516, 346]], 1.6, "", false, 5, 4)}${dbox(ME, 1254, 346, 288, 38, 2, "bg", 9, 5)}${mono(ME, 1270, 371, "RENTED", 18, { weight: 600, ls: 1.6 })}</g><g class="pr" id="s14-sl">${mono(ME, 1356, 371, "FROM LIVEBLOCKS", 18, { weight: 600, ls: 0.6 })}</g>`,
    `<path class="yc" id="s14-yc" d="M100 298L1012 298Q1022 298 1022 308L1022 822Q1022 832 1012 832L100 832Q90 832 90 822L90 308Q90 298 100 298Z"/>`,
    `<path class="no" id="s14-cp" d="${COPY}" stroke="none"/><g id="s14-slip" opacity="0"><path class="slip" d="M-18 -23L18 -23L18 23L-18 23Z"/><path class="sline" d="M-10 -14L10 -14M-10 -8L6 -8M-10 -2L8 -2M-10 4L4 4M-10 10L7 10M-10 16L2 16"/></g>`])}
<div class="yl" id="s14-yl">YOUR COMPUTER</div>
<div class="sm" id="s14-f1" style="left:92px;top:846px">OR BUILD YOUR OWN. FOR ONE PERSON, NO ROOM IS NEEDED.</div>
<div class="sm b" id="s14-f2" style="left:1040px;top:846px">THE COPY STAYS UNTIL THE ROOM IS DELETED.</div></div>
<div id="s14-B" class="pr"><div class="big"><span id="s14-c">3,000</span></div>
<div class="say" id="s14-h" style="left:378px;top:252px;font-size:36px;color:var(--ink)">free minutes left this month</div>
${sheet("s14-mt", `<g class="pr">${cords}${lamps}${raw(dashD([[560, 872], [1360, 872]], 13, 7.5), 2.4)}</g><g class="K" id="s14-n">${person(at(880, 872, 1.28), "nina").join("")}</g><g class="K" id="s14-o">${person(at(1030, 872, 1.28), "tom").join("")}</g><path class="K" id="s14-u" stroke-width="3" d="M1494 590L1660 590"/>`)}
${DAYS.map((d, i) => `<div class="day" id="s14-d${i}" style="left:${X + i * (DW + GAP)}px">${d}</div>`).join("")}
<div class="sm" id="s14-f3" style="left:120px;top:690px">ONE LAMP: AN HOUR FOR TWO,<br>120 MINUTES.</div>
<div class="sm" id="s14-f4" style="left:120px;top:772px">EIGHT HOURS A DAY IN A BUSY ROOM.<br>A QUIET ROOM STOPS COUNTING.</div>
<div class="sm" id="s14-f5" style="left:1440px;top:846px">PRICES READ ON 16 DEC 2026</div></div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const leave = w("copy") + 0.1, gone = w("computer") + 0.1, B = w("And") - 0.2, mon = w("Monday"), thu = w("Thursday");
    H.on(["floor", "workshop", "office", "hall"], 0.0, 0.7, 0.4);
    H.on(["desk-poster", "desk-map", "desk-letters", "stand", "book", "rows", "#s14-m", "book-lamp", "chain", "pen"], 0.15, 0.55, 0.25);
    H.on(["sheet-poster", "sheet-map", "sheet-letters", "art-poster", "art-map", "art-letters", "lamp-poster", "lamp-map", "lamp-letters", "cords", "bulbs"], 0.25, 0.5, 0.25);
    H.on(["#s14-b-fr"], 0.2, 0.5, 0.2);
    for (let i = 0; i < 6; i++) {
      H.on(["#s14-b-n" + i, "#s14-b-p" + i], 0.3 + i * 0.03, 0.35, 0.1);
      k.fade($("#s14-b-r" + i), S + 0.35 + i * 0.03, 0.3);
    }
    H.on(["sit-nina", "sit-tom", "#s14-w", "#s14-box"], 0.4, 0.5, 0.25);
    $(".K-lamp-poster").style.setProperty("--lit", "0");
    tl.set([$(".K-cone-poster"), $(".K-rays-poster")], { opacity: 0 }, S);
    k.fade([$(".K-cone-map"), $(".K-cone-letters"), $(".K-rays-map"), $(".K-rays-letters"), $(".K-cone-book")], S + 0.7, 0.35);
    H.say("#s14-t", w("room") - 0.1);
    H.on(["#s14-sg"], w("rented") - 0.3, 0.6, 0.2);
    k.fade($("#s14-sl"), S + w("from") - 0.05, 0.3);
    H.say("#s14-f1", w("Liveblocks") - 0.2);
    // a copy leaves
    k.draw([$("#s14-yc")], S + w("A", 1) - 0.3, 0.8, 0);
    k.fade($("#s14-yl"), S + w("A", 1) + 0.1, 0.3);
    H.say("#s14-f2", w("A", 1) - 0.1);
    const path = $("#s14-cp"), slip = $("#s14-slip"), num = $("#s14-c"), lamps = Array.from({ length: 25 }, (_, i) => $("#s14-l" + i));
    H.run((t) => {
      const q = H.alongPath(path, H.s01(t, leave + 0.45, gone));
      slip.setAttribute("transform", "translate(" + q[0].toFixed(1) + " " + q[1].toFixed(1) + ")");
      slip.setAttribute("opacity", H.l01(t, leave, leave + 0.3).toFixed(2));
      // the lamps go on one after another, and out, hour by hour
      const h = 24 * H.l01(t, mon, thu - 0.05) + H.l01(t, thu + 0.1, thu + 0.2), out = Math.floor(h + 1e-6);
      lamps.forEach((g, i) => {
        const on = H.l01(t, B + 0.35 + i * 0.03, B + 0.55 + i * 0.03), off = i < 24 ? mon + ((thu - 0.05 - mon) * (i + 1)) / 24 : thu + 0.2;
        g.setAttribute("opacity", (on * (1 - H.l01(t, off - 0.1, off))).toFixed(2));
      });
      num.textContent = (3000 - 120 * out).toLocaleString("en-US");
    });
    // what it costs
    H.dim($("#s14-A"), 1, 0, B, 0.35);
    k.fade($("#s14-B"), S + B + 0.2, 0.35);
    H.on(["#s14-n", "#s14-o"], w("two") - 0.1, 0.55, 0.3);
    H.say("#s14-h", B + 0.3);
    H.say("#s14-f3", B + 0.5);
    H.say("#s14-f4", w("watching") - 0.2);
    H.say("#s14-f5", w("watching"));
    [0, 1, 2, 3].forEach((i) => k.fade($("#s14-d" + i), S + w("who") + i * 0.12, 0.3));
    k.draw([$("#s14-u")], S + thu, 0.45, 0);
  }),
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("rented"), vol: 0.14 }, { name: "page", at: ctx.word("copy") + 0.5, vol: 0.14 }, { name: "tick", at: ctx.word("Monday"), vol: 0.14 }, { name: "lock", at: ctx.word("Thursday") + 0.15, vol: 0.16 }];
  },
};
