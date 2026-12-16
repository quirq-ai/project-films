// 17 · The right push goes through. The day comes back on the same view. Priya's block slides in
// under yours, the plain push comes to the gate, the mod looks and lifts its arm, and the team's
// copy ends with both blocks. The three commands and the five commits are the lab's (section 3).

import { stage, stageCss, act, FLOOR, WIRED, GANTRY, work, slip, names, ends, joined } from "./_stage.mjs";
import { L, R } from "../../assets/plates/src/line-geo.mjs";

export default {
  id: "17",
  css: `${stageCss("#s17")}
#s17 .ca { left: 650px; top: 582px; width: 620px; height: 160px; }
#s17 .ca .hd { top: 18px; }
#s17 .ca .rw { position: absolute; left: 44px; right: 44px; display: flex; justify-content: space-between; font: 500 22px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s17 .ca .rw em { font-style: normal; color: var(--muted); }
#s17 .both { position: absolute; left: 1498px; width: 300px; top: 448px; text-align: center; font: var(--display-w) 64px/1 var(--display); color: var(--ink); }`,
  html(ctx) {
    return `${ctx.fig(14, "LOCAL RUN, REAL GIT, THE MOD IN A STAND-IN")}
${stage(ctx, "s17", {
      back: [...FLOOR, ...WIRED, ...GANTRY, "latch", "latchd"], mod: true,
      under: `${work("s17-a1", "start", L, 0)}${work("s17-a2", "price", L, 1)}${work("s17-ha", "hers", L, 2)}${work("s17-a3", "yours", L, 3)}${joined("s17-ja", L)}
${work("s17-b1", "start", R, 0)}${work("s17-b2", "price", R, 1)}${work("s17-hers", "hers", R, 2)}${work("s17-new", "yours", R, 3)}${joined("s17-jb", R)}${names()}${ends()}`,
      slips: slip("s17-slip", "git push", "", {}),
    })}
<div class="ttl" id="s17-t">Her fix first, then push</div>
<div class="board ca" id="s17-ca"><div class="hd">THE SAME MOD, THIS TIME</div>
<div class="rw" id="s17-r1" style="top:52px"><span>git fetch</span><em>ran</em></div><div class="rw" id="s17-r2" style="top:84px"><span>git merge --no-edit origin/main</span><em>ran</em></div><div class="rw" id="s17-r3" style="top:116px"><span>git push</span><em>ran</em></div></div>`;
  },
  motion: act(function (tl, S, T, k, seg, el, M) {
    const { $, $$, w, mv, set, show, hide } = M;
    const BH = M.G.BH;
    M.fig(); M.swing.put(0);
    k.rise($("#s17-t"), S + 0.1, { y: 14, dur: 0.5 });
    const s = M.slip("#s17-slip"), mine = $("#s17-a3"), hers = $("#s17-ha"), ja = $("#s17-ja"), jb = $("#s17-jb"), add = $("#s17-new");
    s.put(M.G.FROM);
    set(mine, { y: BH }); set(hers, { x: 1376, y: 0, opacity: 0 }); set([ja, jb], { opacity: 0, y: -14 }); set(add, { y: -92, opacity: 0 });
    M.rise($("#s17-ca"), S + 0.25, 12);
    // Priya's block is brought in under yours
    const t0 = w("Bring") - 0.1;
    show($("#s17-r1"), t0, 0.2);
    mv(hers, t0, { opacity: 1 }, 0.15, "none"); mv(hers, t0, { x: 0 }, 1.15, "power2.inOut");
    mv(mine, w("fix") - 0.3, { y: 0 }, 0.35, "power2.out");
    show($("#s17-r2"), w("in") - 0.1, 0.2);
    mv(ja, w("in") + 0.05, { opacity: 1, y: 0 }, 0.25, "power2.in");
    // the push comes to the gate; the mod looks and lets it through
    s.go(w("in") + 0.1, M.gate, 0.75);
    M.look(w("mod") - 0.1, -6, 7, 0.2); M.look(w("lets") - 0.12, 8, 2, 0.2); M.turn(w("mod") - 0.1, 200, 0.9);
    M.swing.open(w("lets") + 0.02, 0.45);
    s.go(w("it") + 0.02, M.G.TO, 0.95);
    show($("#s17-r3"), w("Now") - 0.1, 0.2);
    mv(add, w("team") - 0.05, { opacity: 1 }, 0.1, "none"); mv(add, w("team") - 0.05, { y: 0 }, 0.36, "power2.in");
    mv(jb, w("both") - 0.1, { opacity: 1, y: 0 }, 0.25, "power2.in");
    k.pulseMeter(w("both"), 1.6);
  }),
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("in") + 0.1, vol: 0.22 },
      { name: "tick", at: ctx.word("lets") + 0.05, vol: 0.22 },
      { name: "seal", at: ctx.word("team") + 0.28, vol: 0.3 },
    ];
  },
};
