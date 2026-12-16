// 08 · It can stop. The same view a third time. The arm stays down, nothing reaches the shell, and
// the slip goes back to Claude with the reason on it. The code is lab/mods/stop.mjs, the result
// is the lab's (section 1, [stop]).

import { stage, stageCss, act, FLOOR, WIRED, GANTRY, work, slip, names, ends } from "./_stage.mjs";
import { L, R, G, SLIP } from "../../assets/plates/src/line-geo.mjs";

const X = -SLIP.w / 2 + 24, Y = SLIP.top;

export default {
  id: "08",
  css: `${stageCss("#s08")}
#s08 .ca { left: 510px; top: 582px; width: 900px; height: 140px; }
#s08 .ca .cd { top: 46px; left: 52px; text-align: left; font-size: 27px; line-height: 1.42; }
#s08 .ca::before, #s08 .ca::after { display: none; }
#s08 .cb { left: 660px; top: 742px; width: 600px; height: 74px; }
#s08 .cb .cd { top: 25px; font-size: 24px; } #s08 .cb .cd b { font-weight: 700; }
#s08 .stg .slip .why { font: italic 500 29px/1 var(--serif); }
#s08 .nr { position: absolute; left: 1384px; width: 400px; top: 446px; text-align: center; font: italic var(--serif-w) 42px/1 var(--serif); color: var(--ink2); }`,
  html(ctx) {
    return `${ctx.fig(7, "LOCAL RUN, REAL GIT, THE MOD IN A STAND-IN")}
${stage(ctx, "s08", {
      back: [...FLOOR, ...WIRED, ...GANTRY, "latch", "latchd"], mod: true,
      under: `${work("s08-a1", "start", L, 0)}${work("s08-a2", "price", L, 1)}${work("s08-a3", "yours", L, 2)}
${work("s08-b1", "start", R, 0)}${work("s08-b2", "price", R, 1)}${work("s08-hers", "hers", R, 2)}${names()}${ends()}`,
      slips: slip("s08-slip", "git push", "--force", { more: `<g id="s08-why"><text x="${X}" y="${Y + 48}" class="why">Bring the team's work</text><text x="${X}" y="${Y + 82}" class="why">in first, then push.</text></g>` }),
    })}
<div class="ttl" id="s08-t">It can stop</div>
<div class="nr" id="s08-nr">nothing runs</div>
<div class="board ca" id="s08-ca"><div class="hd">THE MOD ANSWERS FOR IT</div><div class="cd" id="s08-cd">return { deny:
  "Bring the team's work in first, then push." };</div></div>
<div class="board cb" id="s08-cb"><div class="cd" id="s08-sh">reached the shell: <b>nothing</b></div></div>`;
  },
  motion: act(function (tl, S, T, k, seg, el, M) {
    const { $, $$, w, mv, set, show, hide } = M;
    M.fig(); M.swing.put(0);
    k.rise($("#s08-t"), S + 0.1, { y: 14, dur: 0.5 });
    const s = M.slip("#s08-slip"), e = $("#s08-slip"), why = $("#s08-why"), c = Array.from(e.querySelectorAll(".c1, .c2"));
    s.put(M.G.FROM); set(why, { opacity: 0 }); set(c, { opacity: 1 });
    s.go(S + 0.1, M.gate, 0.8);
    M.rise([$("#s08-ca"), $("#s08-cb")], S + 0.3, 12);
    set([$("#s08-cd"), $("#s08-sh")], { opacity: 0 });
    M.look(w("stop") - 0.5, -6, 7); M.turn(w("stop") - 0.3, 120, 0.8);
    // the arm stays down: the slip meets it, and it holds
    s.go(w("stop") - 0.05, M.gate - 26, 0.16, "power2.out"); s.go(w("stop") + 0.12, M.gate, 0.22, "power2.in");
    M.swing.to(w("stop") + 0.32, -5, 0.07, "power2.out"); M.swing.to(w("stop") + 0.4, 0, 0.3, "bounce.out");
    show($("#s08-cd"), w("never") - 0.05, 0.3);
    show($("#s08-sh"), w("nothing") - 0.1, 0.25);
    M.rise($("#s08-nr"), w("nothing"), 10);
    // turned back, with the reason on it
    const t = w("Claude") - 0.1;
    hide(c, t, 0.16); mv(why, t + 0.16, { opacity: 1 }, 0.18, "none");
    s.go(t + 0.28, M.G.FROM, 1.15);
  }),
  sfx(ctx) {
    return [{ name: "lock", at: ctx.word("stop") + 0.3, vol: 0.3 }, { name: "page", at: ctx.word("Claude"), vol: 0.2 }];
  },
};
