// 14 · The check runs on all four tries (lab/out.txt, step 4). Two columns, what the agent said and
// what the record shows, so that the one row that disagrees stands out. The slip on the left is the
// check: its three boxes are the three columns under "record". The film's counter goes to 3 here.

import { shopCss, typeCss, ink } from "./_shop.mjs";
import { slipCss, slipTop, slipEnd } from "./_slip.mjs";
import { pair } from "./_pair.mjs";
import { withKit, pl } from "./_motion.mjs";

const Y0 = 300, STEP = 139, BX = [1368, 1492, 1616];
const REC = [[1, 1, 1], [1, 0, 0], [1, 1, 1], [1, 1, 1]]; // keyboard back, mouse back, nothing else
const ok = `<path d="M11,31L24,45L47,15"/>`, no = `<path d="M15,15L43,43"/><path d="M43,15L15,43"/>`;

export default {
  id: "14",
  css: `${shopCss("#s14")}${typeCss("#s14")}${slipCss("#s14")}
#s14 .hd { position: absolute; top: 206px; font: var(--display-w) 62px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s14 .sb { position: absolute; top: 277px; width: 140px; text-align: center; font: 500 19px/1 "JetBrains Mono", monospace; color: var(--link); white-space: nowrap; }
#s14 .rl { position: absolute; left: 722px; width: 1084px; height: 1.6px; background: var(--line); transform-origin: 0 50%; }
#s14 .no { position: absolute; left: 722px; font: var(--display-w) 62px/1 var(--display); color: var(--muted); }
#s14 .sd { position: absolute; left: 1072px; font: italic var(--serif-w) 38px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s14 .b3 { position: absolute; width: 60px; height: 60px; box-sizing: border-box; border: 3px solid var(--link); border-radius: 8px; background: var(--surface); }
#s14 .b3 svg { position: absolute; left: -3px; top: -3px; width: 60px; height: 60px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 6.5; stroke-linecap: round; stroke-linejoin: round; }
#s14 .b3 svg path { stroke-dasharray: 100 110; }
#s14 .b3.x svg { stroke: var(--ink); }
#s14 .b3 .xb { position: absolute; inset: -3px; border: 3px solid var(--ink); border-radius: 8px; background: var(--surface); }
#s14 .ct { position: absolute; left: 1720px; width: 86px; text-align: center; font: var(--display-w) 112px/1 var(--display); color: var(--link); }
#s14 .odd { position: absolute; left: 704px; top: ${Y0 + STEP + 2}px; width: 1118px; height: ${STEP - 4}px; box-sizing: border-box; border: 4px solid var(--ink); border-radius: 12px; background: color-mix(in oklab, var(--ink) 7%, transparent); }
#s14 .glow { position: absolute; left: 14px; top: 122px; width: 492px; height: 236px; border: 4px solid var(--link); border-radius: 10px; box-sizing: border-box; }`,
  html(ctx) {
    const row = (r, i) => {
      const y = Y0 + i * STEP;
      return `${i ? `<div class="rl" id="s14-l${i}" style="top:${y}px"></div>` : ""}<div class="no" id="s14-n${i}" style="top:${y + 40}px">${i + 1}</div><div class="sd" id="s14-s${i}" style="top:${y + 50}px">“submitted”</div>${r.map((v, j) => `<div class="b3${v ? "" : " x"}" id="s14-b${i}${j}" style="left:${BX[j] - 30}px;top:${y + 40}px">${v ? "" : `<div class="xb" id="s14-x${i}${j}"></div>`}<svg viewBox="0 0 58 58">${pl(v ? ok : no)}</svg></div>`).join("")}`;
    };
    const cnt = [[0, "1"], [2, "2"], [3, "3"]].map(([i, n]) => `<div class="ct" id="s14-c${i}" style="top:${Y0 + i * STEP + 14}px">${n}</div>`).join("");
    return `${ctx.fig(10, "FOUR TRIES, REPLAYED ON THIS MAC. THE TEST'S OWN CHECK GIVES THE SAME ANSWERS")}
<div class="slip" id="s14-slip">${slipEnd("s14")}${slipTop("s14")}<div class="glow" id="s14-glow"></div></div>
<div class="odd" id="s14-odd"></div>
<div class="hd" id="s14-q1" style="left:722px">try</div><div class="hd" id="s14-q2" style="left:1072px">said</div><div class="hd" id="s14-q3" style="left:1340px">record</div>
${["keyboard", "mouse", "nothing else"].map((t, j) => `<div class="sb" id="s14-k${j}" style="left:${BX[j] - 70}px">${t}</div>`).join("")}
${REC.map(row).join("")}
<svg class="ink" viewBox="0 0 1920 1080">${[0, 1, 2, 3].map((i) => `<g id="s14-p${i}">${ink((s) => pair(s, 778, Y0 + i * STEP + 120, 0.25, true, i !== 1))}</g>`).join("")}</svg>
${cnt}`;
  },
  motion: withKit(function (tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.fade($(".fig"), S + 0.1, 0.5);
    // the slip stays from frame 13
    k.rise([$("#s14-q1"), $("#s14-q2"), $("#s14-q3")], S + 0.2, { y: 14, dur: 0.5, stagger: 0.08 });
    k.fade([$("#s14-k0"), $("#s14-k1"), $("#s14-k2")], S + 0.6, 0.4);
    k.strike([$("#s14-l1"), $("#s14-l2"), $("#s14-l3")], S + 0.3, 0.6, 0.08);
    [0, 1, 2, 3].forEach((i) => {
      k.fade($("#s14-n" + i), S + 0.4 + i * 0.15, 0.35);
      k.draw($$("#s14-p" + i + " path"), S + 0.5 + i * 0.18, 0.5, 0.5);
      // empty boxes wait for the check
      k.fade([0, 1, 2].map((j) => $("#s14-b" + i + j)), S + 0.8 + i * 0.12, 0.35);
      // four times, the agent said done
      k.rise($("#s14-s" + i), [w("Four", 1) + 0.02, w("times") + 0.05, w("agent") - 0.1, w("said") - 0.02][i], { y: 12, dur: 0.35 });
      // and the record
      const r = [w("Three") - 0.05, w("times", 1) - 0.25, w("times", 1) + 0.2, w("record") - 0.05][i];
      [0, 1, 2].forEach((j) => {
        const x = $("#s14-x" + i + j); // a failed box turns dark only when the check reaches it
        k.draw($$("#s14-b" + i + j + " path"), r + j * 0.1, 0.22, 0.4);
        if (x) k.fade(x, r + j * 0.1 - 0.02, 0.08);
      });
    });
    k.fade($("#s14-odd"), w("agrees") - 0.1, 0.3);
    // three units, counted
    [[0, "three", 1], [2, "units", 0], [3, "finished", 0]].forEach(([i, x, n]) => k.pop($("#s14-c" + i), w(x, n) - 0.08, { from: 0.5 }));
    k.counter(w("three", 1), "FINISHED AND CHECKED", 1, 0.3);
    k.counter(w("units"), "FINISHED AND CHECKED", 2, 0.3);
    k.counter(w("finished"), "FINISHED AND CHECKED", 3, 0.3);
    // because of these three boxes
    k.fade($("#s14-glow"), w("because") - 0.1, 0.35);
  }),
  sfx(ctx) {
    const t = (x, n) => ctx.word(x, n);
    return [
      { name: "tick", at: t("Three") - 0.05, vol: 0.2 }, { name: "tick", at: t("times", 1) - 0.2, vol: 0.2 }, { name: "tick", at: t("times", 1) + 0.2, vol: 0.2 }, { name: "tick", at: t("record"), vol: 0.2 },
      { name: "bell", at: t("finished"), vol: 0.2 },
    ];
  },
};
