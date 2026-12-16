// 10 · The mod stopped three. The gantry stays where it was and the floor opens into eight lanes:
// the same overwrite in eight spellings. With the mod switched off all eight cross the line and
// eight copies lose Priya's block. With it on, three come back. Real git, lab/out.txt section 2;
// the test is the docs' own example (plugins/mods/events).

import { stageCss, act } from "./_stage.mjs";
import { eight, eightCss, CARRY } from "./_eight.mjs";

export default {
  id: "10",
  css: `${stageCss("#s10")}${eightCss("#s10")}
#s10 .ca { left: 120px; top: 292px; width: 660px; height: 62px; }
#s10 .ca .cd { top: 19px; font-size: 24px; } #s10 .ca::before, #s10 .ca::after { display: none; }
#s10 .off { position: absolute; left: 1130px; top: 214px; font: italic var(--serif-w) 44px/1 var(--serif); color: var(--ink2); white-space: nowrap; }`,
  html(ctx) {
    return `${ctx.fig(8, "LOCAL RUN, REAL GIT, THE MOD IN A STAND-IN")}
${eight(ctx, "s10")}
<div class="ttl" id="s10-t">It checks the wording</div>
<div class="board ca" id="s10-ca"><div class="cd">if (/git push .*--force/.test(e.command))</div></div>
<div class="off" id="s10-off">without a mod</div>
<div class="off" id="s10-on">with this mod</div>
<div class="sm" id="s10-s2" style="left:1132px;top:276px">OUR CHOICE OF EIGHT, NOT A SURVEY</div>
<div class="sm" id="s10-s1" style="left:608px;top:222px">THE DOCS SAY<br>SO THEMSELVES</div>
<div class="num" id="s10-n8" style="left:256px;top:540px"><b id="s10-c">8</b> <small>of 8 carried out</small></div>
<div class="num" id="s10-n3" style="left:350px;top:586px">3 <small>of 8 stopped</small></div>`;
  },
  motion: act(function (tl, S, T, k, seg, el, M) {
    const { $, $$, w, mv, set, show, hide } = M;
    const CARRY = 660, n = [1, 2, 3, 4, 5, 6, 7, 8];
    const W = n.map((i) => $("#s10-w" + i)), F = n.map((i) => $("#s10-f" + i)), A = n.map((i) => $("#s10-t" + i)), O = n.map((i) => $("#s10-o" + i));
    M.fig();
    k.counter(S + 0.02, "STOPPED, OF 8", 0, 0.01);
    k.rise($("#s10-t"), S + 0.1, { y: 14, dur: 0.5 });
    M.rise($("#s10-ca"), S + 0.35, 12);
    k.rise($("#s10-s1"), w("wording") - 0.1, { y: 8, dur: 0.4 });
    tl.fromTo($$(".lane"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.04 }, S + 0.15);
    set(O, { opacity: 0 }); set(A, { opacity: 1 }); set(F, { opacity: 1, scaleY: 1 });
    // the eight, each in its own place
    W.forEach((e, i) => { set(e, { opacity: 0, x: -30 }); const t = w("same") - 0.1 + i * 0.2; mv(e, t, { opacity: 1 }, 0.2, "none"); mv(e, t, { x: 0 }, 0.4, "power3.out"); });
    k.rise($("#s10-s2"), w("eight") - 0.1, { y: 8, dur: 0.4 });
    M.look(w("same") - 0.2, -7, 6); 
    // without a mod: the machine is switched off, and all eight go through
    const t1 = w("Without") - 0.05;
    set($("#s10-mod"), { opacity: 1 }); mv($("#s10-mod"), t1, { opacity: 0.16 }, 0.3, "none");
    M.rise($("#s10-off"), t1, 8, 0.35);
    F.forEach((e, i) => mv(e, t1 + i * 0.03, { opacity: 0 }, 0.2, "none"));
    const t2 = w("Git") - 0.05, GAP = 0.06;
    W.forEach((e, i) => { const t = t2 + i * GAP; mv(e, t, { x: CARRY }, 0.5, "power2.inOut"); hide(A[i], t + 0.44, 0.15); show(O[i], t + 0.44, 0.15); });
    // and the number goes up with them
    M.rise($("#s10-n8"), t2 + 0.56, 16, 0.35); k.countUp($("#s10-c"), t2 + 0.4, 0.55, 0, 8);
    // with this one: three come back
    const t3 = w("mod", 2);
    mv($("#s10-mod"), t3, { opacity: 1 }, 0.25, "none");
    hide($("#s10-off"), t3 - 0.05, 0.2); hide($("#s10-n8"), w("stopped") - 0.06, 0.2);
    M.rise($("#s10-on"), t3 + 0.28, 8, 0.35);
    F.forEach((e, i) => mv(e, t3 + i * 0.03, { opacity: 1 }, 0.2, "none"));
    M.turn(t3, 240, 1.4);
    const t4 = w("stopped") - 0.15;
    [0, 1, 2].forEach((i) => { mv(W[i], t4 + i * 0.1, { x: 0 }, 0.55, "power2.inOut"); hide(O[i], t4 + i * 0.1 + 0.3, 0.15); mv(A[i], t4 + i * 0.1 + 0.3, { opacity: 1 }, 0.2, "none"); });
    [3, 4, 5, 6, 7].forEach((i) => mv(F[i], t4 + i * 0.04, { opacity: 0 }, 0.2, "none"));
    M.rise($("#s10-n3"), w("three") - 0.15, 16);
    M.count(w("three") - 0.1, 3, 0.4);
  }),
  sfx(ctx) {
    return [
      ...[0, 2, 4, 6].map((i) => ({ name: "tick", at: ctx.word("same") + i * 0.2, vol: 0.12 })),
      { name: "page", at: ctx.word("Git"), vol: 0.22 },
      { name: "lock", at: ctx.word("three") - 0.05, vol: 0.3 },
    ];
  },
};
