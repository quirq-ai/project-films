// Who needs the eight hours? Not the server, and not a builder: there is nobody on the scaffold.
// You. Then a second of quiet.
import { pick, stageCss } from "./_stage.mjs";
import { kit } from "./_motion.mjs";

const K = 1.42, X0 = 806;
export default {
  id: "13",
  css: `${stageCss("#s13")}
#s13 .big13 { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; transform-origin: 0 0; transform: translate(${(412 - 876 * K).toFixed(1)}px, ${(852 - 852 * K).toFixed(1)}px) scale(${K}); }
#s13 .big13 > svg { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; overflow: visible; }
#s13 .who { position: absolute; left: ${X0}px; font: var(--display-w) 112px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s13 .cut { position: absolute; left: ${X0 - 10}px; height: 5px; background: var(--ink); transform-origin: 0 50%; }
#s13 .you { position: absolute; left: ${X0 - 6}px; top: 516px; font: var(--display-w) 264px/1 var(--display); color: var(--link); white-space: nowrap; letter-spacing: -0.01em; }`,
  html: (ctx) => `${ctx.fig(8, "NOBODY AT WORK")}
<div class="big13" id="s13-tw">${pick(ctx.plate("tower"), ["poles-b", "stump", "poles", "tools", "hoist", "stones"])}</div><svg class="ov" viewBox="0 0 1600 1000"><path id="s13-gr" pathLength="100" stroke-width="2.6" style="stroke-dasharray:100 110" d="M128,852H706"/></svg>
<div class="lab" id="s13-ask" style="left:${X0 + 2}px;top:236px">WHO NEEDS THE EIGHT HOURS?</div>
<div class="who" data-layout-allow-overlap id="s13-a" style="top:280px">the server</div><div class="cut" id="s13-ca" style="top:342px;width:388px"></div>
<div class="who" data-layout-allow-overlap id="s13-b" style="top:398px">a builder</div><div class="cut" id="s13-cb" style="top:460px;width:364px"></div>
<div class="you" data-layout-allow-overlap id="s13-you">you</div>
<div class="nt" id="s13-nt" style="left:${X0 + 2}px;top:804px">A WAIT IS A SETTING: CLASH OF CLANS HALVED ITS<br>UPGRADE TIMES, 1 TO 16 NOVEMBER 2026 (SUPERCELL)</div>`,
  motion: kit(function (tl, S, T, k, seg, el) {
    const tw = X.id("tw");
    X.groups($(".plate-tower", tw), ["poles-b", "stump", "poles", "tools", "hoist", "stones"], S + 0.02, 0.9, { gap: 0.1 });
    tl.fromTo(X.id("gr"), { strokeDashoffset: 101 }, { strokeDashoffset: 0, duration: 0.6, ease: "power1.inOut" }, S + 0.05);
    X.note(X.id("ask"), S + 0.1, null);
    X.note(X.id("a"), w("server") - 0.14, null, { y: 18 });
    k.strike(X.id("ca"), w("need") - 0.1, 0.4);
    X.op(X.id("a"), [[S, 0], [w("server") - 0.14, 1, 0.3], [w("need") + 0.2, 0.46, 0.3]]);
    X.note(X.id("b"), w("Nobody") - 0.1, null, { y: 18 });
    k.strike(X.id("cb"), w("building") + 0.02, 0.4);
    X.op(X.id("b"), [[S, 0], [w("Nobody") - 0.1, 1, 0.3], [w("building") + 0.32, 0.46, 0.3]]);
    k.pulseMeter(w("Nobody"), 2.0);
    X.note(X.id("nt"), w("wait") - 0.02, null);
    X.note(X.id("you"), w("you") - 0.08, null, { y: 40, dur: 0.55 });
  }),
  sfx: (ctx) => [{ name: "pencil", at: ctx.word("need") - 0.1, vol: 0.2 }, { name: "pencil", at: ctx.word("building"), vol: 0.2 }, { name: "bell", at: ctx.word("you") - 0.02, vol: 0.22 }],
};
