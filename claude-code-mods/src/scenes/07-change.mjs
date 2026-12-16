// 07 · It can change. The same view as 06. The mod crosses out the flag, writes a careful one and
// lets that go on. Git compares the team's copy with your last look at it, finds Priya's block
// and refuses. The code line is lab/mods/change.mjs, Git's line is the lab's (section 1, [change]).

import { stage, stageCss, act, FLOOR, WIRED, GANTRY, work, slip, names, ends, stamp } from "./_stage.mjs";
import { L, R, G, BH, SLIP } from "../../assets/plates/src/line-geo.mjs";

const TX = -SLIP.w / 2 + 22, TY = SLIP.top + 84;

export default {
  id: "07",
  css: `${stageCss("#s07")}
#s07 .ca { left: 584px; top: 582px; width: 752px; height: 112px; }
#s07 .ca .cd { top: 51px; font-size: 29px; } #s07 .ca::before, #s07 .ca::after { display: none; }
#s07 .cb { left: 660px; top: 716px; width: 600px; height: 92px; }
#s07 .cb .cd { top: 47px; font-size: 20px; }
#s07 .stg .br { color: var(--ink); }
#s07 .stg .slip .c3 { font-size: 29px; }
#s07 .say { position: absolute; left: 1276px; width: 190px; text-align: right; font: italic var(--serif-w) 30px/1.04 var(--serif); color: var(--ink); }
#s07 .say.n { color: var(--link); }`,
  html(ctx) {
    return `${ctx.fig(6, "LOCAL RUN, REAL GIT, THE MOD IN A STAND-IN")}
${stage(ctx, "s07", {
      back: [...FLOOR, ...WIRED, ...GANTRY, "latch", "latchd"], mod: true,
      under: `${work("s07-a1", "start", L, 0)}${work("s07-a2", "price", L, 1)}${work("s07-a3", "yours", L, 2)}
${work("s07-b1", "start", R, 0)}${work("s07-b2", "price", R, 1)}${work("s07-hers", "hers", R, 2)}${names()}${ends()}
<g class="br" id="s07-br"><path pathLength="100" d="M${R - 8},${G - 4}H${R - 18}V${G - 2 * BH + 3}H${R - 8}" stroke-width="2.6"/></g>`,
      slips: slip("s07-slip", "git push", "--force", { more: `<g id="s07-x"><path pathLength="100" d="M${TX - 4},${TY - 10}H${TX + 140}" stroke-width="4"/></g><text x="${TX}" y="${TY}" class="c3" id="s07-flag2">--force-with-lease</text>${stamp("s07-no", 92, SLIP.top + 124, "REFUSED", 178)}` }),
    })}
<div class="ttl" id="s07-t">It can change</div>
<div class="say" id="s07-y" style="top:738px">as you last<br>saw it</div>
<div class="say n" id="s07-n" style="top:646px">new since<br>then</div>
<div class="board ca" id="s07-ca"><div class="hd">THE MOD PASSES ON ANOTHER COMMAND</div><div class="cd" id="s07-cd">return next({ ...e, command: careful });</div></div>
<div class="board cb" id="s07-cb"><div class="hd">WHAT GIT SAYS</div><div class="cd" id="s07-git">! [rejected]        main -> main (stale info)</div></div>`;
  },
  motion: act(function (tl, S, T, k, seg, el, M) {
    const { $, $$, w, mv, set, show, hide } = M;
    M.fig(); M.swing.put(0);
    k.rise($("#s07-t"), S + 0.1, { y: 14, dur: 0.5 });
    const s = M.slip("#s07-slip"), f1 = $("#s07-slip-flag"), f2 = $("#s07-flag2"), x = $("#s07-x"), no = $("#s07-no");
    s.put(M.G.FROM); set([f2, x, no], { opacity: 0 }); set(f1, { opacity: 1 });
    s.go(S + 0.1, M.gate, 0.8);
    M.rise([$("#s07-ca"), $("#s07-cb")], S + 0.3, 12);
    set([$("#s07-cd"), $("#s07-git")], { opacity: 0 });
    // the flag is crossed out, and a careful one is written
    M.look(w("changes") - 0.2, -6, 7); M.turn(w("changes") - 0.1, 200, 1.4);
    mv(x, w("changes"), { opacity: 1 }, 0.03, "none"); k.draw($$("#s07-x path"), w("changes"), 0.3, 0);
    show($("#s07-cd"), w("command") - 0.1, 0.3);
    hide([f1, x], w("It") - 0.35, 0.2);
    set(f2, { x: -16 }); mv(f2, w("It") - 0.25, { opacity: 1 }, 0.2, "none"); mv(f2, w("It") - 0.25, { x: 0 }, 0.35, "power2.out");
    M.swing.open(w("passes") - 0.05); M.look(w("on"), 6, 4);
    s.go(w("on") - 0.05, M.G.TO, 1.45);
    // git compares the team's copy with your last look at it
    const br = $("#s07-br");
    set(br, { opacity: 0 }); mv(br, w("checks") + 0.1, { opacity: 1 }, 0.05, "none"); k.draw($$("#s07-br path"), w("checks") + 0.1, 0.6, 0);
    M.rise($("#s07-y"), w("as") - 0.1, 10);
    M.rise($("#s07-n"), w("isn't") - 0.15, 10);
    const h = $("#s07-hers"); set(h, { y: 0 }); mv(h, w("isn't") - 0.1, { y: -10 }, 0.16, "power2.out"); mv(h, w("isn't") + 0.06, { y: 0 }, 0.3, "bounce.out");
    M.stampOn(no, w("refuses") - 0.05);
    s.go(w("refuses") + 0.15, M.G.TO - 44, 0.35, "power2.out");
    show($("#s07-git"), w("refuses"), 0.2);
  }),
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("changes"), vol: 0.2 },
      { name: "tick", at: ctx.word("passes"), vol: 0.2 },
      { name: "seal", at: ctx.word("refuses") + 0.1, vol: 0.3 },
    ];
  },
};
