// 05 · A small program at that moment. The empty place under the bell takes a small machine with
// an eye and one arm: the mod. The slip is handed to it, and the arm is the way to let it go on.
// The signature and the three file names are the docs' (plugins/mods/overview and events).

import { stage, stageCss, act, FLOOR, WIRED, GANTRY, work, slip, names, ends } from "./_stage.mjs";
import { L, R } from "../../assets/plates/src/line-geo.mjs";

const FILE = `<svg viewBox="0 0 22 26"><path d="M2 2h12l6 6v16H2z"/><path d="M14 2v6h6"/></svg>`;

export default {
  id: "05",
  css: `${stageCss("#s05")}
#s05 .ev { position: absolute; left: 1196px; top: 206px; font: var(--display-w) 92px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s05 .ca { left: 540px; top: 582px; width: 840px; height: 140px; }
#s05 .ca .hd { top: 15px; }
#s05 .ca .cd { top: 46px; left: 0; font-size: 33px; }
#s05 .ca .cd i { position: relative; font-style: normal; display: inline-block; }
#s05 .ca .cd i b { position: absolute; left: -4px; right: -4px; bottom: -9px; height: 3.4px; background: var(--ink); transform-origin: 0 50%; }
#s05 .nt { position: absolute; top: 101px; font: italic var(--serif-w) 27px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s05 .cb { left: 540px; top: 742px; width: 840px; height: 74px; }
#s05 .cb .fl { position: absolute; left: 44px; right: 44px; top: 13px; display: flex; justify-content: space-between; align-items: center; height: 46px; font: 500 21px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s05 .cb .fl span { display: flex; align-items: center; gap: 12px; }
#s05 .cb .fl em { font: 500 15px/1.4 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: pre; }
#s05 .cb svg { width: 20px; height: 24px; fill: none; stroke: var(--ink); stroke-width: 2; stroke-linejoin: round; }
#s05 .ln { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-linecap: round; }
#s05 .ln path { stroke-dasharray: 100 110; }`,
  html(ctx) {
    return `${ctx.fig(4, "A SMALL PROGRAM IN THE PUSH'S WAY")}
${stage(ctx, "s05", {
      back: [...FLOOR, ...WIRED, ...GANTRY, "bay", "latch", "latchd"], mod: true,
      under: `${work("s05-a1", "start", L, 0)}${work("s05-a2", "price", L, 1)}${work("s05-a3", "yours", L, 2)}
${work("s05-b1", "start", R, 0)}${work("s05-b2", "price", R, 1)}${work("s05-hers", "hers", R, 2)}${names()}${ends()}`,
      slips: slip("s05-slip", "git push", "--force"),
    })}
<svg class="ln" viewBox="0 0 1920 1080"><path pathLength="100" id="s05-l" d="M1178,262C1140,262 1110,266 1070,274"/></svg>
<div class="ev" id="s05-ev">a mod</div>
<div class="board ca" id="s05-ca"><div class="hd">WHEN THE BELL RINGS, IT IS HANDED</div><div class="cd">on("tool.call", ($, <i>e<b id="s05-u1"></b></i>, <i>next<b id="s05-u2"></b></i>) =&gt; ...)</div>
<div class="nt" id="s05-n1" style="right:386px">the command</div><div class="nt" id="s05-n2" style="left:500px">a way to let it go on</div></div>
<div class="board cb" id="s05-cb"><div class="fl"><em>A MOD IS A PLUGIN,
THREE SMALL FILES</em><span class="f">${FILE}plugin.json</span><span class="f">${FILE}hooks.json</span><span class="f">${FILE}register.js</span></div></div>`;
  },
  motion: act(function (tl, S, T, k, seg, el, M) {
    const { $, $$, w, mv, set, show, hide } = M;
    M.fig();
    const s = M.slip("#s05-slip");
    s.put(M.gate);
    // the machine is set down in the empty place, with its arm already down
    const mod = $("#s05-mod"), arm = $("#s05-arm"), t0 = w("place") - 0.2, o = { svgOrigin: "800 316" };
    for (const e of [mod, arm]) { set(e, { opacity: 0, y: -34 }, o); mv(e, t0, { opacity: 1 }, 0.18, "none", o); mv(e, t0, { y: 0 }, 0.42, "bounce.out", o); }
    const lt = [$(".K-latch"), $(".K-latchd")];
    set(lt, { opacity: 0 }); mv(lt, S + 0.1, { opacity: 1 }, 0.35, "none");
    set($(".K-bay"), { opacity: 1 }); hide($(".K-bay"), t0, 0.2);
    M.turn(w("small") - 0.1, 70, 1.4);
    // it is handed the command, and a way to let it go on
    M.rise($("#s05-ca"), S + 0.35, 12);
    M.look(w("handed") - 0.1, -6, 7);
    k.strike($("#s05-u1"), w("handed"), 0.3); M.rise($("#s05-n1"), w("the") - 0.05, 8);
    k.strike($("#s05-u2"), w("way") - 0.1, 0.3); M.rise($("#s05-n2"), w("way"), 8);
    const a = { svgOrigin: "800 292" };
    set(arm, { rotation: 0 }, a);
    mv(arm, w("let") - 0.05, { rotation: M.OPEN }, 0.55, "back.out(1.3)", a);
    M.turn(w("let") - 0.05, 160, 0.6); M.look(w("go"), 6, 4);
    mv(arm, w("That") + 0.25, { rotation: 0 }, 0.45, "bounce.out", a);
    k.rise($("#s05-ev"), w("mod") - 0.3, { y: 18, dur: 0.5 });
    k.draw([$("#s05-l")], w("mod") - 0.05, 0.4, 0);
    M.rise($("#s05-cb"), w("You") - 0.15, 12);
    $$("#s05-cb .f").forEach((f, i) => M.rise(f, w("write") - 0.15 + i * 0.22, 8, 0.35));
  }),
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("place") + 0.05, vol: 0.3 }, { name: "tick", at: ctx.word("let"), vol: 0.2 }];
  },
};
