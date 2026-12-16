// 17 · What banana can't tell you. The banana of 14 by day, with the same "All done!", and the
// question. Two places wait for two answers, which come in large type as they are said. For the
// second one the two lines leave the project's file, and their branch leaves the wall: they are in
// the file at home, a small tree on a window sill that Black never opens, because the project has
// a file of its own (lab/out.txt, part 9). Then two notes, more than four seconds each, one after
// the other (the docs' rule for which file wins; pytest, part 7).

import { act } from "./_act.mjs";
import { cakeSvg, charX, file, lineY, stageCss, theBanana, thePicker, thing, tree } from "./_stage.mjs";
import { apple } from "../../assets/plates/src/grow.mjs";

export default {
  id: "17",
  css: `${stageCss("#s17")}
#s17 .G-window, #s17 .G-curtains { opacity: .55; }
#s17 #s17-home { position: absolute; inset: 0; top: 5px; } #s17 #s17-home .plate-svg { position: absolute; inset: 0; }
#s17 #s17-ha { transform: scale(.55); }
#s17 .lab { left: 120px; top: 590px; }
#s17 .tl { position: absolute; left: 120px; width: 560px; height: 2px; background: var(--con); transform-origin: 0 50%; }
#s17 #s17-said { left: 760px; top: 634px; width: 840px; height: 206px; } #s17 #s17-said .out { font-size: 29px; padding-top: 8px; }
#s17 .two { position: absolute; left: 120px; width: 560px; padding-top: 22px; font: var(--display-w) 82px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s17 .card { left: 1204px; top: 634px; width: 428px; height: 187px; }
#s17 .card .fl .t { left: 22px; } #s17 .card .fbody { padding-top: 18px; } #s17 .card .fl { font-size: 27px; height: 52px; line-height: 52px; }
#s17 .small { top: 833px; width: 900px; line-height: 27px; }
`,
  html(ctx) {
    const p = 'pathLength="100"', u = lineY(5) + 19;
    return `${ctx.fig(12, "TWO FILES. LOCAL RUN, BLACK 24.8.0")}
${tree(ctx, "s17")}${thePicker("s17")}${theBanana("s17-ban")}
${file("s17", { val: "banana" })}
<svg class="ov" viewBox="0 0 1920 1080"><path ${p} id="s17-u" d="M${charX(7)} ${u}H${charX(9)}"/></svg>
<div class="mono-l lab" id="s17-why">WHY DID NOBODY ASK?</div>
<div class="tl" id="s17-l0" style="top:634px"></div><div class="tl" id="s17-l01" style="top:756px"></div>
<div class="low dk" id="s17-said"><div class="fbar"><i></i><i></i><i></i><span style="margin-left:12px">LOCAL RUN · BLACK 24.8.0</span></div><div class="out"><div class="row"><span class="ps">$ </span>black week.py</div><div class="row">All done!${cakeSvg("s17-cake")}</div><div class="row">1 file left unchanged.</div></div></div>
<div class="two" id="s17-t0" style="top:634px">a wrong letter</div>
<div class="two" id="s17-t1" style="top:756px">or the wrong file</div>
<div id="s17-home">${ctx.plate("home")}${thing("s17-ha", 1042, 671, apple("40", { leafy: false }), "fruit")}</div>
<div class="low card" id="s17-card"><div class="fbar"><svg viewBox="0 0 19 22"><path d="M2 1H12L17 6V21H2ZM12 1V6H17"/></svg>~/.config/black</div><div class="fbody"><div class="fl"><span class="t">[tool.black]</span></div><div class="fl"><span class="t">line-length = <span class="v">40</span></span></div></div></div>
<div class="small" id="s17-sm0">IN A GIT PROJECT, THE FILE AT ITS TOP WINS,<br>EVEN IF IT SAYS NOTHING TO BLACK</div>
<div class="small" id="s17-sm1">OR NOBODY HAS ASKED YET: PYTEST ASKS FOR SOME<br>ONLY WHEN A TEST NEEDS THEM</div>`;
  },
  motion: act(({ S, k, w, tw, show, rise, gone, lit, line, leaves, note, hang, fig, $$ }) => {
    fig();
    // banana, as in 14, and nobody asking
    lit(6, w("banana") - 0.1, w("wrong") - 0.3);
    hang("#s17-ban", w("banana") - 0.05, 6);
    show("#s17-why", S + 0.35, 0.35);
    tw("#s17-l0, #s17-l01", { scaleX: 0 }, { scaleX: 1 }, S + 0.3, 0.8, "expo.inOut", { stagger: 0.12 });
    tw("#s17-said", { opacity: 0, y: 14 }, { opacity: 1, y: 0 }, S + 0.2, 0.45, "power3.out");
    // a wrong letter
    lit(5, w("wrong") - 0.1, w("wrong", 1) - 0.25);
    line("#s17-u", w("letter") - 0.1, 0.3);
    rise("#s17-t0", w("wrong") - 0.1, 18, 0.5);
    // or the wrong file: the two lines are not here, and neither is their branch
    const f = w("wrong", 1) - 0.1;
    gone("#s17-u", f - 0.1, 0.2);
    gone("#s17-said", f - 0.05, 0.3);
    rise("#s17-t1", f, 18, 0.5);
    tw("#s17-l5 .t, #s17-l6 .t, #s17-l5 .no, #s17-l6 .no, #s17-l4 .no", { opacity: 1 }, { opacity: 0 }, f + 0.05, 0.4, "none");
    tw(".G-tool, .G-toolT, .G-balck, .G-balckT, #s17-ban", { opacity: 1 }, { opacity: 0 }, f + 0.05, 0.45, "none");
    // they are in the one at home
    k.draw($$("#s17-home .plate-svg .o").filter((e) => !e.closest(".lf")), f + 0.1, 0.7, 0.4);
    show("#s17-home .m, #s17-home .b", f + 0.4, 0.5);
    leaves("small", f + 0.45, 0.5, [917, 766]); // a leaf has a fill, so it stays away until it grows
    tw("#s17-ha", { opacity: 0, scale: 0.1, transformOrigin: "0 0" }, { opacity: 1, scale: 0.55, transformOrigin: "0 0" }, f + 0.8, 0.5, "back.out(1.5)");
    tw("#s17-card", { opacity: 0, y: 16 }, { opacity: 1, y: 0 }, f + 0.35, 0.45, "power3.out");
    // Black never opens it, as long as the project has its own
    tw("#s17-home, #s17-card", { opacity: 1 }, { opacity: 0.42 }, w("never") + 0.1, 0.6, "none");
    tw("#s17 .pk", { y: 0 }, { y: -34 }, w("your") - 0.1, 0.6, "power2.inOut");
    [1, 2, 3].forEach((n, i) => lit(n, w("project") + i * 0.08));
    note("#s17-sm0", f + 0.4, f + 4.7);
    note("#s17-sm1", f + 4.95);
  }),
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("wrong"), vol: 0.14 },
      { name: "pencil", at: ctx.word("letter") - 0.05, vol: 0.14 },
      { name: "page", at: ctx.word("wrong", 1), vol: 0.18 },
      { name: "lock", at: ctx.word("never"), vol: 0.14 },
      { name: "tick", at: ctx.word("project"), vol: 0.12 },
    ];
  },
};
