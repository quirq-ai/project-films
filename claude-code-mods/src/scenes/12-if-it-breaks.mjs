// 12 · If the mod breaks. The main view again. One wrong word in the mod, and it is skipped: its
// arm drops off and the push goes through. Then the team's copy gets a lock of its own, and the
// same push is refused whatever the mod does: git's own setting held all eight in the lab
// (lab/out.txt, sections 5 and 7; the mods are lab/mods/broken.mjs and broken-refuses.mjs).

import { stage, stageCss, act, FLOOR, WIRED, GANTRY, pick, work, slip, names, stamp } from "./_stage.mjs";
import { L, R, SLIP } from "../../assets/plates/src/line-geo.mjs";

export default {
  id: "12",
  css: `${stageCss("#s12")}
#s12 .ca { left: 596px; top: 582px; width: 574px; height: 108px; }
#s12 .ca .cd { top: 49px; font-size: 24px; } #s12 .ca .cd i { font-style: normal; position: relative; display: inline-block; }
#s12 .ca .cd i b { position: absolute; left: -2px; right: -2px; bottom: -8px; height: 3.4px; background: var(--ink); transform-origin: 0 50%; }
#s12 .cb { left: 596px; top: 708px; width: 574px; height: 88px; }
#s12 .cb .cd { top: 45px; font-size: 20px; } #s12 .cb::before, #s12 .cb::after { display: none; }
#s12 .lk { position: absolute; left: 1134px; top: 208px; font: var(--display-w) 66px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s12 .stg .K-lock rect { fill: var(--surface); }`,
  html(ctx) {
    const p = ctx.plate("line");
    return `${ctx.fig(10, "LOCAL RUN, REAL GIT, THE MOD IN A STAND-IN")}
${stage(ctx, "s12", {
      back: [...FLOOR, ...WIRED, ...GANTRY, "latch", "latchd"], mod: true,
      under: `<g id="s12-cr">${pick(p, "crack")}</g>${work("s12-a1", "start", L, 0)}${work("s12-a2", "price", L, 1)}${work("s12-a3", "yours", L, 2)}
${work("s12-b1", "start", R, 0)}${work("s12-b2", "price", R, 1)}${work("s12-hers", "hers", R, 2)}${work("s12-new", "yours", R, 2)}${names()}
<g id="s12-lock">${["chain", "lock", "lockd"].map((x) => pick(p, x)).join("")}</g>`,
      slips: slip("s12-slip", "git push", "--force", { more: stamp("s12-no", 84, SLIP.top + 94, "REFUSED", 178) }),
    })}
<div class="ttl" id="s12-t">If the mod breaks</div>
<div class="board ca" id="s12-ca"><div class="hd">ONE WRONG WORD IN THE MOD</div><div class="cd">if (<i>e.cmd<b id="s12-u"></b></i>.includes("--force"))</div></div>
<div class="board cb" id="s12-cb"><div class="hd">ONE MORE LINE, .catch, REFUSES INSTEAD</div><div class="cd">}).catch(($, e, next) => ... { deny: ... });</div></div>
<div class="lk" id="s12-lk">8 of 8 refused</div>
<div class="sm" id="s12-l1" style="left:1136px;top:286px">GIT'S OWN LOCK, receive.denyNonFastForwards</div>
<div class="sm" id="s12-l2" style="left:1136px;top:314px">ON A GIT HOST: PROTECT THE BRANCH</div>`;
  },
  motion: act(function (tl, S, T, k, seg, el, M) {
    const { $, $$, w, mv, set, show, hide } = M;
    M.fig(); M.stacks(); M.swing.put(0);
    k.counter(S + 0.02, "PRIYA'S FIX", 1, 0.01);
    k.rise($("#s12-t"), S + 0.1, { y: 14, dur: 0.5 });
    const s = M.slip("#s12-slip"), no = $("#s12-no"), cr = $("#s12-cr"), arm = $("#s12-arm"), lock = $("#s12-lock");
    s.put(M.gate); set([no, cr, lock], { opacity: 0 });
    M.rise([$("#s12-ca"), $("#s12-cb")], S + 0.2, 12);
    // one wrong word: a crack, and the arm drops to the ground
    const t0 = w("breaks") - 0.05, a = { svgOrigin: "800 292" };
    k.strike($("#s12-u"), t0 - 0.35, 0.3);
    mv(cr, t0, { opacity: 1 }, 0.03, "none"); k.draw(Array.from(cr.querySelectorAll("path")), t0, 0.25, 0);
    mv(arm, t0 + 0.12, { rotation: 18 }, 0.14, "power1.in", a);
    mv(arm, t0 + 0.26, { rotation: 90, x: -176, y: 487 }, 0.5, "power2.in", a);
    mv($("#s12-mod"), t0 + 0.2, { opacity: 0.45 }, 0.4, "none");
    // the push goes through
    s.go(w("push") - 0.15, M.G.TO, 0.8);
    const h = $("#s12-hers"), mine = $("#s12-new"), hit = w("through") - 0.1;
    mv(mine, hit, { y: 0 }, 0.34, "power2.in"); mv(mine, hit, { opacity: 1 }, 0.12, "none");
    mv(h, hit + 0.24, { x: -304 }, 0.46, "power2.out"); mv(h, hit + 0.28, { y: 2 * M.G.BH }, 0.42, "power2.in");
    M.count(hit + 0.4, 0);
    // the same push with a lock on the team's copy
    const t1 = w("keep") - 0.1;
    hide(mine, t1, 0.2); mv(h, t1, { y: 0 }, 0.28, "power2.out"); mv(h, t1 + 0.12, { x: 0 }, 0.36, "power2.inOut");
    M.count(t1 + 0.3, 1);
    set(lock, { y: -60 }); mv(lock, w("lock") - 0.1, { opacity: 1 }, 0.12, "none"); mv(lock, w("lock") - 0.1, { y: 0 }, 0.34, "bounce.out");
    M.stampOn(no, w("copy") - 0.1);
    s.go(w("copy") + 0.1, M.G.TO - 44, 0.35, "power2.out");
    M.rise($("#s12-lk"), w("team's") - 0.05, 14); M.rise($("#s12-l1"), w("copy") + 0.05, 8); M.rise($("#s12-l2"), w("too") - 0.05, 8);
  }),
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("breaks"), vol: 0.26 }, { name: "seal", at: ctx.word("breaks") + 0.66, vol: 0.24 },
      { name: "seal", at: ctx.word("through") + 0.45, vol: 0.28 },
      { name: "lock", at: ctx.word("lock") + 0.05, vol: 0.4 },
    ];
  },
};
