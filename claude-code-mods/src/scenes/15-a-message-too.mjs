// 15 · A message is an event too. The letter now hangs on the wire like a command, and comes to
// the same gate: the same mod can watch it, change it, or turn it back. A second one is let
// through, and arrives with two stamps on it. The result is the lab's (section 6); the events'
// names are the docs' (plugins/mods/api), the count is from the public types.

import { stage, stageCss, act, FLOOR, GANTRY, work, slip, names, stamp } from "./_stage.mjs";
import { nightCss, street } from "./_night.mjs";
import { L, R, SLIP } from "../../assets/plates/src/line-geo.mjs";

const W = 326, X = -W / 2 + 22, Y = SLIP.top;
const words = (id) => `<text x="${X}" y="${Y + 34}" class="eg">EXAMPLE</text><text x="${X}" y="${Y + 66}">Please run git push</text><g id="${id}-f"><text x="${X}" y="${Y + 97}">--force</text></g><g id="${id}-r"><text x="${X + 87}" y="${Y + 97}">for me.</text></g><g id="${id}-x"><path pathLength="100" d="M${X - 4},${Y + 88}H${X + 85}" stroke-width="3.4"/></g>`;

export default {
  id: "15",
  css: `${stageCss("#s15")}${nightCss("#s15")}
#s15 .stg .slip text { font: italic 500 30px/1 var(--serif); }
#s15 .stg .slip .rl { display: none; }
#s15 .stg .ev { font: 500 25px/1 "JetBrains Mono", monospace; }
#s15 .stg .st { font-size: 22px; letter-spacing: 2.6px; }
#s15 .ca { left: 540px; top: 582px; width: 840px; height: 112px; }
#s15 .ca .cd { top: 51px; font-size: 32px; } #s15 .ca .cd i { font-style: normal; position: relative; display: inline-block; }
#s15 .ca .cd i b { position: absolute; left: -2px; right: -2px; bottom: -9px; height: 3.4px; background: var(--ink); transform-origin: 0 50%; }
#s15 .cb { left: 540px; top: 714px; width: 840px; height: 92px; }
#s15 .cb .hd { top: 24px; font-size: 18px; letter-spacing: 1.8px; color: var(--ink); } #s15 .cb .hd + .hd { top: 56px; font-size: 15px; color: var(--muted); }
#s15 .yes { position: absolute; left: 1122px; top: 700px; font: italic var(--serif-w) 46px/1.1 var(--serif); color: var(--ink); white-space: nowrap; }`,
  html(ctx) {
    return `${ctx.fig(12, "LOCAL RUN, REAL GIT, THE MOD IN A STAND-IN")}
${stage(ctx, "s15", {
      first: street(ctx, "s15"), back: [...FLOOR, ...GANTRY, "latch", "latchd", "ring"], mod: true,
      under: `${work("s15-a1", "start", L, 0)}${work("s15-a2", "price", L, 1)}${work("s15-a3", "yours", L, 2)}
${work("s15-b1", "start", R, 0)}${work("s15-b2", "price", R, 1)}${work("s15-hers", "hers", R, 2)}${names()}
<g id="s15-ea"><text class="nm" x="480" y="282" text-anchor="middle">when it leaves</text><text class="ev" x="480" y="320" text-anchor="middle">session.send</text></g>
<g id="s15-eb"><text class="nm" x="1160" y="282" text-anchor="middle">when it arrives</text><text class="ev" x="1160" y="320" text-anchor="middle">session.receive</text></g>`,
      slips: `${slip("s15-one", "", "", { w: W, more: words("s15-one") })}${slip("s15-two", "", "", { w: W, more: words("s15-two") })}
${stamp("s15-s1", 1112, Y + 138, "FROM ANOTHER SESSION", 344)}${stamp("s15-s2", 1126, Y + 206, "NOT FROM YOU", 226)}`,
    })}
<div class="board ca" id="s15-ca"><div class="hd">THE SAME MOD, ONE MORE EVENT</div><div class="cd">on(<i>"session.send"<b id="s15-u"></b></i>, ($, e, next) =&gt; ...)</div></div>
<div class="board cb" id="s15-cb"><div class="hd">64 EVENTS FOR MODS, 185 WITH API CALLS AND SETTINGS HOOKS</div><div class="hd">COUNTED IN THE PUBLIC TYPES, 2.1.348, 16 DEC 2026</div></div>
<div class="yes" id="s15-y">It can't say<br>yes for you.</div>`;
  },
  motion: act(function (tl, S, T, k, seg, el, M) {
    const { $, $$, w, mv, set, show, hide } = M;
    M.fig(); M.swing.put(0);
    const GATE = 780 - 163, NEAR = 500, one = M.slip("#s15-one"), two = M.slip("#s15-two"), a = $("#s15-one"), b = $("#s15-two");
    set([a, b, $("#s15-one-x"), $("#s15-two-x"), $("#s15-s1"), $("#s15-s2")], { opacity: 0 });
    one.put(NEAR - 70); two.put(NEAR - 70);
    M.rise([$("#s15-ca"), $("#s15-cb")], S + 0.3, 12);
    // a message is an event as well: the bell rings for it
    mv(a, w("message") - 0.25, { opacity: 1 }, 0.25, "none"); one.go(w("message") - 0.25, NEAR, 0.7, "power2.out");
    M.ring(w("event") - 0.05);
    k.strike($("#s15-u"), w("event"), 0.4);
    M.rise($("#s15-ea"), w("leaves") - 0.15, 10); M.rise($("#s15-eb"), w("arrives") - 0.15, 10);
    // the same mod, the same three things
    one.go(w("same") - 0.1, GATE, 0.8);
    M.look(w("watch") - 0.1, -7, 7, 0.2); M.look(w("watch") + 0.35, -3, 8, 0.2);
    M.turn(w("change") - 0.1, 200, 0.8);
    const x = $("#s15-one-x"), f = $("#s15-one-f"), r = $("#s15-one-r");
    mv(x, w("change"), { opacity: 1 }, 0.02, "none"); k.draw(Array.from(x.querySelectorAll("path")), w("change"), 0.25, 0);
    set(f, { opacity: 1 }); hide([f, x], w("change") + 0.42, 0.16); mv(r, w("change") + 0.46, { x: -87 }, 0.3, "power2.inOut");
    one.go(w("stop") - 0.02, GATE - 24, 0.16, "power2.out"); one.go(w("stop") + 0.15, GATE, 0.2, "power2.in");
    M.swing.to(w("stop") + 0.33, -5, 0.07, "power2.out"); M.swing.to(w("stop") + 0.41, 0, 0.3, "bounce.out");
    one.go(w("way") - 0.05, NEAR - 70, 0.75); hide(a, w("way") + 0.5, 0.25);
    // one that does arrive is marked
    const t = w("if") - 0.1;
    hide([$("#s15-ca"), $("#s15-cb")], t - 0.1, 0.25);
    mv(b, t, { opacity: 1 }, 0.2, "none");
    M.swing.open(t + 0.1, 0.5); M.look(t + 0.2, 7, 5);
    two.go(t + 0.1, 1112, 1.25);
    M.stampOn($("#s15-s1"), w("another") - 0.1);
    M.stampOn($("#s15-s2"), w("not") - 0.05);
    k.rise($("#s15-y"), w("not") + 0.25, { y: 12, dur: 0.45 });
  }),
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("event"), vol: 0.26 }, { name: "pencil", at: ctx.word("change"), vol: 0.18 },
      { name: "lock", at: ctx.word("stop") + 0.3, vol: 0.28 }, { name: "page", at: ctx.word("if"), vol: 0.2 },
      { name: "seal", at: ctx.word("another"), vol: 0.28 }, { name: "seal", at: ctx.word("not"), vol: 0.28 },
    ];
  },
};
