// 06 · It can watch. The first of three frames with the same view: the slip comes to the gantry,
// the mod writes the command down and lets it go, and the push does what it did in frame 02.
// The code line is lab/mods/watch.mjs, the note is the lab's (section 1, [watch]).

import { stage, stageCss, act, FLOOR, WIRED, GANTRY, work, hollow, slip, names, ends } from "./_stage.mjs";
import { L, R } from "../../assets/plates/src/line-geo.mjs";

export default {
  id: "06",
  css: `${stageCss("#s06")}
#s06 .ca { left: 740px; top: 582px; width: 440px; height: 112px; }
#s06 .ca .cd { top: 50px; font-size: 38px; }
#s06 .cb { left: 740px; top: 716px; width: 440px; height: 92px; }
#s06 .cb .cd { top: 46px; font-size: 20px; }
#s06 .cb .cd b { position: absolute; left: 38px; right: 38px; bottom: -9px; height: 3px; background: var(--ink); transform-origin: 0 50%; }`,
  html(ctx) {
    const p = ctx.plate("line");
    return `${ctx.fig(5, "LOCAL RUN, REAL GIT, THE MOD IN A STAND-IN")}
${stage(ctx, "s06", {
      back: [...FLOOR, ...WIRED, ...GANTRY, "latch", "latchd"], mod: true,
      under: `${work("s06-a1", "start", L, 0)}${work("s06-a2", "price", L, 1)}${work("s06-a3", "yours", L, 2)}
${work("s06-b1", "start", R, 0)}${work("s06-b2", "price", R, 1)}${work("s06-hers", "hers", R, 2)}${work("s06-new", "yours", R, 2)}${hollow("s06-gone")}${names()}${ends()}`,
      slips: slip("s06-slip", "git push", "--force"),
    })}
<div class="ttl" id="s06-t">It can watch</div>
<div class="board ca" id="s06-ca"><div class="hd">THE MOD LETS IT GO</div><div class="cd" id="s06-code">return next(e);</div></div>
<div class="board cb" id="s06-cb"><div class="hd">ITS NOTE</div><div class="cd"><span id="s06-note">about to run: git push --force</span><b id="s06-u"></b></div></div>`;
  },
  motion: act(function (tl, S, T, k, seg, el, M) {
    const { $, w, mv, set, show } = M;
    M.fig(); M.stacks(); M.swing.put(0);
    const s = M.slip("#s06-slip"), code = $("#s06-code");
    s.put(M.G.FROM);
    k.rise($("#s06-t"), S + 0.1, { y: 14, dur: 0.5 });
    s.go(S + 0.1, M.gate, 0.8);
    M.rise([$("#s06-ca"), $("#s06-cb")], S + 0.3, 12);
    set(code, { opacity: 0 });
    // it reads the slip and writes the command down
    M.look(w("only") - 0.1, -6, 7); M.turn(w("writes") - 0.1, 200, 1.3);
    k.typeOn($("#s06-note"), w("writes") + 0.1, 1.0);
    // and lets it go
    show(code, w("lets") - 0.15, 0.25);
    M.swing.open(w("lets") - 0.05); M.look(w("go"), 6, 4);
    s.go(w("lets") + 0.2, M.G.TO, 1.2);
    k.strike($("#s06-u"), w("perfect") - 0.05, 0.4);
    M.knock(w("Priya's") - 0.15, w("fix") - 0.05);
  }),
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("writes") + 0.1, vol: 0.14 },
      { name: "tick", at: ctx.word("lets"), vol: 0.2 },
      { name: "seal", at: ctx.word("Priya's") + 0.15, vol: 0.3 },
    ];
  },
};
