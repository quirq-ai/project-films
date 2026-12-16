// The same stage, the other server: in its window only your row with the number. Off for just as
// long, and at 17:00:00 the answer is READY, in the spot where the other one said 7:59:58.
import { CELL, NUM, oneRow, server, stageCss, tag } from "./_stage.mjs";
import { ANS, dayLine, nightCss, towerAt } from "./_night.mjs";
import { kit } from "./_motion.mjs";

export default {
  id: "08",
  css: `${stageCss("#s08")}${nightCss("#s08")}
#s08 .num.ok { left: ${ANS.x}px; }
#s08 .un { position: absolute; left: ${ANS.x + 6}px; top: ${ANS.y + 246}px; width: 310px; height: 3px; background: var(--link); transform-origin: 0 50%; }`,
  html(ctx) {
    return `${ctx.fig(4, "LOCAL RUN, A MADE-UP GAME")}
<div class="st">${server(ctx, "s08-sv", { inside: oneRow("s08"), label: "THE SERVER WITH ONE NUMBER" })}</div>${tag("s08-hero", CELL.x, CELL.y, NUM)}
${dayLine("s08-d")}${towerAt(ctx, "s08", ["poles-b", "stump", "poles", "tools", "hoist", "stones", "done", "flagpole"], true)}
<div class="lab" data-layout-allow-overlap id="s08-al" style="left:${ANS.x + 2}px;top:${ANS.y}px">YOUR TOWER, AT 17:00:00</div><div class="slot0" id="s08-slot"></div>
<div class="num ok" data-layout-allow-overlap id="s08-num">READY</div><div class="aft" data-layout-allow-overlap id="s08-aft">SINCE 17:00:00</div><div class="un" id="s08-un"></div>
<div class="nt" id="s08-nt">ITS FILE IS THE SAME,<br>TO THE BYTE</div>`;
  },
  motion: kit(function (tl, S, T, k, seg, el) {
    const tap = w("other") + 0.2, off = tap + 1.95, on = w("just") + 0.1, look = on + 2, hero = X.id("hero"), tw = X.id("tw"), lab = "LOOKS AT YOUR CASTLE";
    X.whole([X.id("sv"), tw]);
    k.counter(S, lab, 1, 0.1);
    k.counter(look - 0.05, lab, 2, 0.4);
    k.fade([X.id("sv-in"), hero], S + 0.02, 0.3);
    X.pulse(hero, [w("number")]);
    X.power("sv", [[S, 1], [off, 0], [on, 1]], ["OFF", "ON"], { dim: [X.id("sv-in"), hero], low: 0.46 });
    X.day("d", { tap, off, a: off + 0.05, b: on - 0.05, on });
    X.note(X.id("nt"), on + 0.25, null);
    // ready, at five on the dot
    X.op(X.id("slot"), [[S, 1], [look - 0.04, 0, 0.1]]);
    X.note(X.id("num"), look - 0.04, null, { y: 18, dur: 0.35 });
    X.note(X.id("aft"), look + 0.16, null, { y: 10 });
    k.strike(X.id("un"), w("five") - 0.02, 0.6);
    const work = ["poles-b", "stump", "poles", "tools", "hoist", "stones"].map((x) => $(".K-" + x, tw)), done = $(".K-done", tw), pole = $(".K-flagpole", tw), won = X.id("won");
    X.op(work, [[S, 1], [look - 0.02, 0, 0.34]]);
    X.run((t) => {
      const u = Math.max(0, Math.min(1, (t - look + 0.02) / 0.5)), q = 1 - Math.pow(1 - u, 3), f = Math.max(0, Math.min(1, (t - look - 0.4) / 0.35));
      done.style.opacity = u > 0 ? "1" : "0";
      done.style.clipPath = "inset(" + (100 - 110 * q).toFixed(1) + "% -10% -10% -10%)";
      pole.style.opacity = won.style.opacity = f.toFixed(3);
    });
    X.flags();
  }),
  sfx: (ctx) => [{ name: "tick", at: ctx.word("other") + 0.2, vol: 0.4 }, { name: "lock", at: ctx.word("other") + 2.15, vol: 0.36 }, { name: "lock", at: ctx.word("just") + 0.1, vol: 0.3 }, { name: "bell", at: ctx.word("just") + 2.08, vol: 0.3 }],
};
