// Five o'clock. Your row goes through it and comes out the same. The two rows are copies of each other:
// only the answer is different. Then a second in which nothing happens at all.
import { stageCss, tag } from "./_stage.mjs";
import { kit } from "./_motion.mjs";

const X = 232, W = 886, A = 352, D = 268, H = 96, FIVE = A + H / 2 + D / 2;
const strip = (id, y) => `<div class="strip" id="${id}" style="top:${y}px"><div class="bg"></div><span style="left:46px">yours</span><span style="left:272px">tower</span>${tag(`${id}-n`, 546, 19)}</div>`;
export default {
  id: "09",
  css: `${stageCss("#s09")}
#s09 .strip { position: absolute; left: ${X}px; width: ${W}px; height: ${H}px; background: var(--surface); border: 2px solid var(--con); border-left: 0; box-sizing: border-box; }
#s09 .strip .bg { position: absolute; left: 0; top: -2px; bottom: -2px; right: 0; background: color-mix(in oklab, var(--link) 13%, transparent); border-left: 9px solid var(--link); }
#s09 .strip span { position: absolute; top: 25px; font: 600 40px/1 Inter, sans-serif; color: var(--ink); white-space: nowrap; }
#s09 .num { left: 1206px; font-size: 138px; }
#s09 .num.ok { color: var(--link); letter-spacing: 0.01em; }
#s09 .slot { position: absolute; left: 1192px; width: 488px; height: 118px; box-sizing: border-box; border: 2px solid var(--con); border-radius: 10px; }
#s09 .lab { left: ${X + 2}px; }
#s09 .five { left: ${X}px; top: ${FIVE - 1}px; width: 1448px; }
#s09 .flab { position: absolute; right: 240px; top: ${FIVE - 36}px; font: 600 24px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink); white-space: nowrap; }`,
  html: (ctx) => `${ctx.fig(5, "YOUR ROW, TWICE")}
<div class="hl five" id="s09-five"></div><div class="flab" id="s09-flab">FIVE O'CLOCK</div>
<div class="lab" id="s09-l0" style="top:${A - 38}px">SOMEBODY ASKS AT 16:59:58</div>${strip("s09-a", A)}
<div class="lab" id="s09-l1" style="top:${A + D - 38}px">SOMEBODY ASKS AT 17:00:00</div>${strip("s09-b", A + D)}
<div class="slot" id="s09-s0" style="top:${A - 11}px"></div><div class="slot" id="s09-s1" style="top:${A + D - 11}px"></div>
<div class="num" id="s09-no" style="top:${A - 22}px">NOT YET</div><div class="num ok" id="s09-ok" style="top:${A + D - 22}px">READY</div>`,
  motion: kit(function (tl, S, T, k, seg, el) {
    const a = X.id("a"), b = X.id("b"), five = w("five"), go = w("nothing") - 0.1, d = parseFloat(b.style.top) - parseFloat(a.style.top);
    X.note([a, X.id("l0")], S + 0.02, null, { y: 14, dur: 0.45 });
    k.strike(X.id("five"), five - 0.08, 0.5);
    X.note(X.id("flab"), five + 0.06, null, { y: 8 });
    // the same row, a moment later: it goes through five o'clock, and nothing happens to it
    X.run((t) => {
      const u = Math.max(0, Math.min(1, (t - go) / 1.05)), q = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      b.style.opacity = u > 0 ? "1" : "0";
      b.style.transform = "translateY(" + (-d * (1 - q)).toFixed(1) + "px)";
    });
    X.note(X.id("l1"), go + 0.95, null);
    X.op(X.id("s0"), [[S, 0], [S + 0.1, 1, 0.35], [w("answer") - 0.08, 0, 0.12]]);
    X.op(X.id("s1"), [[S, 0], [go + 0.95, 1, 0.3], [w("changed") - 0.04, 0, 0.12]]);
    X.note(X.id("no"), w("answer") - 0.08, null, { y: 16 });
    X.note(X.id("ok"), w("changed") - 0.04, null, { y: 16 });
  }),
  sfx: (ctx) => [{ name: "tick", at: ctx.word("answer"), vol: 0.3 }, { name: "tick", at: ctx.word("changed"), vol: 0.42 }],
};
