// The article's question, put twice. Your tower stands there and waits. A field that dries up while you
// are away does not. And what the age label does with that since June 2026, in two plain squares.
import { flag, pick, stageCss } from "./_stage.mjs";
import { NEW } from "../../assets/plates/src/castle-geo.mjs";
import { kit } from "./_motion.mjs";

const K = 0.7, A = 120, B = 632, C = 1266, TOP = 338, GR = 846;
export default {
  id: "16",
  css: `${stageCss("#s16")}
#s16 .say { font-size: 80px; }
#s16 .say span { display: inline-block; }
#s16 .ans { position: absolute; top: ${TOP + 30}px; font: var(--display-w) 72px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s16 .tw, #s16 .fd { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; transform-origin: 0 0; }
#s16 .tw > svg, #s16 .fd > svg { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; overflow: visible; }
#s16 .tw { transform: translate(${(432 - 838 * K).toFixed(1)}px, ${(GR - 852 * K).toFixed(1)}px) scale(${K}); }
#s16 .fd { transform: translate(${B + 268}px, ${GR - 23}px) scale(1.04); }
#s16 .bx { position: absolute; left: ${C}px; width: 128px; height: 128px; box-sizing: border-box; border: 3px solid var(--ink); background: var(--surface); color: var(--ink); font: var(--display-w) 104px/118px var(--display); text-align: center; }
#s16 .bx.full { background: var(--ink); color: var(--surface); }
#s16 .bx span { display: block; }
#s16 .slot { position: absolute; top: ${TOP + 34}px; width: 226px; height: 76px; box-sizing: border-box; border: 2px solid var(--con); border-radius: 9px; }
#s16 .rule { position: absolute; left: ${C + 152}px; font: 500 20px/1.55 "JetBrains Mono", monospace; letter-spacing: 2.2px; color: var(--ink); white-space: nowrap; }`,
  html: (ctx) => `${ctx.fig(11, "WHAT STAYING AWAY COSTS")}
<div class="say" style="left:118px;top:200px"><span id="s16-q0">Is it fair?</span>&nbsp; <span id="s16-q1">What do you lose by staying away?</span></div>
<div class="nt" id="s16-op" style="left:1370px;top:216px">THE ARTICLE'S TEST,<br>AN OPINION</div>
<div class="lab" id="s16-ha" style="left:${A + 2}px;top:${TOP}px">YOUR TOWER</div><div class="slot" id="s16-sa" style="left:${A}px"></div><div class="ans" id="s16-aa" style="left:${A}px">Nothing.</div>
<div class="tw" id="s16-tw">${pick(ctx.plate("tower"), ["done", "flagpole", "ivy"])}<svg class="fl" viewBox="0 0 1600 1000">${flag(NEW.cx + 1, NEW.pole + 2, 70, 34, { cls: "won", id: "s16-won" })}<path stroke-width="3" d="M644,852H1032"/></svg></div>
<div class="lab" id="s16-hb" style="left:${B + 2}px;top:${TOP}px">SOME GAMES</div><div class="slot" id="s16-sb" style="left:${B}px"></div><div class="ans" id="s16-ab" style="left:${B}px">The crop.</div>
<div class="fd" id="s16-fd">${ctx.plate("field")}</div>
<div class="lab" id="s16-hc" style="left:${C + 2}px;top:${TOP}px">THE AGE LABEL, PEGI</div>
<div class="bx" id="s16-b7" style="top:${TOP + 44}px"><span id="s16-t7">7</span></div><div class="rule" id="s16-r7" style="top:${TOP + 76}px">REWARDS YOU<br>FOR COMING BACK</div>
<div class="bx" data-layout-allow-overlap id="s16-b12" style="top:${TOP + 212}px"><span data-layout-allow-overlap id="s16-t12">12</span></div><div class="bx full" data-layout-allow-overlap id="s16-f12" style="top:${TOP + 212}px">12</div><div class="rule" id="s16-r12" style="top:${TOP + 244}px">PUNISHES YOU<br>FOR STAYING AWAY</div>
<div class="nt" id="s16-nt" style="left:${C + 2}px;top:${TOP + 402}px">USED IN 38 EUROPEAN COUNTRIES.<br>NEW GAMES, SINCE JUNE 2026</div>`,
  motion: kit(function (tl, S, T, k, seg, el) {
    const tw = X.id("tw"), fd = X.id("fd");
    X.note(X.id("q0"), S + 0.04, null, { y: 24, dur: 0.5 });
    X.note(X.id("q1"), w("what") - 0.1, null, { y: 24, dur: 0.5 });
    X.note(X.id("op"), w("lose") - 0.1, null);
    // your tower, finished; ivy has the time to grow
    X.groups($(".plate-tower", tw), ["done", "flagpole"], S + 0.1, 1.1, { gap: 0.3 });
    k.fade($(".fl", tw), S + 0.6, 0.4);
    X.flags();
    X.note([X.id("ha")], S + 0.2, null);
    X.note([X.id("hb")], S + 0.32, null);
    X.note([X.id("hc")], S + 0.44, null);
    X.op(X.id("sa"), [[S, 0], [S + 0.25, 1, 0.35], [w("waits") - 0.14, 0, 0.12]]);
    X.op(X.id("sb"), [[S, 0], [S + 0.37, 1, 0.35], [w("back") - 0.14, 0, 0.12]]);
    X.note(X.id("aa"), w("waits") - 0.14, null, { y: 18 });
    X.groups($(".plate-tower", tw), ["ivy"], w("just") - 0.1, 2.2);
    // some games: the crop dries up
    X.groups($(".plate-field", fd), ["soil", "fence"], S + 0.3, 1.0, { gap: 0.2 });
    X.groups($(".plate-field", fd), ["ripe"], w("some") - 0.4, 0.95);
    const ripe = $(".K-ripe", fd), dry = $(".K-dry", fd), a = w("something") - 0.08;
    X.whole([dry]);
    X.run((t) => {
      const u = Math.max(0, Math.min(1, (t - a) / 1.0)), q = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      ripe.style.clipPath = u > 0 ? "inset(-10% -10% -10% " + (120 * q - 10).toFixed(1) + "%)" : "none";
      dry.style.clipPath = "inset(-10% " + (110 - 120 * q).toFixed(1) + "% -10% -10%)";
      dry.style.opacity = u > 0 ? "1" : "0";
    });
    X.note(X.id("ab"), w("back") - 0.14, null, { y: 18 });
    // the label: two plain squares
    const g = w("age") - 0.1;
    X.op(X.id("b7"), [[S, 0], [S + 0.55, 1, 0.35], [w("not") - 0.02, 0.4, 0.35]]);
    X.op(X.id("b12"), [[S, 0], [S + 0.67, 1, 0.35]]);
    X.op(X.id("t7"), [[S, 0], [g, 1, 0.3]]);
    X.op(X.id("t12"), [[S, 0], [g + 0.2, 1, 0.3]]);
    X.op(X.id("r7"), [[S, 0], [g + 0.1, 1, 0.35], [w("not") - 0.02, 0.4, 0.35]]);
    X.note(X.id("r12"), g + 0.3, null, { y: 14 });
    X.op(X.id("f12"), [[S, 0], [w("twelve") - 0.05, 1, 0.16]]);
    X.pulse([X.id("b12"), X.id("f12")], [w("twelve") - 0.05], { to: 1.14 });
    X.note(X.id("nt"), w("used") - 0.1, null);
  }),
  sfx: (ctx) => [{ name: "pencil", at: ctx.word("some") - 0.35, vol: 0.18 }, { name: "page", at: ctx.word("something") - 0.05, vol: 0.2 }, { name: "seal", at: ctx.word("twelve") - 0.04, vol: 0.34 }],
};
