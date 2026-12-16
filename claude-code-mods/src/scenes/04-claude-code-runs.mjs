// 04 · Claude asks, Claude Code runs. The two ends of the wire get their names. Just before the
// command runs, a gantry stands up in the middle and its bell rings: that moment is an event.
// Under the bell is an empty place. The event's name is the docs' own (tool.call).

import { stage, stageCss, act, FLOOR, WIRED, GANTRY, work, slip, names } from "./_stage.mjs";
import { L, R } from "../../assets/plates/src/line-geo.mjs";

// the line between the asking and the doing, before anything stands on it
const mid = Array.from({ length: 26 }, (_, i) => `M800,${170 + i * 24}v13`).join("");

export default {
  id: "04",
  css: `${stageCss("#s04")}
#s04 .who { transform-origin: 0 0; }
#s04 .pr { position: absolute; left: 994px; top: 688px; font: italic var(--serif-w) 37px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s04 .stg .mid { color: var(--con); }
#s04 .ev { position: absolute; left: 1168px; top: 196px; font: var(--display-w) 92px/1 var(--display); color: var(--link); white-space: nowrap; }
#s04 .ca { left: 660px; top: 582px; width: 600px; height: 112px; }
#s04 .ca .cd { top: 52px; font-size: 29px; }
#s04 .cb { left: 660px; top: 716px; width: 600px; height: 84px; }
#s04 .cb .hd { top: 21px; line-height: 1.55; white-space: pre; letter-spacing: 2.2px; }
#s04 .ln { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 2.6; stroke-linecap: round; }
#s04 .ln path { stroke-dasharray: 100 110; }`,
  html(ctx) {
    return `${ctx.fig(3, "ONE FORCED PUSH, BEFORE IT RUNS")}
${stage(ctx, "s04", {
      back: [...FLOOR, ...WIRED, ...GANTRY, "ring", "bay"],
      under: `${work("s04-a1", "start", L, 0)}${work("s04-a2", "price", L, 1)}${work("s04-a3", "yours", L, 2)}
${work("s04-b1", "start", R, 0)}${work("s04-b2", "price", R, 1)}${work("s04-hers", "hers", R, 2)}${names()}<g class="mid" id="s04-mid"><path pathLength="100" d="${mid}" stroke-width="1.6"/></g>`,
      slips: slip("s04-slip", "git push", "--force"),
    })}
<div class="who" id="s04-w1" style="left:176px;top:318px">Claude asks</div>
<div class="who" id="s04-w2" style="left:1384px;top:318px">Claude Code runs it</div>
<div class="pr" id="s04-pr">the program you type into</div>
<svg class="ln" viewBox="0 0 1920 1080"><path pathLength="100" id="s04-l" d="M1148,250C1100,236 1060,214 1022,206"/></svg>
<div class="ev" id="s04-ev">an event</div>
<div class="board ca" id="s04-ca"><div class="hd">CLAUDE CODE ANNOUNCES · tool.call</div><div class="cd" id="s04-say">about to run: git push --force</div></div>
<div class="board cb" id="s04-cb"><div class="hd">YOUR PERMISSION RULES AND SETTINGS HOOKS
CAN REFUSE THE COMMAND HERE TOO</div></div>`;
  },
  motion: act(function (tl, S, T, k, seg, el, M) {
    const { $, $$, w, mv, set, show, hide } = M;
    M.fig();
    const s = M.slip("#s04-slip");
    s.put(M.G.FROM);
    tl.fromTo($(".stg"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S);
    // the two sides, large, left and right of the middle
    set($("#s04-mid"), { opacity: 0 }); mv($("#s04-mid"), S + 0.1, { opacity: 1 }, 0.4, "none");
    const a = $("#s04-w1"), b = $("#s04-w2"), pr = $("#s04-pr"), BIG = 1.38;
    set(a, { x: 922 - 176 - a.offsetWidth * BIG, y: 284, scale: BIG, opacity: 0 }); mv(a, S + 0.15, { opacity: 1 }, 0.35, "none");
    set(b, { x: 994 - 1384, y: 284, scale: BIG, opacity: 0 }); mv(b, w("Claude", 1) - 0.1, { opacity: 1 }, 0.35, "none");
    // it cannot do it alone: the slip tugs and stays where it is
    s.go(w("can't") - 0.05, M.G.FROM + 60, 0.3, "power2.out"); s.go(w("can't") + 0.3, M.G.FROM, 0.35, "power2.inOut");
    M.rise(pr, w("program") - 0.1, 10);
    hide(pr, w("it") + 0.2, 0.25);
    const up = w("And") - 0.1;
    mv(a, up, { x: 0, y: 0, scale: 1 }, 0.7, "power3.inOut"); mv(b, up, { x: 0, y: 0, scale: 1 }, 0.7, "power3.inOut");
    // just before it does: the gantry
    const g = (key) => $(".K-" + key), t0 = w("just") - 0.15;
    const draw = (key, at, dur = 0.5, spread = 0.25) => { tl.fromTo(g(key), { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, at); k.draw(Array.from(g(key).querySelectorAll("path,line,rect,circle")), at, dur, spread); };
    draw("legs", t0, 0.5, 0.2); draw("deck", t0 + 0.2, 0.45, 0.15); draw("cote", t0 + 0.35, 0.4, 0.1); draw("bell", t0 + 0.45, 0.4, 0.1);
    ["legsd", "deckd", "coted", "belld"].forEach((key, i) => tl.fromTo(g(key), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, t0 + 0.45 + i * 0.08));
    mv($("#s04-mid"), t0, { opacity: 0 }, 0.3, "none");
    tl.fromTo(g("bay"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, t0 + 0.8);
    s.go(t0 + 0.05, M.gate, 0.95);
    M.ring(w("announces") - 0.05);
    k.rise($("#s04-ca"), t0 + 0.6, { y: 12, dur: 0.4 });
    k.typeOn($("#s04-say"), w("what") - 0.05, 1.0);
    k.rise($("#s04-cb"), w("what") + 0.15, { y: 12, dur: 0.4 });
    k.rise($("#s04-ev"), w("event") - 0.15, { y: 18, dur: 0.5 });
    k.draw([$("#s04-l")], w("event") + 0.1, 0.4, 0);
  }),
  sfx(ctx) {
    return [{ name: "bell", at: ctx.word("announces"), vol: 0.34 }, { name: "keys", at: ctx.word("what"), vol: 0.14 }];
  },
};
