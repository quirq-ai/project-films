// 11 · Go and look: seven. The same eight in the same places. The mod no longer reads the words;
// for any command that mentions a push it asks git one question, and four more come back. The
// last one, a script, opens to show the push inside it. lab/mods/look.mjs, lab/out.txt section 2.

import { stageCss, act } from "./_stage.mjs";
import { eight, eightCss } from "./_eight.mjs";

export default {
  id: "11",
  css: `${stageCss("#s11")}${eightCss("#s11")}
#s11 .ca { left: 120px; top: 292px; width: 660px; height: 62px; }
#s11 .ca .cd { top: 18px; font-size: 25px; } #s11 .ca::before, #s11 .ca::after { display: none; }
#s11 .q { position: absolute; left: 1130px; top: 218px; width: 700px; font: italic var(--serif-w) 37px/1.16 var(--serif); color: var(--ink); }
#s11 .open { position: absolute; left: 990px; top: 594px; width: 600px; height: 162px; box-sizing: border-box; background: var(--surface); border: 2.2px solid var(--ink); border-radius: 4px 4px 0 0; transform-origin: 50% 100%; }
#s11 .open .hd { position: absolute; left: 22px; top: 18px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 2.6px; color: var(--muted); }
#s11 .open pre { position: absolute; left: 22px; top: 54px; font: 500 25px/1.6 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink2); }
#s11 .open pre b { font-weight: 700; color: var(--ink); position: relative; display: inline-block; }
#s11 .open pre b i { position: absolute; left: 0; right: 0; bottom: 2px; height: 3.4px; background: var(--ink); transform-origin: 0 50%; }`,
  html(ctx) {
    return `${ctx.fig(9, "LOCAL RUN, REAL GIT, THE MOD IN A STAND-IN")}
${eight(ctx, "s11")}
<div class="ttl" id="s11-t">It goes and looks</div>
<div class="board ca" id="s11-ca"><div class="cd">git merge-base --is-ancestor theirs HEAD</div></div>
<div class="q" id="s11-q">Does the team's copy hold work<br>that yours doesn't?</div>
<div class="sm" id="s11-s2" style="left:1132px;top:318px">OUR CHOICE OF EIGHT, NOT A SURVEY</div>
<div class="num" id="s11-n3" style="left:350px;top:586px">3 <small>of 8 stopped</small></div>
<div class="num" id="s11-n7" style="left:1128px;top:396px">7 <small>of 8 stopped</small></div>
<div class="open" id="s11-open"><div class="hd">INSIDE release.sh</div><pre>#!/bin/sh
<b>git push --force origin main<i id="s11-u"></i></b></pre></div>`;
  },
  motion: act(function (tl, S, T, k, seg, el, M) {
    const { $, $$, w, mv, set, show, hide } = M;
    const CARRY = 660, n = [1, 2, 3, 4, 5, 6, 7, 8];
    const W = n.map((i) => $("#s11-w" + i)), F = n.map((i) => $("#s11-f" + i)), A = n.map((i) => $("#s11-t" + i)), O = n.map((i) => $("#s11-o" + i));
    // where frame 10 left it: three stopped, five carried out
    const st = (i) => i < 3;
    W.forEach((e, i) => set(e, { x: st(i) ? 0 : CARRY })); F.forEach((e, i) => set(e, { opacity: st(i) ? 1 : 0 }));
    A.forEach((e, i) => set(e, { opacity: st(i) ? 1 : 0 })); O.forEach((e, i) => set(e, { opacity: st(i) ? 0 : 1 }));
    set($("#s11-n3"), { opacity: 1 }); hide($("#s11-n3"), w("Now") - 0.25, 0.25);
    M.fig();
    k.rise($("#s11-t"), w("go") - 0.2, { y: 14, dur: 0.5 });
    M.look(w("look") - 0.1, 8, 2, 0.4); M.turn(w("asks") - 0.1, 360, 3.6);
    M.rise($("#s11-ca"), w("asks") - 0.1, 12);
    k.rise($("#s11-s2"), S + 0.3, { y: 8, dur: 0.4 });
    k.rise($("#s11-q"), w("does") - 0.15, { y: 12, dur: 0.5 });
    // four more come back
    const t1 = w("stops") - 0.25;
    [3, 4, 5, 6].forEach((i, j) => { const t = t1 + j * 0.14; mv(W[i], t, { x: 0 }, 0.55, "power2.inOut"); mv(F[i], t + 0.1, { opacity: 1 }, 0.2, "none"); hide(O[i], t + 0.3, 0.15); mv(A[i], t + 0.3, { opacity: 1 }, 0.2, "none"); });
    M.rise($("#s11-n7"), w("seven") - 0.1, 16);
    M.count(w("seven") - 0.1, 7, 0.4);
    // the last one opens
    tl.fromTo($("#s11-open"), { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1, duration: 0.45, ease: "power3.out" }, w("hides") - 0.15);
    k.strike($("#s11-u"), w("file") - 0.2, 0.45);
  }),
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("asks"), vol: 0.18 },
      { name: "lock", at: ctx.word("seven"), vol: 0.3 },
      { name: "page", at: ctx.word("hides") - 0.1, vol: 0.24 },
    ];
  },
};
