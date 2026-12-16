// Is one number enough? Two servers. The one that counts has the hourglass of frame 02, solid now.
// A tap, two real seconds, and the switch; eight hours later it goes on from where it stopped.
import { NUM, digits, glass, pick, server, stageCss, tag } from "./_stage.mjs";
import { ANS, dayLine, nightCss, towerAt } from "./_night.mjs";
import { BODY, GLASS, WIN } from "../../assets/plates/src/server-geo.mjs";
import { kit } from "./_motion.mjs";

// the second server, for the moment of "two ways": smaller, but its number is as large as everywhere
const R = { x: 1060, y: 178, k: 0.62 }, RT = { x: Math.round((WIN.x + WIN.w / 2) * R.k + R.x - 147), y: Math.round((WIN.y + WIN.h / 2) * R.k + R.y - 28) };
export default {
  id: "07",
  css: `${stageCss("#s07")}${nightCss("#s07")}
#s07 .q { position: absolute; top: 452px; font: var(--display-w) 136px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s07 .r2 { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; transform-origin: 0 0; transform: translate(${R.x}px, ${R.y}px) scale(${R.k}); }
#s07 .r2 > svg { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; overflow: visible; }
#s07 .r2 .win { background: radial-gradient(ellipse 78% 86% at 50% 46%, color-mix(in oklab, var(--lamp) 26%, var(--surface)), color-mix(in oklab, var(--lamp) 8%, var(--surface)) 80%); }
#s07 .left { position: absolute; right: 28px; top: 26px; text-align: right; font: 600 44px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s07 .left small, #s07 .whose small { display: block; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--ink2); margin-bottom: 14px; }
#s07 .whose { position: absolute; left: 28px; top: 26px; font: 600 30px/1.36 Inter, sans-serif; color: var(--ink); }
#s07 .box0 { position: absolute; width: 294px; height: 56px; box-sizing: border-box; border: 2px solid var(--con); border-radius: 9px; }`,
  html(ctx) {
    const gx = GLASS.x - WIN.x - 1, gy = GLASS.y - WIN.y - 1;
    const inside = `<svg class="ov" viewBox="0 0 1600 1000"><g id="s07-dzw">${glass("s07-dz", gx, gy, 1, { dashed: true })}</g><g id="s07-hgw">${glass("s07-hg", gx, gy, 1)}</g></svg><div class="whose" id="s07-who"><small>CASTLE</small>yours<br>tower</div><div class="left" id="s07-left"><small>SECONDS LEFT</small><span id="s07-sec">28800</span></div>`;
    return `<div id="s07-fig">${ctx.fig(3, "LOCAL RUN, A MADE-UP GAME")}</div>
<div id="s07-ask"><div class="q" style="left:430px">Is</div><div class="box0" id="s07-hole" style="left:540px;top:505px"></div><div class="q" style="left:870px">enough?</div></div>
<div class="st" id="s07-main">${server(ctx, "s07-sv", { inside, label: "THE SERVER THAT COUNTS" })}</div>
<div id="s07-two"><div class="r2">${ctx.plate("server")}<div class="win"></div><svg class="ov" viewBox="0 0 1600 1000"><circle class="lampl" cx="766" cy="824" r="11"/></svg></div><div class="lab" style="left:${BODY.x * R.k + R.x + 2}px;top:${BODY.y * R.k + R.y - 32}px">THE SERVER WITH ONE NUMBER</div></div>
${tag("s07-hero", RT.x, RT.y, NUM)}
<div id="s07-right">${dayLine("s07-d")}${towerAt(ctx, "s07", ["poles-b", "stump", "poles", "tools", "hoist", "stones"])}<div class="lab" data-layout-allow-overlap id="s07-al" style="left:${ANS.x + 2}px;top:${ANS.y}px">YOUR TOWER, AT 16:59:58</div><div class="slot0" id="s07-slot"></div></div>
<div class="num" data-layout-allow-overlap id="s07-num">${digits("7:59:58")}</div><div class="aft" data-layout-allow-overlap id="s07-aft">TO GO</div>
<div class="nt" id="s07-nt">WHILE THEY WERE OFF, WE MOVED<br>THE CLOCK ON BY EIGHT HOURS</div>`;
  },
  motion: kit(function (tl, S, T, k, seg, el) {
    const one = w("one"), built = w("built"), two = w("two"), counts = w("counts"), tap = w("tapped"), off = tap + 1.95, on = w("five") - 0.02;
    X.whole([X.id("main"), X.id("two"), X.id("tw")]);
    // is one number enough?
    const ask = X.id("ask"), hero = X.id("hero"), hx = parseFloat(hero.style.left), hy = parseFloat(hero.style.top);
    X.note(ask, S + 0.1, built - 0.15, { y: 26, dur: 0.6 });
    X.op(X.id("hole"), [[S, 1], [one + 0.1, 0, 0.12]]);
    X.run((t) => {
      const a = Math.max(0, Math.min(1, (t - one + 0.08) / 0.4)), u = Math.max(0, Math.min(1, (t - built + 0.25) / 0.95)), q = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2, b = Math.max(0, Math.min(1, (t - w("server") + 0.1) / 0.6)), out = b * b * b;
      hero.style.opacity = (Math.min(1, a * 2) * (t > w("server") + 0.55 ? 0 : 1)).toFixed(3);
      hero.style.transform = "translate(" + ((540 - hx) * (1 - q) + 720 * out).toFixed(1) + "px," + ((505 - hy) * (1 - q) - 50 * Math.sin(q * Math.PI)).toFixed(1) + "px) scale(" + (0.7 + 0.3 * (1 - Math.pow(1 - a, 3))).toFixed(3) + ")";
    });
    // two servers, two ways
    const main = X.id("main"), tw = X.id("two");
    X.note(main, built - 0.05, null, { y: 40, dur: 0.7 });
    X.run((t) => { const a = Math.max(0, Math.min(1, (t - built - 0.12) / 0.7)), b = Math.max(0, Math.min(1, (t - w("server") + 0.1) / 0.6)); tw.style.opacity = (a * (b >= 1 ? 0 : 1)).toFixed(3); tw.style.transform = "translate(" + (720 * b * b * b).toFixed(1) + "px," + (40 * Math.pow(1 - a, 3)).toFixed(1) + "px)"; });
    // the imagined hourglass becomes a real one
    X.op(X.id("dzw"), [[S, 1], [counts - 0.1, 0, 0.5]]);
    X.op(X.id("hgw"), [[S, 0], [counts - 0.1, 1, 0.5]]);
    X.note([X.id("who"), X.id("left")], counts + 0.25, null);
    X.hour("dz", [[S, 0]], []);
    X.hour("hg", [[S, 0], [off + 0.12, 1, 0.55], [on + 0.1, 0, 0.5]], [[tap, off], [on + 0.5, S + T + 1]]);
    X.power("sv", [[S, 1], [off, 0], [on, 1]], ["OFF", "ON"], { dim: [X.id("sv-in")], low: 0.42 });
    X.text(X.id("sec"), (t) => String(28800 - Math.min(2, Math.max(0, Math.floor(t - tap + 0.06))) - (t > on + 0.9 ? Math.floor(t - on + 0.1) : 0)));
    // its day
    X.note(X.id("right"), counts + 0.1, null, { y: 24, dur: 0.6 });
    X.day("d", { tap, off, a: off + 0.06, b: on - 0.06, on, to: 28810 });
    X.note(X.id("nt"), off + 0.12, null);
    // and the answer
    const still = w("still") - 0.05;
    X.op(X.id("slot"), [[S, 1], [still, 0, 0.12]]);
    X.note([X.id("num"), X.id("aft")], still, null, { y: 18 });
  }),
  sfx: (ctx) => [{ name: "whoosh", at: ctx.word("built"), vol: 0.12 }, { name: "tick", at: ctx.word("tapped"), vol: 0.5 }, { name: "lock", at: ctx.word("tapped") + 1.95, vol: 0.36 }, { name: "lock", at: ctx.word("five") - 0.02, vol: 0.3 }, { name: "tick", at: ctx.word("still"), vol: 0.4 }],
};
