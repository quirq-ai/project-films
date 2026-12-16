// 15 · The same question a thousand times. Two lanes on one scale, the lab's times by Chrome's own
// clock, from the click to the picture on the screen (lab/out.txt, part 6): 208 thousandths of a
// second when each card is asked as soon as it opens, 16 or less when all are opened first. The
// first lane is drawn while it runs, 20 times slower than life, with an empty place at each of the
// 12 turns, at 60 pictures a second, where a picture should have been.

import { act } from "./_act.mjs";
import { ASK, askCards, askCss, askRooms } from "./14-question.mjs";
import { world } from "./_shop.mjs";

const p = "s15";
const X0 = 120, PX = 7.2; // 7.2 px to a thousandth of a second, so a turn (16.7) is 120 px
export default {
  id: "15",
  css: `${askCss("#s15")}
#s15 .lane { position: absolute; left: 0; width: 1920px; height: 0; }
#s15 .lc { position: absolute; left: ${X0 + 14}px; top: -2px; font: 400 22px/28px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s15 .bar { position: absolute; left: ${X0}px; top: 32px; height: 22px; box-sizing: border-box; border: 2px solid var(--ink); background: repeating-linear-gradient(90deg, var(--ink) 0 2px, transparent 2px 6px); }
#s15 .gap { position: absolute; top: 64px; width: 52px; height: 39px; margin-left: -26px; box-sizing: border-box; border: 2px dashed var(--ink2); border-radius: 3px; }
#s15 .shot { position: absolute; top: 34px; width: 92px; height: 69px; background: #fff; outline: 2px solid var(--ink); outline-offset: 4px; overflow: hidden; }
#s15 .shot img { width: 92px; display: block; }
#s15 .big { position: absolute; display: flex; align-items: baseline; gap: 14px; white-space: nowrap; color: var(--ink); }
#s15 .big b { font: var(--display-w) 58px/1 var(--display); font-variant-numeric: tabular-nums; }
#s15 .big i, #s15 .miss { font: italic var(--serif-w) 30px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s15 .miss { position: absolute; right: ${1920 - 1586}px; top: 112px; }
#s15 .slow { position: absolute; right: ${1920 - (X0 + 208 * PX)}px; top: 4px; font: 500 16px/20px "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); white-space: nowrap; }
#s15 .ax { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink2); stroke-width: 1.6; }
#s15 .ax .g { stroke: var(--line); stroke-width: 1.4; }
#s15 .tk { position: absolute; top: 842px; width: 60px; margin-left: -30px; text-align: center; font: 400 17px/20px "JetBrains Mono", monospace; color: var(--ink2); }
#s15 .tx { position: absolute; right: 114px; top: 842px; font: 400 15px/19px "JetBrains Mono", monospace; color: var(--ink2); text-align: right; white-space: nowrap; }
#s15 .ran { position: absolute; top: 20px; display: flex; align-items: baseline; gap: 22px; white-space: nowrap; color: var(--ink); }
#s15 .ran i { font: italic var(--serif-w) 66px/1 var(--serif); }
#s15 .ran b { font: var(--display-w) 124px/1 var(--display); font-variant-numeric: tabular-nums; }
#s15 .same { position: absolute; left: 1240px; top: 786px; font: italic var(--serif-w) 34px/1.2 var(--serif); color: var(--ink); white-space: nowrap; }
`,
  html(ctx) {
    const tx = (ms) => +(X0 + ms * PX).toFixed(1);
    const shot = (id, x) => `<div class="shot" id="${id}" style="left:${x}px"><img src="${ctx.capture("all.png")}" alt=""></div>`;
    const ran = (r, x) => `<div class="ran" id="s15-k-${r}" style="left:${x}px" data-layout-allow-overlap><i>ran</i><b id="s15-n-${r}">0</b><i>times</i></div><div class="ran" id="s15-o-${r}" style="left:${x}px" data-layout-allow-overlap><i>ran</i><b>once</b></div>`;
    const marks = [0, 50, 100, 150, 200];
    return `${ctx.fig(9, "ONE THOUSAND QUESTIONS · TIMED BY CHROME'S OWN CLOCK")}
${world(ctx, p, { rooms: askRooms(ctx, p), views: { ask: ASK }, at: "ask", names: ["style", "layout"], bare: true, over: ran("sty", 1160 + 420) + ran("lay", 2320 + 420) })}
${askCards(p)}
<div class="same" id="s15-same">the same three steps<br>as without the question</div>
<div id="s15-lanes">
<svg class="ax"><path class="g" d="${marks.slice(1).map((v) => `M${tx(v)} 594V830`).join("")}"/><path d="M${X0} 832H${tx(210)}M${X0} 562V840${marks.slice(1).map((v) => `M${tx(v)} 832V840`).join("")}"/></svg>
${marks.map((v) => `<div class="tk" style="left:${tx(v)}px">${v}</div>`).join("")}
<div class="tx">thousandths of a second<br>after the click</div>
<div class="lane" style="top:562px"><div class="lc" id="s15-code1">for (const c of cards) { c.className = "card open"; c.offsetHeight; }</div>
<div class="slow" id="s15-slow" data-layout-allow-overlap>SHOWN 20 TIMES SLOWER</div><div class="big" id="s15-t1" style="right:${1920 - tx(208)}px;top:-24px" data-layout-allow-overlap><b>208</b></div>
<div class="bar" id="s15-bar1" style="width:${208 * PX}px"></div>
${Array.from({ length: 12 }, (_, i) => `<div class="gap" id="s15-gap${i}" style="left:${tx(((i + 1) * 1000) / 60)}px"></div>`).join("")}
${shot("s15-pic1", tx(208) + 24)}<div class="miss" id="s15-miss">12 pictures missed, at 60 a second</div></div>
<div class="lane" style="top:714px"><div class="lc" id="s15-code2">for (const c of cards) c.className = "card open";  for (const c of cards) c.offsetHeight;</div>
<div class="bar" id="s15-bar2" style="width:${16 * PX}px"></div>
${shot("s15-pic2", tx(16) + 24)}<div class="big" id="s15-t2" style="left:${tx(16) + 140}px;top:38px"><b>16</b><i>or less</i></div></div>
</div>`;
  },
  motion: act(({ S, k, w, $, tw, veil, clock, seg }) => {
    const hold = (s, a) => tw(s, a, a, S, 0.05, "none");
    hold("#s15-hid, #s15-was, #s15-an, #s15-q1, #s15-q2", { opacity: 0 });
    hold(".brs span", { opacity: 0 });
    hold("#s15-o-sty, #s15-o-lay", { opacity: 0 });
    hold("#s15-mk", { y: 46 });
    hold("#s15-v-style, #s15-v-layout", { opacity: 0 });
    k.counter(w("Once"), "STEPS RUN", 6, 0.3);
    tw($("#s15-same"), { opacity: 0, y: 10 }, { opacity: 1, y: 0 }, S + 0.1, 0.35);
    // a thousand answers, asking each time
    const o = w("open") - 0.1;
    tw("#s15-low, #s15-same", { opacity: 1 }, { opacity: 0 }, o, 0.3, "none", { immediateRender: false });
    tw($("#s15-lanes"), { opacity: 0 }, { opacity: 1 }, o + 0.2, 0.4, "none");
    tw($("#s15-code1"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }, w("open") + 0.15, 1.5, "none");
    const n = 4.16, a = w("picture") - n; // 208 thousandths of a second, 20 times slower
    tw($("#s15-slow"), { opacity: 0 }, { opacity: 1 }, a - 0.5, 0.35, "none");
    k.rise("#s15-k-sty, #s15-k-lay", a - 0.35, { y: 14, dur: 0.4 });
    ["sty", "lay"].forEach((r) => clock($("#s15-n-" + r), a, n, 1000, (v) => Math.round(v).toLocaleString("en-US")));
    // the two rooms take turns
    for (let i = 0; i < 8; i++) {
      veil("style", i % 2 ? 0.36 : 0, i % 2 ? 0 : 0.36, a + i * 0.5, 0.46);
      if (i) veil("layout", i % 2 ? 0 : 0.36, i % 2 ? 0.36 : 0, a + i * 0.5, 0.46);
    }
    veil("layout", 0.36, 0, a + n - 0.1, 0.2);
    for (let i = 1; i <= 13; i++) k.counter(a + ((i - 1) * n) / 13, "STEPS RUN", 6 + Math.round((2001 * i) / 13), n / 13);
    tw($("#s15-bar1"), { clipPath: "inset(-4px 100% -4px 0)" }, { clipPath: "inset(-4px 0% -4px 0)" }, a, n, "none");
    for (let i = 0; i < 12; i++) tw($("#s15-gap" + i), { opacity: 0 }, { opacity: 1 }, a + (i + 1) / 3, 0.12, "none");
    k.pop($("#s15-pic1"), a + n, { from: 0.7, dur: 0.4 });
    tw($("#s15-slow"), { opacity: 1 }, { opacity: 0 }, a + n + 0.1, 0.25, "none");
    k.rise($("#s15-t1"), a + n + 0.3, { y: 10, dur: 0.45 });
    k.rise($("#s15-miss"), w("fifth") - 0.15, { y: 10, dur: 0.45 });
    // open them all first, ask afterwards
    tw("#s15-k-sty, #s15-k-lay", { opacity: 1 }, { opacity: 0 }, w("Open", 1) - 0.1, 0.35, "none", { immediateRender: false });
    tw($("#s15-code2"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }, w("all") - 0.25, w("afterwards") - w("all") + 0.5, "none");
    const b = w("afterwards") + 0.3;
    tw($("#s15-bar2"), { clipPath: "inset(-4px 100% -4px 0)" }, { clipPath: "inset(-4px 0% -4px 0)" }, b, 0.32, "none");
    k.pop($("#s15-pic2"), b + 0.32, { from: 0.7, dur: 0.4 });
    k.rise($("#s15-t2"), b + 0.35, { y: 10, dur: 0.4 });
    k.counter(b, "STEPS RUN", 2010, 0.4);
    k.rise("#s15-o-sty, #s15-o-lay", w("runs", 1) - 0.3, { y: 14, dur: 0.4 });
    tw("#s15-lanes, #s15-o-sty, #s15-o-lay", { opacity: 1 }, { opacity: 0 }, S + seg.dur - 0.32, 0.3, "none", { immediateRender: false });
  }),
  sfx(ctx) {
    const a = ctx.word("picture") - 4.16, b = ctx.word("afterwards") + 0.3;
    return [
      ...Array.from({ length: 12 }, (_, i) => ({ name: "tick", at: a + (i + 1) / 3, vol: 0.12 })),
      { name: "seal", at: a + 4.16, vol: 0.24 },
      { name: "keys", at: ctx.word("all"), vol: 0.14 },
      { name: "seal", at: b + 0.32, vol: 0.24 },
    ];
  },
};
