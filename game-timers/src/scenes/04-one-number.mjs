// What the tap did. The phone asks, the game's computer answers with one sum: now, and eight hours.
// The answer flies onto your row, and then the computer has nothing left to do.
import { CELL, NUM, ROWS, onScreen, phone, server, stageCss, table, tag, tap } from "./_stage.mjs";
import { kit } from "./_motion.mjs";

const PH = { x: 1236, y: 206 }, SUM = { y: 424, d: 88, l: 994, a: 1404, b: 1796 };
export default {
  id: "04",
  css: `${stageCss("#s04")}
#s04 .it { font-size: 34px; }
#s04 .m { position: absolute; width: 300px; text-align: right; font: 500 44px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s04 .wire { stroke: var(--link); stroke-width: 3; fill: none; stroke-dasharray: 100 110; }
#s04 .pk { fill: var(--link); stroke: none; }
#s04 .hole { position: absolute; width: 294px; height: 54px; box-sizing: border-box; border: 2px solid var(--con); border-radius: 9px; }`,
  html(ctx) {
    const screen = `<div class="tm">09:00</div><div class="sm" style="top:66px">Your castle</div>${onScreen("s04-m", "none", 352)}<div class="bt" id="s04-bt" style="top:470px">Build a tower<small>8 hours</small></div>`;
    const y = (i) => SUM.y + SUM.d * i, right = (x, i, t, id) => `<div class="m" id="s04-${id}" style="left:${x - 300}px;top:${y(i)}px">${t}</div>`;
    return `${ctx.fig(1, "THE GAME'S COMPUTER: A SERVER")}<div class="st">${server(ctx, "s04-sv", { inside: table("s04-tb", ROWS, 3), over: `<div class="hole" id="s04-hole" style="left:${CELL.x}px;top:${CELL.y + 1}px"></div>` })}
<svg class="ov" viewBox="0 0 1600 1000"><path id="s04-wire" class="wire" pathLength="100" d="M${PH.x - 14},730C1120,730 1060,560 912,560"/><circle id="s04-pk" class="pk" r="9" cx="0" cy="0" opacity="0"/></svg></div>
${phone("s04-ph", PH.x, PH.y, screen)}${tap("s04-tap", PH.x + 176, PH.y + 14 + 509)}
<div class="lab" id="s04-h1" style="left:${SUM.a - 300}px;top:${SUM.y - 70}px;width:300px;text-align:right">ON A CLOCK</div><div class="lab" id="s04-h2" style="left:${SUM.b - 340}px;top:${SUM.y - 70}px;width:340px;text-align:right">FOR A COMPUTER</div>
<div class="it" id="s04-l0" style="left:${SUM.l}px;top:${y(0) + 1}px">now</div>${right(SUM.a, 0, "09:00:00", "a0")}${right(SUM.b, 0, "1797404400", "b0")}
<div class="it" id="s04-l1" style="left:${SUM.l}px;top:${y(1) + 1}px">the wait</div>${right(SUM.a, 1, "+ 8:00:00", "a1")}${right(SUM.b, 1, "+ 28800", "b1")}
<div class="hl" id="s04-rule" style="left:${SUM.l}px;top:${y(2) - 23}px;width:${SUM.b - SUM.l}px"></div>
<div class="it" id="s04-l2" style="left:${SUM.l}px;top:${y(2) + 9}px">ready at</div>${right(SUM.a, 2, "17:00:00", "a2").replace(`top:${y(2)}px`, `top:${y(2) + 8}px`)}${tag("s04-sum", SUM.b - 278, y(2) + 1)}
<div class="nt" id="s04-nt" style="left:${SUM.l}px;top:${y(3) + 22}px">SECONDS SINCE 1 JANUARY 1970:<br>A COMMON WAY TO WRITE A MOMENT</div>
${tag("s04-hero", CELL.x, CELL.y, NUM)}`;
  },
  motion: kit(function (tl, S, T, k, seg, el) {
    const sv = X.id("sv"), tapped = w("tap"), srv = w("server"), num = w("number");
    X.groups($(".plate-server", sv), ["body", "units", "frame"], S + 0.02, 1.3, { gap: 0.2 });
    k.fade($$(".win, .ov, .onoff", sv), S + 0.5, 0.4);
    X.power("sv", [[S, 0], [srv - 0.12, 1], [w("done") + 0.1, 0]], ["IDLE", "BUSY"], { only: ["lamp"] });
    // the phone, as it was a moment ago
    const ph = X.id("ph");
    X.run((t) => {
      const a = 1 - Math.pow(1 - Math.max(0, Math.min(1, (t - S - 0.15) / 0.6)), 3), b = Math.max(0, Math.min(1, (t - w("castle") - 0.1) / 0.6)), q = b * b * b;
      ph.style.opacity = Math.min(1, a * 1.4).toFixed(3);
      ph.style.transform = "translate(" + (720 * q).toFixed(1) + "px," + (70 * (1 - a)).toFixed(1) + "px) rotate(" + (6 * q).toFixed(2) + "deg)";
    });
    X.tap("tap", tapped - 0.06);
    X.run((t) => { const u = (t - tapped) / 0.3; X.id("bt").style.transform = "scale(" + (u > 0 && u < 1 ? 1 - 0.07 * Math.sin(u * Math.PI) : 1).toFixed(3) + ")"; });
    // what the tap sends
    const wire = X.id("wire"), pk = X.id("pk"), len = wire.getTotalLength();
    tl.fromTo(wire, { strokeDashoffset: 101 }, { strokeDashoffset: 0, duration: srv - tapped - 0.35, ease: "power1.inOut" }, tapped + 0.25);
    X.op(wire, [[S, 1], [w("table") + 0.4, 0, 0.5]]);
    X.run((t) => { const u = Math.max(0, Math.min(1, (t - tapped - 0.25) / (srv - tapped - 0.35))), q = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2, p = wire.getPointAtLength(len * q); pk.setAttribute("cx", p.x.toFixed(1)); pk.setAttribute("cy", p.y.toFixed(1)); pk.setAttribute("opacity", t > tapped + 0.25 && u < 1 ? "1" : "0"); });
    // the table, then your row in it
    const tb = w("table"), rw = w("row");
    X.note(X.id("tb-head"), tb - 0.12, null, { y: 6 });
    for (let i = 0; i < 7; i++) X.note(X.id("tb-r" + i), tb - 0.02 + i * 0.1, null, { y: 10 });
    X.op(X.id("tb-bg"), [[S, 0], [w("castle") - 0.15, 1, 0.3]]);
    X.op(X.id("hole"), [[S, 0], [w("castle") + 0.1, 1, 0.3], [num + 0.1, 0, 0.1]]);
    // the sum
    const c = w("clock"), a = w("added"), r = w("answer");
    X.note([X.id("h1"), X.id("h2")], w("looked") - 0.1, null);
    X.note([X.id("l0"), X.id("a0"), X.id("b0")], c - 0.3, null);
    X.note([X.id("l1"), X.id("a1"), X.id("b1")], a + 0.05, null);
    k.strike(X.id("rule"), w("hours") + 0.1, 0.5);
    X.note([X.id("l2"), X.id("a2"), X.id("sum")], r - 0.2, null);
    X.note(X.id("nt"), w("hours") + 0.35, null);
    // and onto your row
    const hero = X.id("hero"), sum = X.id("sum"), dx = parseFloat(sum.style.left) - parseFloat(hero.style.left), dy = parseFloat(sum.style.top) - parseFloat(hero.style.top);
    X.fly(hero, w("row", 1) - 0.35, num - w("row", 1) + 0.3, dx, dy, { lift: -90 });
  }),
  sfx: (ctx) => [{ name: "tick", at: ctx.word("tap"), vol: 0.5 }, { name: "tick", at: ctx.word("clock") - 0.1, vol: 0.35 }, { name: "tick", at: ctx.word("added") + 0.1, vol: 0.35 }, { name: "seal", at: ctx.word("number") - 0.05, vol: 0.34 }, { name: "lock", at: ctx.word("done") + 0.08, vol: 0.3 }],
};
