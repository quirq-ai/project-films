// 05 · The rule. The cabinet gets its drawers: one for each of the core's 489 files, and the 54
// places sit in the large ones. Then the names go out of every box. On the right the rule itself,
// word for word, with the four names struck out.

import { withKit } from "./_motion.mjs";
import { AGENTS } from "../../assets/plates/src/geo.mjs";
import { boxesHtml, mapCss, namesHtml, railHtml, slipCss, slipHtml } from "./_map.mjs";

const X = 668, W = 1142;

export default {
  id: "05",
  css: `${mapCss("#s05")}${slipCss("#s05")}
#s05 .app { position: absolute; left: ${X}px; top: 206px; font: var(--display-w) 118px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s05 .src { position: absolute; left: ${X + 4}px; top: 340px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 2.5px; color: var(--muted); white-space: nowrap; }
#s05 .rule { position: absolute; left: ${X}px; top: 396px; width: ${W}px; height: 2px; background: var(--ink); transform-origin: 0 50%; }
#s05 .kick { position: absolute; left: ${X + 4}px; top: 424px; font: 600 18px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--link); white-space: nowrap; }
#s05 .quote { position: absolute; left: ${X}px; top: 458px; font: italic var(--serif-w) 53px/1.2 var(--serif); color: var(--ink); white-space: nowrap; padding-right: 16px; }
#s05 .four { position: absolute; left: ${X}px; top: 548px; width: ${W}px; display: flex; gap: 16px; }
#s05 .four div { position: relative; height: 62px; padding: 0 24px; display: flex; align-items: center; border: 2px solid var(--ink); border-radius: 8px; background: var(--surface); font: var(--display-w) 38px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s05 .four i { position: absolute; left: 10px; right: 10px; top: 50%; height: 5px; margin-top: -1px; background: var(--link); transform-origin: 0 50%; border-radius: 3px; }
#s05 .num { position: absolute; left: ${X - 4}px; top: 668px; font: var(--display-w) 196px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s05 .u1 { position: absolute; left: ${X + 268}px; top: 704px; font: var(--display-w) 52px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s05 .u2 { position: absolute; left: ${X + 268}px; top: 772px; font: italic var(--serif-w) 37px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s05 .u3 { position: absolute; left: ${X + 270}px; top: 834px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 1.5px; color: var(--muted); white-space: nowrap; }`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE CORE")}
<div class="map">${ctx.plate("core")}</div>
${boxesHtml("s05-boxes")}${namesHtml("s05-names")}
${railHtml("THE CORE", "s05-rail")}
<div class="app" id="s05-app">XO Space</div>
<div class="src" id="s05-src">OPEN SOURCE, VERSION 2.3.0 &nbsp; github.com/quirq-ai/xo-space</div>
<div class="rule" id="s05-rule"></div>
<div class="kick" id="s05-kick">ITS RULE, IN ITS OWN WORDS</div>
<div class="quote" id="s05-quote">“No core file may name a specific agent ...”</div>
<div class="four">${AGENTS.map((a, i) => `<div id="s05-a${i}">${a}<i id="s05-x${i}"></i></div>`).join("")}</div>
<div class="num" id="s05-num">489</div>
<div class="u1" id="s05-u1">Python files in the core</div>
<div class="u2" id="s05-u2">and none may say who they're talking to</div>
<div class="u3" id="s05-u3">TWO ALLOWED EXCEPTIONS, AND SOME OLDER MENTIONS: MORE IN CHAPTER III</div>
${slipHtml("s05")}`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    // where frame 03 left it: the app, and four names in every box
    H.on(["carc", "stand"], S, 0.5, 0.2);
    H.on(["carcd", "standd"], S + 0.1, 0.5, 0.2);
    k.fade($$("#s05-boxes rect"), S + 0.1, 0.35);
    k.fade($("#s05-names"), S + 0.2, 0.35);
    k.rise($("#s05-app"), w("That") - 0.15, { y: 24, dur: 0.6 });
    k.rise($("#s05-src"), w("XO") - 0.1, { y: 10, dur: 0.45 });
    tl.fromTo($("#s05-rule"), { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "expo.inOut" }, w("rule") - 0.45);
    k.rise($("#s05-kick"), w("rule") - 0.15, { y: 10, dur: 0.45 });
    H.wipe($("#s05-quote"), w("rule") + 0.1, 1.1);
    // its main part, the core: a drawer for every file
    const c = w("main");
    H.on(["small"], c - 0.1, 0.45, 1.0); H.on(["knob"], c + 0.1, 0.4, 1.0); H.on(["large"], c + 0.5, 0.5, 0.5); H.on(["lock"], c + 0.2, 0.4, 0.2);
    k.fade($("#s05-rail"), w("core") - 0.1, 0.3);
    // may not contain any agent's name
    [0, 1, 2, 3].forEach((i) => k.rise($("#s05-a" + i), w("may") - 0.1 + i * 0.1, { y: 14, dur: 0.4 }));
    k.strike([0, 1, 2, 3].map((i) => $("#s05-x" + i)), w("agent's") - 0.05, 0.35, 0.16);
    const g = $$("#s05-names g"), a = w("agent's") + 0.05, b = w("name") + 0.75;
    g.forEach((x, i) => tl.fromTo(x, { opacity: 1 }, { opacity: 0, duration: 0.22, ease: "none" }, a + ((b - a) * ((i % 9) * 6 + Math.floor(i / 9))) / 54));
    // nearly five hundred files, and none may say who they're talking to
    const n = w("Nearly");
    k.fade([$("#s05-num"), $("#s05-u1")], n - 0.1, 0.3);
    k.countUp($("#s05-num"), n - 0.1, 1.3, 0, 489);
    k.rise($("#s05-u2"), w("none") - 0.1, { y: 12, dur: 0.5 });
    k.rise($("#s05-u3"), w("five") - 0.1, { y: 8, dur: 0.4 });
  }),
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("main") - 0.05, vol: 0.2 },
      ...[0, 1, 2, 3].map((i) => ({ name: "tick", at: ctx.word("agent's") + i * 0.16, vol: 0.16 })),
      { name: "seal", at: ctx.word("Nearly") + 1.1, vol: 0.2 },
    ];
  },
};
