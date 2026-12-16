// 05 · Four commits out of five in the wrong place. The room again, and under it the tally: a
// block for each job, a mark for each of its hundred rounds, as the lab printed them. The sign
// keeps turning while the rounds come in. Then one answer of one of those rounds: Git says yes.

import { CARELESS, COMMITS, ONE, SHOP, count, css, floor, grid, key, lit, motion, num, over, places, running, says, stage, stroke, tags, tally } from "./_room.mjs";

const T = tally(CARELESS, COMMITS), AWAY = count(T, "x"), HOME = count(T, "o+"), NONE = count(T, "-");
// the sign's way through the rounds: it starts where 04 left it, and stops where the sample round did
const SIGN = ["help", "prices", "login", "delivery", "search", "help", "login", "search", "prices", "delivery", "help", "search"];

export default {
  id: "05",
  css: `${css("#s05")}${lit("#s05", [SHOP, ...Object.values(ONE)])}${says("#s05", "help")}
#s05 .slip { position: absolute; left: 290px; top: 546px; width: 916px; height: 92px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 5px; background: var(--surface); }
#s05 .slip div { position: absolute; white-space: pre; font-family: "JetBrains Mono", monospace; font-variant-ligatures: none; }
#s05-cmd { left: 22px; top: 11px; font-size: 20px; line-height: 26px; color: var(--ink2); }
#s05-say { left: 21px; top: 39px; font-size: 34px; line-height: 44px; color: var(--ink); }
#s05-say em { position: relative; font-style: normal; font-weight: 600; color: var(--link); }
#s05-say i { font-style: normal; color: var(--muted); }
#s05-say .line { position: absolute; left: 0; right: 0; bottom: 2px; height: 4px; background: var(--link); transform-origin: 0 50%; }
#s05-code { right: 24px; top: 29px; display: flex; align-items: center; gap: 12px; font-size: 22px; line-height: 34px; font-weight: 600; color: var(--ink); }
#s05-code svg { width: 30px; height: 30px; fill: none; stroke: var(--link); stroke-width: 4.5; stroke-linecap: round; stroke-linejoin: round; }
#s05-code path { stroke-dasharray: 100 110; }`,
  html(ctx) {
    return `${ctx.fig(2, "FIVE SCRIPTS, WITH PAUSES OF UP TO TWO SECONDS")}
${stage(ctx, "s05", "agents", "one-desk", "cabinet")}${floor("s05")}${tags("s05")}
${places("s05-wait")}${grid("s05-grid", T)}
${num("s05-n", AWAY, [`OF ${AWAY + HOME}`, "COMMITS"])}
${key("s05", [["x", "another agent's branch", AWAY], ["o", "its own branch", HOME], ["-", "no commit", NONE]])}
${over([stroke("M1049,401H1233V466H1049Z", "s05-ring")])}
<div class="slip" id="s05-slip"><div id="s05-cmd">login$ git commit -m "Fix the login"</div><div id="s05-say"><i>[</i><em>search<b class="line"></b></em> 8a24cd3<i>]</i> Fix the login</div><div id="s05-code"><svg viewBox="0 0 32 32"><path pathLength="100" id="s05-tick" d="M5,17L13,25L27,7"/></svg><span>exit code 0</span></div></div>`;
  },
  motion: motion((tl, S, T, k, seg, el, H, D) => {
    const { $$, w } = H;
    H.show("#s05-wait", S + 0.1, 0.5);
    // a hundred rounds
    const a = w("hundred") - 0.15, b = w("five") + 0.1, n = D.SIGN.length;
    H.rounds("#s05-grid", a, b - a);
    H.hide("#s05-wait", b - 0.2, 0.3);
    H.turn("#s05-one-desk .K-board", D.SIGN.map((x) => `#s05-one-desk text[data-name=${x}]`), D.SIGN.map((_, i) => (i ? a + ((b - a) * (i - 0.6)) / (n - 1) : S)), 0.18);
    $$("#s05-agents .eyes").forEach((e, i) => H.look(e, a + i * 0.12, [0, 0], [i < 4 ? 6 : -6, 4]));
    H.show("#s05-n", a - 0.2, 0.3);
    H.runs("#s05-n-n", a, b - a, D.RUN);
    H.rise("#s05-r0", w("another") - 0.15, { y: 10 });
    H.rise("#s05-r1", w("branch") + 0.1, { y: 10 });
    H.rise("#s05-r2", w("branch") + 0.4, { y: 10 });
    // one answer, and it is a yes
    H.rise("#s05-slip", w("each") - 0.2, { y: 18 });
    H.show("#s05-say", w("Git") - 0.1, 0.2);
    k.strike($$("#s05-say .line"), w("reported") + 0.2, 0.35, 0);
    H.show("#s05-code", w("success") - 0.15, 0.25);
    H.line("#s05-tick", w("success") - 0.05, 0.35);
    H.line("#s05-ring", w("reported") + 0.2, 0.5);
  }, { SIGN, RUN: running(T, "x") }),
  sfx(ctx) {
    const a = ctx.word("hundred"), b = ctx.word("five");
    return [...Array.from({ length: 11 }, (_, i) => ({ name: "tick", at: a - 0.1 + ((b - a + 0.2) * (i + 0.6)) / 11, vol: 0.1 })), { name: "bell", at: ctx.word("success"), vol: 0.22 }];
  },
};
